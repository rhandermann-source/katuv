import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FlagButton } from "@/components/flag-button";
import { LearnMarks } from "@/components/learn-marks";
import { VERB_CLASSES, VERB_CLASS_IDS, verbRound, type VerbCard } from "@/data/verb-class-drill";
import { playHebrew, afterClip } from "@/lib/speak";
import { remember } from "@/lib/memory";

export function VerbClassDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(verbRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const verb = queue[0];
  if (!verb) return null;
  return (
    <VerbSort
      key={`${verb.id}:${turn}`}
      verb={verb}
      marks={VERB_CLASS_IDS}
      stamp={stamp}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${verb.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : verbRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return verbRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}

export function VerbSort({
  verb,
  marks = VERB_CLASS_IDS,
  stamp,
  onExit,
  onDone,
}: {
  verb: VerbCard;
  marks?: string[];
  stamp?: number;
  onExit?: () => void;
  onDone: (right: boolean) => void;
}) {
  const [stage, setStage] = useState<"kind" | "class">("kind");
  const [picked, setPicked] = useState<string | null>(null);
  const kindRight = useRef(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    playHebrew(audioRef.current, verb.he);
  }, [verb.he]);

  useEffect(() => {
    if (!picked) return;
    const right = stage === "kind" ? (picked === "weak") === Boolean(verb.weak) : picked === verb.weak;
    let gone = false;
    const go = () => {
      if (gone) return;
      if (stage === "kind") {
        if (verb.weak) {
          kindRight.current = right;
          setStage("class");
          setPicked(null);
          return;
        }
        doneRef.current(right);
        return;
      }
      doneRef.current(kindRight.current && right);
    };
    let timer = 0;
    const cancel = afterClip(audioRef.current, () => {
      timer = window.setTimeout(go, 1000);
    }, 0);
    return () => {
      gone = true;
      cancel();
      window.clearTimeout(timer);
    };
  }, [picked, stage, verb.weak]);

  const options = stage === "kind"
    ? [{ id: "strong", name: "Strong" }, { id: "weak", name: "Weak" }]
    : VERB_CLASSES;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <header className="flex items-center justify-between gap-3">
        {onExit ? (
          <button type="button" aria-label="Back" className="grid h-10 w-10 shrink-0 place-items-center rounded-full" onClick={onExit}>
            <ArrowLeft className="h-6 w-6" />
          </button>
        ) : (
          <span />
        )}
        <LearnMarks ids={marks} stamp={stamp} />
      </header>
      <p dir="rtl" className="mt-10 text-center font-hebrew text-6xl leading-tight">{verb.he}</p>
      <p className="mt-3 text-center font-serif text-2xl">{verb.en}</p>
      <p className="mt-8 text-center text-xs tracking-widest text-muted uppercase">
        {stage === "kind" ? "Strong or weak?" : "Which class?"}
      </p>
      <FlagButton cardId={verb.id} label={`${verb.he} — ${verb.en}`} />
      <div className={`mt-4 grid flex-1 content-center gap-3 ${stage === "kind" ? "grid-cols-2" : "grid-cols-2"}`}>
        {options.map((option) => {
          const answer = stage === "kind" ? (verb.weak ? "weak" : "strong") : verb.weak;
          const right = stage === "kind" ? (picked === "weak") === Boolean(verb.weak) : picked === verb.weak;
          let tone = "border border-line bg-button";
          if (picked && option.id === answer) tone = right ? "bg-[#145c32] text-[#f4efe6]" : "bg-[#1d6b3c] text-[#f4efe6]";
          if (picked === option.id && option.id !== answer) tone = "bg-[#8f3d36] text-[#f4efe6]";
          return (
            <button
              key={option.id}
              type="button"
              disabled={picked != null}
              onClick={() => setPicked(option.id)}
              className={`rounded-2xl px-3 py-5 font-serif text-2xl ${tone}`}
            >
              {option.name}
            </button>
          );
        })}
      </div>
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
