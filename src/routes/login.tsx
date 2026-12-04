import { createFileRoute, Link } from "@tanstack/react-router";
import { AccountForm } from "@/components/account-form";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <h1 className="font-serif text-3xl">Account</h1>
      <AccountForm />
      <Link to="/" className="mt-8 text-center font-serif text-lg">
        Back
      </Link>
    </main>
  );
}