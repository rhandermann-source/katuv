import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { playHebrew, afterClip } from "@/lib/speak";
import { FlagButton } from "@/components/flag-button";
import { GradeBar } from "@/components/grade-bar";
import { LearnMarks } from "@/components/learn-marks";
import { CONSTRUCT_IDS, constructRound } from "@/data/construct-drill";
import { remember } from "@/lib/memory";

export function ConstructDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(constructRound);
  const [stage, setStage] = useState(0);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const card = queue[0];
  const audioRef = useRef<HTMLAudioElement>(null);
  const holdRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (card) playHebrew(audioRef.current, card.he);
  }, [card]);

  useEffect(() => () => holdRef.current?.(), []);

  function advance(right: boolean) {
    holdRef.current?.();
    holdRef.current = afterClip(audioRef.current, () => {
      if (card) {
        remember(`grammar:${card.id}`, right);
        setStamp((value) => value + 1);
      }
      setStage(0);
      setQueue((current) => {
        if (right) {
          const rest = current.slice(1);
          return rest.length ? rest : constructRound();
        }
        const [missed, next, ...rest] = current;
        if (!missed || !next) return constructRound();
        return [next, missed, ...rest];
      });
      setTurn((value) => value + 1);
    });
  }

  if (!card) return null;
  return (
    <main key={turn} className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <header className="flex items-center justify-between gap-3">
        <button type="button" aria-label="Back" className="grid h-10 w-10 shrink-0 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <LearnMarks ids={CONSTRUCT_IDS} stamp={stamp} />
      </header>
      <button type="button" className="mt-8 flex flex-1 flex-col" onClick={() => { setStage(1); if (card) playHebrew(audioRef.current, card.he); }}>
        <p className="text-center text-xs tracking-widest text-muted uppercase">{card.number}</p>
        <p dir="rtl" className="mt-6 text-center font-hebrew text-5xl leading-tight">{card.he}</p>
        <p className="mt-6 min-h-8 text-center font-serif text-2xl">{stage ? card.en : "Tap"}</p>
      </button>
      <FlagButton cardId={card.id} label={`${card.he} — ${card.en}`} />
      <GradeBar onMiss={() => advance(false)} onHit={() => advance(true)} onKeep={() => advance(true)} />
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
