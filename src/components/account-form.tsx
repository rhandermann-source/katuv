import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { isOwnerEmail } from "@/lib/owner-email";
import { approveAccount, listPending, requestAccount, studentProgress } from "@/lib/account-request.functions";
import { grammarIds, vocabIds } from "@/data/record";
import { standing, tallyBank, type MemoryBank, type Standing } from "@/lib/memory";
import { buildPassages, type Corpus } from "@/lib/readings";
import { chaptersThrough } from "@/components/chapter-slider";

const field = "h-12 rounded-2xl border border-line bg-paper px-4 text-[#2a241e] placeholder:text-[#6b5e52]";

export function AccountForm() {
  const { user, isPending } = useCurrentUserState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [issued, setIssued] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState<{ email: string; password: string }[]>([]);
  const [owner, setOwner] = useState(false);
  const [approved, setApproved] = useState<{ email: string; learned: number }[]>([]);
  const [openEmail, setOpenEmail] = useState("");

  useEffect(() => {
    if (!user || user.isDevFallback) {
      setOwner(false);
      setWaiting([]);
      setApproved([]);
      return;
    }
    let live = true;
    listPending()
      .then((result) => {
        if (!live) return;
        setOwner(result.owner);
        setWaiting(result.waiting);
        setApproved(result.approved);
      })
      .catch(() => {
        if (live) setAddNote("Could not load the account lists. Open the gear again.");
      });
    return () => {
      live = false;
    };
  }, [user?.id]);

  const [addNote, setAddNote] = useState("");
  const isMaster = isOwnerEmail(user?.primaryEmail ?? "");

  async function addToList() {
    setAddNote("");
    setError("");
    setBusy(true);
    try {
      const result = await requestAccount({ data: { email: createEmail } });
      if (!result.ok) {
        setAddNote(result.message);
        return;
      }
      const address = createEmail.trim().toLowerCase();
      if (!result.waiting) {
        setAddNote(
          address && isOwnerEmail(address)
            ? "That is your own account. It is already allowed, so it is not on this list."
            : "That address is already allowed, so it is not on this list.",
        );
        return;
      }
      setWaiting((current) => (current.some((row) => row.email === address) ? current : [...current, { email: address, password: result.password }]));
      setCreateEmail("");
      setAddNote("Added to the list below.");
    } catch (cause) {
      setAddNote(cause instanceof Error ? cause.message : "Could not add the account.");
    } finally {
      setBusy(false);
    }
  }

  if (isPending) return <p className="mt-3 text-sm text-muted">Checking the account…</p>;

  if (user && !user.isDevFallback) {
    return (
      <div className="mt-4">
        <p className="text-sm text-muted">{user.primaryEmail ?? "Signed in"}</p>
        <p className="mt-1 text-sm text-muted">This record is saved to that email.</p>
        <button
          type="button"
          className="mt-3 text-sm underline-offset-4 opacity-80 hover:underline"
          onClick={() => {
            void (async () => {
              try {
                await authClient.signOut();
              } catch {
                /* still leave the page */
              }
              try {
                sessionStorage.removeItem("grok-auth.bearer-token");
              } catch {
                /* preview token is optional */
              }
              window.location.assign("/");
            })();
          }}
        >
          Sign out
        </button>
        {isMaster || owner ? (
          <div className="mt-6">
            <h3 className="font-serif text-xl">Waiting for approval</h3>
            <form className="mt-3 flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
              <input
                type="email"
                placeholder="Email to approve"
                value={createEmail}
                onChange={(event) => setCreateEmail(event.target.value)}
                className={field}
              />
              <button type="button" disabled={busy} onClick={() => void addToList()} className="h-12 rounded-2xl border border-line font-serif text-lg disabled:opacity-60">
                Add to the list
              </button>
              {addNote ? <p className="text-sm text-muted">{addNote}</p> : null}
            </form>
            {waiting.length === 0 ? <p className="mt-3 text-sm text-muted">No new accounts.</p> : null}
            <ul className="mt-3 flex flex-col gap-2">
              {waiting.map((item) => (
                <li key={item.email} className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-3 py-3 text-[#2a241e]">
                  <span className="min-w-0 break-all text-sm">
                    {item.email}
                    <span className="mt-1 block font-semibold">{item.password}</span>
                  </span>
                  <button
                    type="button"
                    className="h-10 shrink-0 rounded-xl bg-[#3e5644] px-3 text-sm text-paper"
                    onClick={() => {
                      void approveAccount({ data: { email: item.email } })
                        .then((result) => {
                          if (!result.ok) {
                            setAddNote(result.message || "Could not approve that account.");
                            return;
                          }
                          setWaiting((current) => current.filter((row) => row.email !== item.email));
                          setApproved((current) => (current.some((row) => row.email === item.email) ? current : [...current, { email: item.email, learned: 0 }].sort((a, b) => a.email.localeCompare(b.email))));
                          setAddNote(`${item.email} can sign in now.`);
                        })
                        .catch(() => setAddNote("Could not approve that account."));
                    }}
                  >
                    Approve
                  </button>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-serif text-xl">Approved accounts</h3>
            {approved.length === 0 ? <p className="mt-2 text-sm text-muted">No approved accounts yet.</p> : null}
            <ul className="mt-3 flex flex-col gap-2">
              {approved.map((item) => (
                <li key={item.email}>
                  <button
                    type="button"
                    className="w-full rounded-2xl bg-paper px-3 py-3 text-left text-sm text-[#2a241e]"
                    onClick={() => setOpenEmail((current) => (current === item.email ? "" : item.email))}
                  >
                    {item.email}
                    <span className="mt-1 block font-semibold">{item.learned} learned</span>
                  </button>
                  {openEmail === item.email ? (
                    <StudentProgress
                      email={item.email}
                      onLearned={(count) => setApproved((current) => current.map((row) => (row.email === item.email ? { ...row, learned: count } : row)))}
                    />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  async function signIn() {
    setError("");
    setNotice("");
    if (!email.includes("@") || password.length < 7) {
      setError("Enter the email and the password you were given.");
      return;
    }
    setBusy(true);
    const result = await authClient.signIn.email({ email: email.trim(), password });
    const token = result.data?.token;
    if (token) {
      try {
        sessionStorage.setItem("grok-auth.bearer-token", token);
        localStorage.setItem("grok-auth.bearer-token", token);
      } catch {
        /* the cookie still signs in when this browser allows it */
      }
    }
    setBusy(false);
    if (result.error) {
      const teacher = email.trim().toLowerCase() === "rhandermann@gmail.com";
      setError(teacher ? "Teacher password is hebrew 1, with a space before the 1." : result.error.message || "Could not sign in.");
    }
  }

  async function create() {
    setError("");
    setNotice("");
    setIssued("");
    setBusy(true);
    try {
      const result = await requestAccount({ data: { email: createEmail } });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setIssued(result.password);
      setNotice(
        result.waiting
          ? "Write this password down. You cannot choose a different one. You can sign in after the account is approved."
          : "Write this password down. You can sign in with it now.",
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start the account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 flex flex-col gap-8">
      <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
        <h3 className="font-serif text-xl">Sign in</h3>
        <input type="email" autoComplete="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} className={field} />
        <input
          type="password"
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={field}
        />
        {error ? <p className="text-sm text-muted">{error}</p> : null}
        <button type="button" disabled={busy} onClick={() => void signIn()} className="h-12 rounded-2xl bg-[#3e5644] font-serif text-lg text-paper disabled:opacity-60">
          Sign in
        </button>
      </form>
      <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
        <h3 className="font-serif text-xl">Create account</h3>
        <p className="text-sm leading-relaxed text-muted">
          Enter an email only. A password is assigned, and it cannot be chosen. The same password is kept on the approval list. Sign-in waits until that account is approved.
        </p>
        <input
          type="email"
          autoComplete="email"
          placeholder="Email"
          value={createEmail}
          onChange={(event) => setCreateEmail(event.target.value)}
          className={field}
        />
        {issued ? (
          <p className="rounded-2xl bg-paper px-4 py-3 text-lg text-[#2a241e]">
            Password: <span className="font-semibold">{issued}</span>
          </p>
        ) : null}
        {notice ? <p className="text-sm leading-relaxed text-muted">{notice}</p> : null}
        <button type="button" disabled={busy} onClick={() => void create()} className="h-12 rounded-2xl border border-line font-serif text-lg disabled:opacity-60">
          Create account
        </button>
      </form>
    </div>
  );
}

const SLOTS: { key: Standing; label: string }[] = [
  { key: "learned", label: "Learned" },
  { key: "learning", label: "Learning" },
  { key: "unlearned", label: "Unlearned" },
];

function learnedCount(bank: MemoryBank) {
  return Object.values(bank).filter((item) => standing(item, Date.now()) === "learned").length;
}

function StudentProgress({ email, onLearned }: { email: string; onLearned?: (count: number) => void }) {
  const [bank, setBank] = useState<MemoryBank>({});
  const [passed, setPassed] = useState<number[]>([]);
  const [readingIds, setReadingIds] = useState<string[]>([]);
  const [note, setNote] = useState("Loading progress…");
  const [when, setWhen] = useState("");

  useEffect(() => {
    let live = true;
    studentProgress({ data: { email } })
      .then(async (result) => {
        if (!live || !result) return;
        setBank(result.memory);
        setPassed(result.passed);
        setWhen(result.updatedAt);
        const count = learnedCount(result.memory);
        onLearned?.(count);
        setNote(count === 0 ? "Nothing from the phone has been saved to this account yet." : "");
      })
      .catch(() => {
        if (live) setNote("Could not load this progress.");
      });
    fetch("/readings/verses.json")
      .then((response) => response.json())
      .then((corpus: Corpus) => {
        if (!live) return;
        const chapters = chaptersThrough(35);
        const labels = buildPassages(corpus, chapters, chapters).map((passage) => `reading:${passage.label}`);
        setReadingIds([...new Set(labels)]);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [email]);

  const learned = learnedCount(bank);
  const rows = [
    { title: "Vocabulary", ids: vocabIds() },
    { title: "Grammar", ids: grammarIds() },
    { title: "Readings", ids: readingIds },
  ];

  return (
    <div className="mt-2 rounded-2xl border border-line px-3 py-3">
      <p className="font-serif text-3xl">{learned} learned</p>
      {note ? <p className="mt-1 text-sm text-muted">{note}</p> : null}
      {when ? <p className="mt-1 text-xs text-muted">Saved {when.slice(0, 16).replace("T", " ")}</p> : null}
      {rows.map((row) => {
        const counts = tallyBank(bank, row.ids);
        return (
          <div key={row.title} className="mt-3">
            <p className="font-serif text-lg">{row.title}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {SLOTS.map((slot) => (
                <div key={slot.key} className="rounded-xl bg-button px-2 py-3 text-center">
                  <p className="font-serif text-2xl">{counts[slot.key]}</p>
                  <p className="mt-1 text-xs text-muted">{slot.label}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {passed.length > 0 ? <p className="mt-3 text-sm text-muted">{passed.length} vocabulary chapters passed.</p> : null}
    </div>
  );
}