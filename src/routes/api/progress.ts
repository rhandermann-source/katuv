import { createFileRoute } from "@tanstack/react-router";
import { auth } from "@/lib/auth/server";
import { getSql } from "@/lib/db";
import type { LearnerSnapshot } from "@/lib/account";

async function signedIn(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user?.id) return null;
  return { id: session.user.id, email: (session.user.email ?? "").toLowerCase() };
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

function asSnapshot(input: unknown): LearnerSnapshot | null {
  if (!input || typeof input !== "object") return null;
  const raw = JSON.stringify(input);
  if (raw.length > 400_000) return null;
  return JSON.parse(raw) as LearnerSnapshot;
}

export const Route = createFileRoute("/api/progress")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const user = await signedIn(request);
        if (!user) return Response.json({ message: "Sign in to save progress." }, { status: 401 });
        const sql = await progressTable();
        const rows = await sql<{ data: string }>`
          select data from learner_progress where user_id = ${user.id} or lower(email) = ${user.email} order by updated_at desc limit 1
        `;
        if (!rows[0]?.data) return Response.json({ email: user.email, snapshot: null });
        try {
          const snapshot = typeof rows[0].data === "string" ? JSON.parse(rows[0].data) : rows[0].data;
          return Response.json({ email: user.email, snapshot });
        } catch {
          return Response.json({ email: user.email, snapshot: null });
        }
      },
      POST: async ({ request }) => {
        const user = await signedIn(request);
        if (!user) return Response.json({ message: "Sign in to save progress." }, { status: 401 });
        const snapshot = asSnapshot(await request.json().catch(() => null));
        if (!snapshot) return Response.json({ message: "Could not read that progress." }, { status: 400 });
        const sql = await progressTable();
        const raw = JSON.stringify(snapshot);
        await sql`
          insert into learner_progress (user_id, email, data, updated_at)
          values (${user.id}, ${user.email}, ${raw}, now())
          on conflict (user_id) do update set email = ${user.email}, data = ${raw}, updated_at = now()
        `;
        return Response.json({ ok: true, email: user.email });
      },
    },
  },
});
