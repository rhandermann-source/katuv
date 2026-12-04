import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FlagButton } from "@/components/flag-button";
import { LearnMarks } from "@/components/learn-marks";
import { ARTICLE_CHOICES, ARTICLE_IDS, articleRound, type ArticleKind } from "@/data/article-drill";
import { remember } from "@/lib/memory";

export function ArticleDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(articleRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const card = queue[0];
  if (!card) return null;
  return (
    <ArticleChoice
      key={`${card.id}:${turn}`}
      noun={card.noun}
      kind={card.kind}
      cardId={`art-${card.id}`}
      stamp={stamp}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:art-${card.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : articleRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return articleRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}

function ArticleChoice({
  noun,
  kind,
  cardId,
  stamp,
  onExit,
  onDone,
}: {
  noun: string;
  kind: ArticleKind;
  cardId: string;
  stamp: number;
  onExit: () => void;
  onDone: (right: boolean) => void;
}) {
  const [picked, setPicked] = useState<ArticleKind | null>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const right = picked === kind;

  useEffect(() => {
    if (picked == null) return;
    const wait = window.setTimeout(() => doneRef.current(right), right ? 900 : 1500);
    return () => window.clearTimeout(wait);
  }, [picked, right]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <header className="flex items-center justify-between gap-3">
        <button type="button" aria-label="Back" className="grid h-10 w-10 shrink-0 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <LearnMarks ids={ARTICLE_IDS} stamp={stamp} />
      </header>
      <div className="mt-16 flex items-center justify-center gap-8">
        <p dir="rtl" className="font-hebrew text-6xl leading-tight">{noun}</p>
        <div className="flex flex-col gap-3">
          {ARTICLE_CHOICES.map((choice) => {
            let tone = "border border-line bg-button";
            if (picked != null && choice.kind === kind) tone = right ? "bg-[#145c32] text-[#f4efe6]" : "bg-[#1d6b3c] text-[#f4efe6]";
            if (picked === choice.kind && choice.kind !== kind) tone = "bg-[#8f3d36] text-[#f4efe6]";
            return (
              <button
                key={choice.kind}
                type="button"
                dir="rtl"
                disabled={picked != null}
                onClick={() => setPicked(choice.kind)}
                className={`rounded-2xl px-4 py-3 font-hebrew text-4xl leading-tight ${tone}`}
              >
                {choice.he}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-8">
        <FlagButton cardId={cardId} label={noun} />
      </div>
    </main>
  );
}
