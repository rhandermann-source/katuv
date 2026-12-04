import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { playHebrew } from "@/lib/speak";
import { pointed } from "@/lib/pointed";
import { FlagButton } from "@/components/flag-button";
import { LearnMarks } from "@/components/learn-marks";
import { PREPOSITION_IDS, prepositionRound, type PrepPrompt } from "@/data/preposition-drill";
import { remember } from "@/lib/memory";

function PatternWord({ text }: { text: string }) {
  const letters = text.replace(/[\u05B0-\u05BB\u05C7]/g, "");
  return (
    <p dir="rtl" className="mt-4 text-center font-hebrew text-7xl leading-none whitespace-nowrap">
      <span className="relative inline-block">
        <span className="text-[#ff2d2d]">{text}</span>
        <span dir="rtl" className="absolute top-0 right-0 text-[#c4a06a]">{letters}</span>
      </span>
    </p>
  );
}

export function PrepositionDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(prepositionRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;
  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      stamp={stamp}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : prepositionRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return prepositionRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}

export function PrepChoice({
  prompt,
  stamp,
  marks = PREPOSITION_IDS,
  lead,
  onExit,
  onDone,
}: {
  prompt: PrepPrompt;
  stamp?: number;
  marks?: string[];
  lead?: ReactNode;
  onExit?: () => void;
  onDone: (right: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const [slide, setSlide] = useState<"choice" | "rule">("choice");
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const right = picked != null && prompt.options[picked]?.right === true;
  const answer = prompt.options.find((option) => option.right)?.he ?? "";
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (prompt.example) playHebrew(audioRef.current, prompt.example.say);
    else if (prompt.noun) playHebrew(audioRef.current, prompt.noun);
  }, [prompt.noun, prompt.example]);

  useEffect(() => {
    if (picked == null || slide === "rule") return;
    let timer = 0;
    let cancelled = false;
    if (!right) {
      playHebrew(audioRef.current, answer, () => {
        if (cancelled) return;
        timer = window.setTimeout(() => {
          if (cancelled) return;
          if (prompt.rule) setSlide("rule");
          else doneRef.current(false);
        }, 1000);
      });
    } else {
      playHebrew(audioRef.current, answer, () => {
        if (cancelled) return;
        timer = window.setTimeout(() => {
          if (!cancelled) doneRef.current(true);
        }, 1000);
      });
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [picked, right, slide, prompt.rule, answer]);

  useEffect(() => {
    if (slide !== "rule" || !prompt.mark) return;
    playHebrew(audioRef.current, prompt.mark);
  }, [slide, prompt.mark]);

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
      {lead}
      <div className="relative mt-2 flex-1 overflow-hidden">
        <div className={`transition-transform duration-500 ${slide === "rule" ? "-translate-x-full" : "translate-x-0"}`}>
      {prompt.label ? (
        <p className="mt-6 text-center font-serif text-2xl text-[#a33a30]">{prompt.label}</p>
      ) : null}
      {prompt.image ? <img src={prompt.image} alt="" className="mx-auto mt-4 h-40 w-full rounded-2xl bg-paper object-contain" /> : null}
      {prompt.equation ? (
        <div className={`${prompt.label ? "mt-4" : "mt-8"} flex items-center justify-center gap-4`} dir="ltr">
          <span dir="rtl" className="font-hebrew text-5xl leading-tight">{prompt.equation.left}</span>
          <span className="font-serif text-4xl">{prompt.equation.op}</span>
          <span dir="rtl" className="font-hebrew text-5xl leading-tight">{prompt.equation.right}</span>
        </div>
      ) : null}
      {prompt.equation ? <p className="mt-4 text-center font-serif text-3xl">=</p> : null}
      {prompt.noun && !prompt.complete ? (
        <p dir="rtl" className={`${prompt.label || prompt.equation ? "mt-4" : "mt-8"} text-center font-hebrew text-5xl leading-tight`}>{prompt.noun}</p>
      ) : null}
      {prompt.example ? (
        <div className="mt-8">
          <p dir="rtl" className="text-center font-hebrew text-5xl leading-tight">{pointed(prompt.example.parts.find((part) => part.mark)?.text ?? "")}</p>
          <p className="mt-2 text-center text-sm text-muted">{prompt.example.who}</p>
          <p dir="rtl" className="mt-6 text-center font-hebrew text-3xl leading-snug">
            {prompt.example.parts.map((part, index) =>
              part.mark ? (
                <span key={index} className="text-mark">{pointed(part.text)}</span>
              ) : (
                <span key={index}>{pointed(part.text)}</span>
              ),
            )}
          </p>
          <p className="mt-6 text-center font-serif text-xl">{prompt.example.en}</p>
          <p className="mt-2 text-center text-sm text-muted">{prompt.example.ref}</p>
          <div className="mt-6">
            <FlagButton cardId={prompt.id} label={`${prompt.example.say} — ${prompt.example.en}`} />
          </div>
          <button type="button" className="mt-4 h-14 w-full rounded-2xl bg-[#3e5644] font-serif text-lg text-paper" onClick={() => onDone(true)}>
            Next
          </button>
        </div>
      ) : (
      <>
      {prompt.en ? (
        <p className={`${prompt.image ? "mt-3" : "mt-6"} text-center font-sans text-2xl leading-snug`}>
          {prompt.image ? prompt.en : <>&ldquo;{prompt.en}&rdquo;</>}
        </p>
      ) : null}
      {prompt.noun && prompt.complete ? (
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="font-serif text-lg text-[#a33a30]">{prompt.aside ?? ""}</span>
          <div dir="rtl" className="flex items-center gap-4">
            <span className="font-hebrew text-5xl leading-tight">{prompt.noun}</span>
            <span className="text-4xl tracking-widest text-muted">——</span>
          </div>
        </div>
      ) : null}
      <div className="mt-6">
        <FlagButton cardId={prompt.id} label={[prompt.label, prompt.en, prompt.noun].filter(Boolean).join(" — ")} />
        <div className="flex flex-col gap-3">
        {prompt.options.map((option, index) => {
          let tone = "border border-line bg-button";
          if (picked != null && option.right) tone = right ? "bg-[#145c32] text-[#f4efe6]" : "bg-[#1d6b3c] text-[#f4efe6]";
          if (picked === index && !option.right) tone = "bg-[#8f3d36] text-[#f4efe6]";
          return (
            <button
              key={option.he}
              type="button"
              dir="rtl"
              disabled={picked != null}
              onClick={() => setPicked(index)}
              className={`rounded-2xl px-4 leading-tight font-hebrew ${prompt.options.length > 3 ? "py-3 text-3xl" : "py-5 text-4xl"} ${tone}`}
            >
              {option.he}
            </button>
          );
        })}
        </div>
      </div>
      </>
      )}
      <audio ref={audioRef} preload="auto" playsInline />
        </div>
        <div
          className={`absolute inset-0 flex flex-col px-1 transition-transform duration-500 ${slide === "rule" ? "translate-x-0" : "translate-x-full"}`}
          onClick={() => {
            if (slide === "rule") doneRef.current(false);
          }}
        >
          <p className="mt-6 text-center font-serif text-2xl text-[#a33a30]">{prompt.label}</p>
          <p dir="rtl" className="mt-8 text-center font-hebrew text-5xl leading-tight">{answer}</p>
          <p className="mt-8 text-center font-hebrew text-2xl leading-loose">{prompt.rule}</p>
          {prompt.mark ? <PatternWord text={prompt.mark} /> : null}
          <p className="mt-10 text-center text-sm text-muted">Tap</p>
        </div>
      </div>
    </main>
  );
}
