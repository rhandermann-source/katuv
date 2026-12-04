import { useState } from "react";
import { PrepChoice } from "@/components/preposition-session";
import { BINYAN_KINDS, binyanIds, binyanRound, type Binyan, type BinyanKind } from "@/data/binyan-basic";
import { remember } from "@/lib/memory";

export function BinyanDrill({ stem, onExit }: { stem: Binyan; onExit: () => void }) {
  const grouped = stem === "niphal";
  const [kind, setKind] = useState<BinyanKind>("perf");
  const load = (next: BinyanKind) => (grouped ? binyanRound(stem, next) : binyanRound(stem));
  const [queue, setQueue] = useState(() => load(kind));
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;

  function choose(next: BinyanKind) {
    if (next === kind) return;
    setKind(next);
    setQueue(load(next));
    setTurn((value) => value + 1);
  }

  const lead = grouped ? (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {BINYAN_KINDS.map((form) => (
        <button
          key={form.id}
          type="button"
          aria-pressed={form.id === kind}
          onClick={() => choose(form.id)}
          className={`h-10 rounded-xl font-serif text-sm ${form.id === kind ? "bg-[#3e5644] text-paper" : "border border-line bg-button"}`}
        >
          {form.label}
        </button>
      ))}
    </div>
  ) : null;

  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      marks={grouped ? binyanIds(stem, kind) : binyanIds(stem)}
      stamp={stamp}
      lead={lead}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : load(kind);
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return load(kind);
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}