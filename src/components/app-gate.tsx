import { useEffect, useState, type ReactNode } from "react";
import {
  applySnapshot,
  bindAccount,
  collectSnapshot,
  hasWork,
  markHydrated,
  mergeSnapshot,
  noteChange,
  peekSnapshot,
  publishAccount,
  type LearnerSnapshot,
} from "@/lib/account";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export function AppGate({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isPending) return;
    let live = true;
    bindAccount(user?.id ?? "guest");
    void (async () => {
      if (user) {
        try {
          const headers = new Headers();
          try {
            const token = sessionStorage.getItem("grok-auth.bearer-token") || localStorage.getItem("grok-auth.bearer-token");
            if (token) headers.set("authorization", `Bearer ${token}`);
          } catch {
            /* cookie sign-in still works */
          }
          const response = await fetch("/api/progress", { credentials: "include", headers });
          const remote = response.ok ? ((await response.json()) as { snapshot?: LearnerSnapshot | null }).snapshot : null;
          if (!live) return;
          const local = collectSnapshot();
          if (remote && hasWork(remote)) applySnapshot(mergeSnapshot(local, remote));
          else if (!hasWork(local)) {
            const guest = peekSnapshot("guest");
            if (hasWork(guest)) applySnapshot(guest);
          }
        } catch {
          /* keep the copy already in this browser */
        }
      }
      if (!live) return;
      markHydrated();
      if (user) noteChange();
      publishAccount();
      setReady(true);
    })();
    return () => {
      live = false;
    };
  }, [isPending, user?.id]);

  if (!ready) {
    return (
      <main className="grid min-h-dvh place-items-center">
        <p dir="rtl" className="font-hebrew text-5xl">
          כתוב
        </p>
      </main>
    );
  }

  return children;
}
