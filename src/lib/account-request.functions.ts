import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { isOwnerEmail } from "@/lib/owner-email";
import { standing, type MemoryBank } from "@/lib/memory";

async function ready() {
  const sql = await getSql();
  await sql`
    create table if not exists account_requests (
      email text primary key,
      created_at timestamptz not null default now(),
      approved_at timestamptz
    )
  `;
  return sql;
}

function asEmail(input: unknown) {
  const email = String((input as { email?: unknown })?.email ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 180);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Use a real email address.");
  return { email };
}

export const requestAccount = createServerFn({ method: "POST" })
  .validator(asEmail)
  .handler(async ({ data }) => {
    const { createLearner, ensureOwner, isOwner, passwordFor, userExists } = await import("@/lib/account-gate.server");
    if (isOwner(data.email)) {
      await ensureOwner();
      return { ok: true as const, password: passwordFor(data.email), waiting: false };
    }
    const password = passwordFor(data.email);
    if (await userExists(data.email)) {
      return { ok: true as const, password, waiting: false };
    }
    const sql = await ready();
    const existing = await sql<{ approved_at: string | null }>`
      select approved_at::text from account_requests where email = ${data.email}
    `;
    if (existing[0]?.approved_at) {
      await createLearner(data.email);
      return { ok: true as const, password, waiting: false };
    }
    if (!existing[0]) {
      const count = await sql<{ n: number }>`
        select count(*)::int as n from account_requests where approved_at is null
      `;
      if ((count[0]?.n ?? 0) >= 200) return { ok: false as const, message: "Too many accounts are waiting. Try again later." };
      await sql`insert into account_requests (email) values (${data.email})`;
    }
    return { ok: true as const, password, waiting: !existing[0]?.approved_at };
  });

export const listPending = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await ready();
    const { ensureOwner, ensureKeptAccounts } = await import("@/lib/account-gate.server");
    await ensureOwner();
    await ensureKeptAccounts();
    const caller = await sql<{ email: string }>`select email from "user" where id = ${context.userId}`;
    const owner = isOwnerEmail(caller[0]?.email ?? "");
    if (!owner) return { owner: false, waiting: [] as { email: string; password: string }[], approved: [] as { email: string; learned: number }[] };
    const rows = await sql<{ email: string }>`
      select email from account_requests where approved_at is null order by created_at asc
    `;
    const approved = await sql<{ email: string }>`
      select email from account_requests where approved_at is not null
      union
      select lower(u.email) as email
      from "user" u
      where lower(u.email) <> ${"rhandermann@gmail.com"}
        and exists (
          select 1 from "account" a
          where a."userId" = u.id and a."providerId" = 'credential'
        )
      order by email asc
    `;
    const { passwordFor } = await import("@/lib/account-gate.server");
    let learnedByEmail = new Map<string, number>();
    try {
      await sql`alter table learner_progress add column if not exists email text not null default ''`;
      const saved = await sql<{ user_id: string; email: string; data: string }>`
        select user_id, lower(email) as email, data from learner_progress
      `;
      const people = await sql<{ id: string; email: string }>`select id, lower(email) as email from "user"`;
      const emailOf = new Map(people.map((person) => [person.id, person.email]));
      learnedByEmail = new Map();
      for (const row of saved) {
        const address = row.email || emailOf.get(row.user_id) || "";
        if (!address) continue;
        let learned = 0;
        try {
          const snap = JSON.parse(row.data) as { memory?: MemoryBank };
          learned = Object.values(snap.memory ?? {}).filter((item) => standing(item, Date.now()) === "learned").length;
        } catch {
          learned = 0;
        }
        learnedByEmail.set(address, Math.max(learnedByEmail.get(address) ?? 0, learned));
      }
    } catch {
      learnedByEmail = new Map();
    }
    return {
      owner: true,
      waiting: rows.map((row) => ({ email: row.email, password: passwordFor(row.email) })),
      approved: approved.map((row) => ({ email: row.email, learned: learnedByEmail.get(row.email) ?? 0 })),
    };
  });

export const approveAccount = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(asEmail)
  .handler(async ({ context, data }) => {
    const sql = await ready();
    const caller = await sql<{ email: string }>`select email from "user" where id = ${context.userId}`;
    if (!isOwnerEmail(caller[0]?.email ?? "")) return { ok: false as const, message: "Only the teacher account can approve." };
    const { createLearner } = await import("@/lib/account-gate.server");
    await sql`
      insert into account_requests (email, approved_at)
      values (${data.email}, now())
      on conflict (email) do update set approved_at = now()
    `;
    try {
      await createLearner(data.email);
    } catch (cause) {
      return { ok: false as const, message: cause instanceof Error ? cause.message : "Could not open the account." };
    }
    return { ok: true as const };
  });

export const studentProgress = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(asEmail)
  .handler(async ({ context, data }) => {
    const sql = await ready();
    const caller = await sql<{ email: string }>`select email from "user" where id = ${context.userId}`;
    if (!isOwnerEmail(caller[0]?.email ?? "")) return null;
    const allowed = await sql<{ email: string }>`
      select email from account_requests where email = ${data.email} and approved_at is not null
    `;
    if (!allowed[0]) return null;
    await sql`
      create table if not exists learner_progress (
        user_id text primary key,
        data text not null,
        updated_at timestamptz not null default now()
      )
    `;
    await sql`alter table learner_progress add column if not exists email text not null default ''`;
    const users = await sql<{ id: string }>`select id from "user" where lower(email) = ${data.email} limit 1`;
    const userId = users[0]?.id ?? "";
    const rows = await sql<{ data: string; updated_at: string; user_id: string }>`
      select user_id, data, updated_at::text as updated_at from learner_progress
      where user_id = ${userId} or lower(email) = ${data.email}
      order by updated_at desc
    `;
    const merged = { memory: {} as MemoryBank, passed: [] as number[], updatedAt: "" };
    for (const row of rows) {
      if (!row.data) continue;
      try {
        const parsed = typeof row.data === "string" ? JSON.parse(row.data) : row.data;
        const snap = parsed as { memory?: MemoryBank; passed?: { vocab?: number[] } };
        for (const [id, item] of Object.entries(snap.memory ?? {})) {
          const other = merged.memory[id];
          if (!other || (item.reviewedAt ?? 0) >= (other.reviewedAt ?? 0)) merged.memory[id] = item;
        }
        merged.passed = [...new Set([...merged.passed, ...(snap.passed?.vocab ?? [])])];
        if (row.updated_at > merged.updatedAt) merged.updatedAt = row.updated_at;
      } catch {
        /* skip a broken copy */
      }
    }
    if (userId && rows.length > 0) {
      const raw = JSON.stringify({ memory: merged.memory, passed: { vocab: merged.passed, grammar: [] }, pictures: {}, locks: {}, vocabPick: [], shown: {}, readings: { vocab: [], grammar: [] } });
      await sql`
        insert into learner_progress (user_id, email, data, updated_at)
        values (${userId}, ${data.email}, ${raw}, now())
        on conflict (user_id) do update set email = ${data.email}, data = ${raw}, updated_at = now()
      `;
      const extras = rows.map((row) => row.user_id).filter((id) => id && id !== userId);
      for (const extra of extras) await sql`delete from learner_progress where user_id = ${extra}`;
    }
    return { userId, memory: merged.memory, passed: merged.passed, updatedAt: merged.updatedAt };
  });