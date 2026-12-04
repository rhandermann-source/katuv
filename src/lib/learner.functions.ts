import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import type { LearnerSnapshot } from "@/lib/account";

function asSnapshot(input: unknown): LearnerSnapshot {
  if (!input || typeof input !== "object") throw new Error("bad progress");
  const raw = JSON.stringify(input);
  if (raw.length > 400_000) throw new Error("progress is too large");
  return JSON.parse(raw) as LearnerSnapshot;
}

async function progressTable() {
  const sql = await getSql();
  await sql`
    create table if not exists learner_progress (
      user_id text primary key,
      data text not null,
      updated_at timestamptz not null default now()
    )
  `;
  await sql`alter table learner_progress add column if not exists email text not null default ''`;
  return sql;
}

export const loadLearner = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await progressTable();
    const rows = await sql<{ data: string }>`select data from learner_progress where user_id = ${context.userId}`;
    const raw = rows[0]?.data;
    if (!raw) return null;
    try {
      return JSON.parse(raw) as LearnerSnapshot;
    } catch {
      return null;
    }
  });

export const saveLearner = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(asSnapshot)
  .handler(async ({ context, data }) => {
    const sql = await progressTable();
    const raw = JSON.stringify(data);
    const users = await sql<{ email: string }>`select email from "user" where id = ${context.userId} limit 1`;
    const email = (users[0]?.email ?? "").toLowerCase();
    await sql`
      insert into learner_progress (user_id, email, data, updated_at)
      values (${context.userId}, ${email}, ${raw}, now())
      on conflict (user_id) do update set email = ${email}, data = ${raw}, updated_at = now()
    `;
    return { ok: true as const };
  });

export const saveLearnerFor = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => {
    const raw = input as { email?: unknown; snapshot?: unknown };
    const email = String(raw.email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("bad progress");
    return { email, snapshot: asSnapshot(raw.snapshot) };
  })
  .handler(async ({ context, data }) => {
    const sql = await progressTable();
    const caller = await sql<{ email: string }>`select email from "user" where id = ${context.userId} limit 1`;
    const { isOwnerEmail } = await import("@/lib/owner-email");
    if (!isOwnerEmail(caller[0]?.email ?? "")) return { ok: false as const };
    const users = await sql<{ id: string }>`select id from "user" where lower(email) = ${data.email} limit 1`;
    const userId = users[0]?.id;
    if (!userId) return { ok: false as const };
    const raw = JSON.stringify(data.snapshot);
    await sql`
      insert into learner_progress (user_id, email, data, updated_at)
      values (${userId}, ${data.email}, ${raw}, now())
      on conflict (user_id) do update set email = ${data.email}, data = ${raw}, updated_at = now()
    `;
    return { ok: true as const };
  });
