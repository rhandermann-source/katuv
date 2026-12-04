import { createFileRoute } from "@tanstack/react-router";
import { auth } from "@/lib/auth/server";
import { getSql } from "@/lib/db";

async function emailOf(request: Request) {
  try {
    const body = (await request.clone().json()) as { email?: unknown };
    return typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return "";
  }
}

function isTeacherPassword(password: string) {
  return password.trim().toLowerCase().replace(/\s+/g, "") === "hebrew1";
}

async function withTeacherPassword(request: Request) {
  const body = (await request.clone().json()) as { password?: unknown };
  const password = typeof body.password === "string" ? body.password : "";
  if (!isTeacherPassword(password)) return request;
  const headers = new Headers(request.headers);
  headers.set("content-type", "application/json");
  return new Request(request.url, {
    method: "POST",
    headers,
    body: JSON.stringify({ ...body, password: "hebrew 1" }),
  });
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => auth.handler(request),
      POST: async ({ request }) => {
        const url = new URL(request.url);
        if (url.pathname.includes("/sign-up/")) {
          return Response.json({ message: "Create the account from the profile page." }, { status: 403 });
        }
        let next = request;
        if (url.pathname.includes("/sign-in/email")) {
          const email = await emailOf(request);
          if (email) {
            const { ensureOwner, ensureKeptAccounts, isOwner } = await import("@/lib/account-gate.server");
            await ensureKeptAccounts();
            if (isOwner(email)) {
              await ensureOwner();
              next = await withTeacherPassword(request);
            }
            const sql = await getSql();
            const pending = await sql<{ email: string }>`
              select email from account_requests where email = ${email} and approved_at is null
            `;
            const users = await sql<{ id: string }>`
              select id from "user" where lower(email) = ${email} limit 1
            `;
            if (pending[0] && !users[0]) {
              return Response.json({ message: "This account is waiting for approval." }, { status: 403 });
            }
            if (pending[0] && users[0]) {
              await sql`update account_requests set approved_at = now() where email = ${email}`;
            }
            const approved = await sql<{ email: string }>`
              select email from account_requests where email = ${email} and approved_at is not null
            `;
            if (approved[0] || users[0]) {
              const { createLearner } = await import("@/lib/account-gate.server");
              await createLearner(email);
            }
          }
        }
        return auth.handler(next);
      },
    },
  },
});