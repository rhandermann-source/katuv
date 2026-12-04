import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";

const MASTER = "rhandermann@gmail.com";

const optionalUser = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    const { getBearerToken } = await import("@/lib/auth/client");
    return next({ sendContext: { bearerToken: getBearerToken() ?? undefined } });
  })
  .server(async ({ next, context }) => {
    const { getSessionUser } = await import("@/lib/auth/verify.server");
    let email = "";
    let userId = "guest";
    try {
      const user = await getSessionUser(context.bearerToken);
      if (user) {
        userId = user.id;
        email = (user.email ?? "").toLowerCase();
      }
    } catch {
      userId = "guest";
    }
    return next({ context: { userId, email } });
  });

async function flagsTable() {
  const sql = await getSql();
  await sql`
    create table if not exists card_flags (
      id text primary key,
      user_id text not null,
      email text not null default '',
      card_id text not null,
      label text not null,
      note text not null default '',
      created_at timestamptz not null default now(),
      resolved boolean not null default false
    )
  `;
  return sql;
}

type FlagInput = { cardId: string; label: string; note: string };

function asFlag(input: unknown): FlagInput {
  if (!input || typeof input !== "object") throw new Error("bad flag");
  const raw = input as { cardId?: unknown; label?: unknown; note?: unknown };
  const cardId = String(raw.cardId ?? "").trim().slice(0, 180);
  const label = String(raw.label ?? "").trim().slice(0, 400);
  const note = String(raw.note ?? "").trim().slice(0, 400);
  if (!cardId || !label) throw new Error("bad flag");
  return { cardId, label, note };
}

async function callerEmail(userId: string) {
  const sql = await getSql();
  const rows = await sql<{ email: string }>`select email from "user" where id = ${userId}`;
  return (rows[0]?.email ?? "").toLowerCase();
}

export const flagCard = createServerFn({ method: "POST" })
  .middleware([optionalUser])
  .validator(asFlag)
  .handler(async ({ context, data }) => {
    const sql = await flagsTable();
    const open = await sql<{ id: string }>`
      select id from card_flags
      where user_id = ${context.userId} and card_id = ${data.cardId} and resolved = false
      limit 1
    `;
    if (open[0]) {
      await sql`update card_flags set label = ${data.label}, note = ${data.note}, email = ${context.email} where id = ${open[0].id}`;
      return { ok: true as const };
    }
    await sql`
      insert into card_flags (id, user_id, email, card_id, label, note)
      values (${crypto.randomUUID()}, ${context.userId}, ${context.email}, ${data.cardId}, ${data.label}, ${data.note})
    `;
    return { ok: true as const };
  });

export type CardFlag = {
  id: string;
  cardId: string;
  label: string;
  note: string;
  email: string;
  createdAt: string;
};

export const listFlags = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    if ((await callerEmail(context.userId)) !== MASTER) return [] as CardFlag[];
    const sql = await flagsTable();
    return sql<CardFlag>`
      select id, card_id as "cardId", label, note, email, created_at::text as "createdAt"
      from card_flags
      where resolved = false
      order by created_at asc
    `;
  });

export const resolveFlag = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const id = String((input as { id?: unknown })?.id ?? "").slice(0, 80);
    if (!id) throw new Error("bad flag");
    return { id };
  })
  .handler(async ({ context, data }) => {
    if ((await callerEmail(context.userId)) !== MASTER) return { ok: false as const };
    const sql = await flagsTable();
    await sql`update card_flags set resolved = true where id = ${data.id}`;
    return { ok: true as const };
  });
