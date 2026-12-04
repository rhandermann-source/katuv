import { auth } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import { isOwnerEmail, KEPT_ACCOUNTS } from "@/lib/owner-email";

/** The master account signs in with this password. It does not wait for approval. */
export const OWNER_PASSWORD = "hebrew 1";

export function isOwner(email: string) {
  return isOwnerEmail(email);
}

/** Same email always gets the same password: "hebrew" plus three digits. The master account is fixed. */
export function passwordFor(email: string) {
  if (isOwner(email)) return OWNER_PASSWORD;
  const source = `ketuv:${email.trim().toLowerCase()}`;
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `hebrew${String((hash >>> 0) % 1000).padStart(3, "0")}`;
}

export async function userExists(email: string) {
  const sql = await getSql();
  const rows = await sql<{ id: string }>`select id from "user" where lower(email) = ${email} limit 1`;
  return Boolean(rows[0]);
}

export async function createLearner(email: string) {
  const password = passwordFor(email);
  if (!(await userExists(email))) {
    try {
      await auth.api.signUpEmail({
        body: {
          email,
          password,
          name: email.split("@")[0] || "Learner",
        },
      });
    } catch {
      if (!(await userExists(email))) await insertCredential(email, password);
    }
  }
  await setCredentialPassword(email, password);
}

async function insertCredential(email: string, password: string) {
  const { hashPassword } = await import("better-auth/crypto");
  const hashed = await hashPassword(password);
  const sql = await getSql();
  const userId = crypto.randomUUID();
  await sql`
    insert into "user" ("id", "name", "email", "emailVerified", "createdAt", "updatedAt")
    values (${userId}, ${email.split("@")[0] || "Learner"}, ${email}, true, now(), now())
  `;
  await sql`
    insert into "account" ("id", "accountId", "providerId", "userId", "password", "createdAt", "updatedAt")
    values (${crypto.randomUUID()}, ${userId}, 'credential', ${userId}, ${hashed}, now(), now())
  `;
}

async function setCredentialPassword(email: string, password: string) {
  const { hashPassword } = await import("better-auth/crypto");
  const hashed = await hashPassword(password);
  const sql = await getSql();
  const users = await sql<{ id: string }>`select id from "user" where lower(email) = ${email} limit 1`;
  const userId = users[0]?.id;
  if (!userId) return;
  const accounts = await sql<{ id: string }>`
    select id from "account" where "userId" = ${userId} and "providerId" = 'credential' limit 1
  `;
  if (accounts[0]) {
    await sql`update "account" set password = ${hashed}, "updatedAt" = now() where id = ${accounts[0].id}`;
    return;
  }
  await sql`
    insert into "account" ("id", "accountId", "providerId", "userId", "password", "createdAt", "updatedAt")
    values (${crypto.randomUUID()}, ${userId}, 'credential', ${userId}, ${hashed}, now(), now())
  `;
}

export async function ensureOwner() {
  const email = "rhandermann@gmail.com";
  await createLearner(email);
  const sql = await getSql();
  await sql`delete from account_requests where email = ${email}`;
}

/** Recreates the accounts that were already approved, so a restart does not put them back in the queue. */
export async function ensureKeptAccounts() {
  const sql = await getSql();
  await sql`
    create table if not exists account_requests (
      email text primary key,
      created_at timestamptz not null default now(),
      approved_at timestamptz
    )
  `;
  for (const email of KEPT_ACCOUNTS) {
    await sql`
      insert into account_requests (email, approved_at)
      values (${email}, now())
      on conflict (email) do update
      set approved_at = coalesce(account_requests.approved_at, now())
    `;
    await createLearner(email);
  }
}
