import { useEffect, useState } from "react";
import { Flag } from "lucide-react";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import type { CardFlag } from "@/lib/flag.functions";

const MASTER = "rhandermann@gmail.com";

export function FlagButton({ cardId, label }: { cardId: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setOpen(false);
    setError("");
    setNote("");
  }, [cardId]);

  async function send() {
    setError("");
    try {
      const { flagCard } = await import("@/lib/flag.functions");
      await flagCard({ data: { cardId, label, note } });
      setSent(cardId);
      setOpen(false);
    } catch (cause) {
      setError(cause instanceof Error && cause.message ? cause.message : "Couldn't send that.");
    }
  }

  return (
    <div className="relative mb-2 flex justify-end" onPointerDown={(event) => event.stopPropagation()}>
      <button
        type="button"
        aria-label="Flag this card"
        onClick={() => setOpen((value) => !value)}
        className={`grid h-10 w-10 place-items-center rounded-full border border-line ${sent === cardId ? "bg-[#8f3d36] text-[#f4efe6]" : "bg-button text-muted"}`}
      >
        <Flag size={16} />
      </button>
      {open ? (
        <form
          className="absolute right-0 bottom-12 z-20 w-64 rounded-2xl border border-line bg-paper p-3 text-black shadow-lg"
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <p className="font-serif text-lg">What's wrong?</p>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder="Optional"
            className="mt-2 w-full resize-none rounded-xl border border-line bg-white px-2 py-1 text-sm"
          />
          {error ? <p className="mt-1 text-xs text-[#8f3d36]">{error}</p> : null}
          <button type="submit" className="mt-2 h-10 w-full rounded-xl bg-black font-serif text-paper">
            Send
          </button>
        </form>
      ) : null}
    </div>
  );
}

export function FlagInbox() {
  const user = useCurrentUser();
  const master = user?.primaryEmail?.toLowerCase() === MASTER;
  const [open, setOpen] = useState(false);
  const [flags, setFlags] = useState<CardFlag[]>([]);
  const [index, setIndex] = useState(0);
  if (!master) return null;
  const flag = flags[index];

  async function load() {
    const { listFlags } = await import("@/lib/flag.functions");
    const next = await listFlags();
    setFlags(next);
    setIndex(0);
    setOpen(true);
  }

  async function clear() {
    if (!flag) return;
    const { resolveFlag } = await import("@/lib/flag.functions");
    await resolveFlag({ data: { id: flag.id } });
    const next = flags.filter((item) => item.id !== flag.id);
    setFlags(next);
    setIndex((value) => Math.min(value, Math.max(0, next.length - 1)));
  }

  return (
    <>
      <button type="button" onClick={() => void load()} className="mt-3 h-14 w-full rounded-2xl border border-line font-serif text-lg">
        Flags
      </button>
      {open ? (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 px-5">
          <div className="w-full max-w-sm rounded-3xl bg-paper px-5 py-6 text-black">
            <p className="text-xs tracking-widest text-muted uppercase">Flagged cards</p>
            {flag ? (
              <>
                <p className="mt-4 font-serif text-2xl leading-snug">{flag.label}</p>
                {flag.note ? <p className="mt-3 text-base">{flag.note}</p> : <p className="mt-3 text-sm text-muted">No note</p>}
                <p className="mt-3 text-sm text-muted">{flag.email || "unknown"} · {index + 1} / {flags.length}</p>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  <button type="button" onClick={() => setIndex((value) => (value - 1 + flags.length) % flags.length)} className="h-11 rounded-xl border border-line font-serif">
                    Back
                  </button>
                  <button type="button" onClick={() => void clear()} className="h-11 rounded-xl bg-[#8f3d36] font-serif text-[#f4efe6]">
                    Clear
                  </button>
                  <button type="button" onClick={() => setIndex((value) => (value + 1) % flags.length)} className="h-11 rounded-xl border border-line font-serif">
                    Next
                  </button>
                </div>
              </>
            ) : (
              <p className="mt-4 font-serif text-2xl">No flags.</p>
            )}
            <button type="button" onClick={() => setOpen(false)} className="mt-4 h-11 w-full rounded-xl border border-line font-serif">
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
