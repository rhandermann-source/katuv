import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { playHebrew, afterClip } from "@/lib/speak";
import { FlagButton } from "@/components/flag-button";
import { GradeBar } from "@/components/grade-bar";
import { LearnMarks } from "@/components/learn-marks";
import { HangmanSample, spellPuzzle } from "@/components/hangman-sample";
import { WEAK_CLASSES, weakIds, weakRound, type WeakClassId, type WeakStep } from "@/data/qal-weak-perfect";
import { IMPERFECT_WEAK_CLASSES, imperfectWeakIds, imperfectWeakRound } from "@/data/qal-weak-imperfect";
import { remember } from "@/lib/memory";

type ClassName = { id: string; name: string };

export function QalWeakDrill({ onExit }: { onExit: () => void }) {
  return (
    <WeakClassDrill
      onExit={onExit}
      classes={WEAK_CLASSES}
      round={(id) => weakRound(id as WeakClassId)}
      ids={(id) => weakIds(id as WeakClassId)}
    />
  );
}

export function QalWeakImperfectDrill({ onExit }: { onExit: () => void }) {
  return <WeakClassDrill onExit={onExit} classes={IMPERFECT_WEAK_CLASSES} round={imperfectWeakRound} ids={imperfectWeakIds} />;
}

function WeakClassDrill({
  onExit,
  classes,
  round,
  ids,
}: {
  onExit: () => void;
  classes: ClassName[];
  round: (id: string) => WeakStep[];
  ids: (id: string) => string[];
}) {
  const [kind, setKind] = useState(classes[0]?.id ?? "");
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md">
      <aside className="sticky top-0 flex h-dvh w-[5.6rem] shrink-0 flex-col gap-1 overflow-y-auto border-r border-line px-1 py-3">
        <button type="button" aria-label="Back" className="grid h-9 place-items-center" onClick={onExit}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        {classes.map((item) => {
          const on = item.id === kind;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setKind(item.id)}
              className={`rounded-xl px-1 py-2 text-left text-[11px] leading-tight ${on ? "bg-[#3e5644] text-paper" : "bg-button"}`}
            >
              {item.name}
            </button>
          );
        })}
      </aside>
      <div className="min-w-0 flex-1">
        <ClassDrill key={kind} kind={kind} round={round} ids={ids} />
      </div>
    </main>
  );
}

function ClassDrill({ kind, round, ids }: { kind: string; round: (id: string) => WeakStep[]; ids: (id: string) => string[] }) {
  const [queue, setQueue] = useState(() => round(kind));
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const marks = ids(kind);
  const step = queue[0];

  function advance(right: boolean) {
    if (step && step.kind !== "spell") {
      remember(`grammar:${step.id}`, right);
      setStamp((value) => value + 1);
    }
    setQueue((current) => {
      if (right) {
        const rest = current.slice(1);
        return rest.length ? rest : round(kind);
      }
      const [missed, next, ...rest] = current;
      if (!missed || !next) return round(kind);
      return [next, missed, ...rest];
    });
    setTurn((value) => value + 1);
  }

  if (!step) return null;
  if (step.kind === "spell") {
    return (
      <HangmanSample
        key={`${step.id}:spell:${turn}`}
        chapters={[]}
        embedded
        load={() => [spellPuzzle(step.id, step.en, step.he)]}
        marks={marks}
        onExit={() => undefined}
        onDone={advance}
      />
    );
  }
  return <WeakCard key={`${step.id}:${step.kind}:${turn}`} step={step} marks={marks} stamp={stamp} onDone={advance} />;
}

function WeakCard({
  step,
  marks,
  stamp,
  onDone,
}: {
  step: Exclude<WeakStep, { kind: "spell" }>;
  marks: string[];
  stamp: number;
  onDone: (right: boolean) => void;
}) {
  const [stage, setStage] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const heardRef = useRef("");
  const holdRef = useRef<(() => void) | null>(null);
  const form = step.kind === "form";
  const he = step.he;
  const en = step.kind === "form" ? (stage >= 1 ? step.en : "") : step.en;
  const spoken = stage >= 2 && form && "sentence" in step ? step.sentence : he;

  useEffect(() => {
    if (heardRef.current === spoken) return;
    heardRef.current = spoken;
    playHebrew(audioRef.current, spoken);
  }, [spoken]);

  useEffect(() => () => holdRef.current?.(), []);

  function later(run: () => void) {
    holdRef.current?.();
    holdRef.current = afterClip(audioRef.current, run, 1000);
  }

  return (
    <div className="flex min-h-dvh flex-col px-3 py-3">
      <div className="flex justify-end">
        <LearnMarks ids={marks} stamp={stamp} />
      </div>
      <button type="button" className="mt-4 flex flex-1 flex-col" onClick={() => later(() => setStage((value) => value + 1))}>
        {step.kind === "same" ? <p className="text-center text-sm text-muted">{step.note}</p> : null}
        <p dir="rtl" className="mt-6 text-center font-hebrew text-5xl leading-tight">{he}</p>
        <p className="mt-4 min-h-8 text-center font-serif text-2xl">{en || "Tap"}</p>
        {form && stage >= 2 ? <p dir="rtl" className="mt-4 text-center font-hebrew text-3xl leading-snug">{step.sentence}</p> : null}
        {form && stage >= 3 ? <p className="mt-3 text-center text-lg text-muted">{step.sentenceEn}</p> : null}
      </button>
      <FlagButton cardId={step.id} label={`${he} — ${step.kind === "form" ? step.en : en}`} />
      <GradeBar onMiss={() => later(() => onDone(false))} onHit={() => later(() => onDone(true))} onKeep={() => later(() => onDone(true))} />
      <audio ref={audioRef} preload="auto" playsInline />
    </div>
  );
}
