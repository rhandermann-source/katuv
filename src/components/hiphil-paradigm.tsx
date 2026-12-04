import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { GradeBar, useSoonQueue } from "@/components/grade-bar";
import { LearnMarks } from "@/components/learn-marks";
import { describeMorph } from "@/lib/readings";
import { isDue, loadMemory, remember, returnsSoon } from "@/lib/memory";
import { canHover } from "@/lib/pointer";
import { pointed } from "@/lib/pointed";

type StemWord = {
  text: string;
  maqaf: boolean;
  lex: string;
  gloss: string;
  morph: string;
  mark: boolean;
};

type StemForm = {
  form: string;
  lex: string;
  gloss: string;
};

type StemLine = {
  id: string;
  ref: string;
  en: string;
  forms?: StemForm[];
  words: StemWord[];
};

const BATCH = 10;
let cached: Promise<Record<string, StemLine[]>> | null = null;

function loadPools() {
  cached ??= fetch("/readings/stem-sentences.json?v=3").then((response) => {
    if (!response.ok) throw new Error("sentences");
    return response.json() as Promise<Record<string, StemLine[]>>;
  });
  return cached;
}

function shuffle<T>(items: T[]) {
  const next = items.slice();
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap] as T;
    next[swap] = current as T;
  }
  return next;
}

function takeBatch(lines: StemLine[], memoryKey: string) {
  const now = Date.now();
  const memory = loadMemory();
  const due = lines.filter((line) => isDue(memory[`${memoryKey}:${line.id}`], now));
  return shuffle(due.slice(0, BATCH));
}

export function StemSentences({
  title,
  stem,
  memoryKey,
  onExit,
}: {
  title: string;
  stem: string;
  memoryKey: string;
  onExit: () => void;
}) {
  const pointRef = useRef<{ x: number; y: number } | null>(null);
  const [pool, setPool] = useState<StemLine[] | null>(null);
  const [queue, setQueue] = useState<StemLine[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [showEnglish, setShowEnglish] = useState(false);
  const [openWord, setOpenWord] = useState<number | null>(null);
  const [stamp, setStamp] = useState(0);
  const [offset, setOffset] = useState(0);
  const soon = useSoonQueue<StemLine>((item) => item.id);
  const line = queue[0];
  const marks = (pool ?? []).map((item) => `${memoryKey}:${item.id}`);

  useEffect(() => {
    let live = true;
    loadPools()
      .then((pools) => {
        if (!live) return;
        const lines = pools[stem] ?? [];
        setPool(lines);
        setQueue(takeBatch(lines, memoryKey));
        setReady(true);
      })
      .catch(() => {
        if (live) setError("The sentences could not be loaded.");
      });
    return () => {
      live = false;
    };
  }, [stem, memoryKey]);

  useEffect(() => {
    if (!soon.ready.length) return;
    const incoming = soon.ready;
    soon.consume(incoming.map((item) => item.id));
    setQueue((current) => {
      const ids = new Set(incoming.map((item) => item.id));
      const rest = current.filter((item) => !ids.has(item.id));
      if (rest.length === 0) return shuffle(incoming);
      const [first, ...tail] = rest;
      return first ? [first, ...incoming, ...tail] : incoming;
    });
  }, [soon.pulse]);

  function grade(recall: boolean | "keep") {
    if (!line) return;
    const memory = remember(`${memoryKey}:${line.id}`, recall);
    setStamp((value) => value + 1);
    setShowEnglish(false);
    setOpenWord(null);
    setOffset(0);
    if (recall === true && returnsSoon(memory)) soon.note(line, memory);
    else soon.drop(line);
    if (recall === false) {
      setQueue((current) => {
        const [missed, ...rest] = current;
        if (!missed) return current;
        const next = rest.slice();
        next.splice(Math.min(2, next.length), 0, missed);
        return next;
      });
      return;
    }
    const rest = queue.slice(1);
    setQueue(rest);
    if (rest.length === 0) onExit();
  }

  if (error) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <p className="mt-6 font-serif text-2xl">{error}</p>
      </main>
    );
  }

  if (!ready || !pool) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-6 font-serif text-3xl leading-tight">{title}</h1>
        <p className="mt-6 text-sm text-muted">Choosing ten sentences…</p>
      </main>
    );
  }

  if (!line) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <header className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <LearnMarks ids={marks} stamp={stamp} />
        </header>
        <h1 className="mt-6 font-serif text-3xl leading-tight">{title}</h1>
        <p className="mt-6 font-serif text-2xl">Nothing is due.</p>
      </main>
    );
  }

  const tint = offset > 24 ? "rgba(26,71,49,0.45)" : offset < -24 ? "rgba(92,34,30,0.5)" : "transparent";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-5">
      <header className="flex items-center justify-between gap-3">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <LearnMarks ids={marks} stamp={stamp} />
      </header>
      <h1 className="mt-3 font-serif text-2xl leading-snug">{title}</h1>
      <section
        className="mt-4 flex flex-1 touch-pan-y flex-col rounded-card border border-line bg-surface p-4 select-none"
        style={{ transform: `translateX(${offset}px)`, boxShadow: `inset 0 0 0 1000px ${tint}` }}
        onPointerDown={(event) => {
          pointRef.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!pointRef.current) return;
          const dx = event.clientX - pointRef.current.x;
          const dy = event.clientY - pointRef.current.y;
          if (Math.abs(dy) > Math.abs(dx)) return;
          setOffset(dx);
        }}
        onPointerUp={(event) => {
          const start = pointRef.current;
          pointRef.current = null;
          if (!start) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          setOffset(0);
          if (dx > 72) grade(true);
          else if (dx < -72) grade(false);
          else if (Math.abs(dx) < 28 && Math.abs(dy) < 28) {
            setOpenWord(null);
            setShowEnglish(true);
          }
        }}
        onPointerCancel={() => {
          pointRef.current = null;
          setOffset(0);
        }}
      >
        <p dir="rtl" className="w-full text-right font-hebrew text-4xl leading-relaxed">
          {line.words.map((word, index) => (
            <span
              key={`${word.text}-${index}`}
              className={`relative cursor-help touch-manipulation ${word.mark ? "text-mark" : ""}`}
              onPointerDown={(event) => event.stopPropagation()}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setOpenWord(index);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== "mouse") return;
                setOpenWord((current) => (current === index ? null : current));
              }}
              onPointerUp={(event) => {
                event.stopPropagation();
                if (event.pointerType === "mouse") return;
                setOpenWord((current) => (current === index ? null : index));
              }}
              onClick={() => {
                if (!canHover()) return;
                setOpenWord((current) => (current === index ? null : index));
              }}
            >
              {pointed(word.text)}
              {word.maqaf ? "־" : " "}
              {openWord === index ? (
                <span className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 rounded-xl border border-line bg-paper px-3 py-2 text-left text-black shadow-lg">
                  <span dir="rtl" className="block font-hebrew text-lg leading-tight text-black">
                    {pointed(word.lex)}
                  </span>
                  {word.gloss ? <span className="mt-1 block font-serif text-sm leading-snug text-black">{word.gloss}</span> : null}
                  <span className="mt-1 block text-xs leading-snug text-black">{describeMorph(word.morph)}</span>
                </span>
              ) : null}
            </span>
          ))}
        </p>
        {showEnglish ? (
          (line.forms ?? []).map((verb) => (
            <div key={`${verb.lex}-${verb.form}`} className="mt-6 text-center">
              <p className="font-serif text-xl leading-snug">{verb.form}</p>
              <p dir="rtl" className="mt-3 font-hebrew text-3xl leading-snug">
                {pointed(verb.lex)}
              </p>
              <p className="mt-1 font-serif text-base leading-snug">{verb.gloss}</p>
            </div>
          ))
        ) : (
          <p className="mt-6 min-h-16 text-center font-serif text-xl leading-snug">Tap</p>
        )}
        <p className="mt-auto text-right text-sm text-muted">{showEnglish ? line.ref : ""}</p>
      </section>
      <div className="mt-3">
        <GradeBar onMiss={() => grade(false)} onHit={() => grade(true)} onKeep={() => grade("keep")} />
      </div>
    </main>
  );
}
