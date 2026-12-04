import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { HOPHAL_WEAK, type HophalCard } from "@/data/hophal-weak-drill";
import { FlagButton } from "@/components/flag-button";

function shuffle<T>(items: T[]) {
  const next = items.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

function line(card: HophalCard) {
  const at = card.he.indexOf(card.verb);
  if (at < 0) return [{ text: card.he, mark: false }];
  return [
    { text: card.he.slice(0, at), mark: false },
    { text: card.verb, mark: true },
    { text: card.he.slice(at + card.verb.length), mark: false },
  ];
}

export function HophalWeakDrill({ onExit }: { onExit: () => void }) {
  const cards = useMemo(() => shuffle(HOPHAL_WEAK), []);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const card = cards[index];
  const choices = useMemo(() => (card ? shuffle([card.right, card.wrong]) : []), [card]);

  if (!card) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-auto mb-auto font-serif text-4xl">That set is done.</h1>
      </main>
    );
  }

  const right = picked != null && choices[picked] === card.right;

  function choose(choice: number) {
    if (picked != null) return;
    setPicked(choice);
    const hit = choices[choice] === card.right;
    window.setTimeout(() => {
      setPicked(null);
      setIndex((current) => current + 1);
    }, hit ? 700 : 1400);
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <p className="mt-6 text-center font-serif text-2xl text-[#9a2f2a]">Hophal</p>
      <p dir="rtl" className="mt-6 text-center font-hebrew text-4xl leading-snug">
        {line(card).map((part, partIndex) =>
          part.mark ? (
            <span key={partIndex} className="text-mark">
              {part.text}
            </span>
          ) : (
            <span key={partIndex}>{part.text}</span>
          ),
        )}
      </p>
      <p className="mt-3 text-center text-sm text-muted">{card.ref}</p>
      <div className="mt-8 flex flex-col gap-3">
        {choices.map((choice, choiceIndex) => {
          let tone = "border border-line bg-button";
          if (picked != null && choice === card.right) tone = "bg-[#145c32] text-[#f4efe6]";
          if (picked === choiceIndex && !right) tone = "bg-[#8f3d36] text-[#f4efe6]";
          return (
            <button
              key={choice}
              type="button"
              disabled={picked != null}
              onClick={() => choose(choiceIndex)}
              className={`rounded-2xl px-4 py-4 text-left font-serif text-xl leading-snug ${tone}`}
            >
              {choice}
            </button>
          );
        })}
      </div>
      <div className="mt-auto pt-6">
        <FlagButton cardId={card.id} label={`${card.he} — ${card.right}`} />
      </div>
    </main>
  );
}
