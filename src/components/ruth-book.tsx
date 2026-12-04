import { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { chapter2, chapter3, chapter4, scenes } from "@/data/ruth-pages";
import type { Word } from "@/data/ruth";
import { pointed } from "@/lib/pointed";
import { canHover } from "@/lib/pointer";

const CHAPTERS = [1, 2, 3, 4];

function playClip(audio: HTMLAudioElement | null, id: string) {
  if (!audio) return;
  if (id === "title") {
    audio.pause();
    return;
  }
  const src = `/books/ruth/audio/${id}.mp3${id.startsWith("ch3-") ? "?v=slow" : ""}`;
  if (!audio.src.endsWith(src)) audio.src = src;
  try {
    audio.currentTime = 0;
  } catch {
    /* a new clip may not be seekable yet */
  }
  void audio.play().catch(() => {
    /* the browser may block sound until the next click */
  });
}

function HebrewLine({ words }: { words: Word[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <p dir="rtl" className="flex flex-wrap justify-start gap-x-3 gap-y-2 rounded-2xl bg-[#161513] px-4 py-3 text-right font-hebrew text-3xl leading-relaxed text-fg">
      {words.map((word, index) => (
        <span
          key={`${word.text}-${index}`}
          className="relative cursor-help touch-manipulation"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setOpen(index);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            setOpen((current) => (current === index ? null : current));
          }}
          onPointerUp={(event) => {
            if (event.pointerType === "mouse") return;
            event.preventDefault();
            setOpen((current) => (current === index ? null : index));
          }}
          onClick={() => {
            if (!canHover()) return;
            setOpen((current) => (current === index ? null : index));
          }}
        >
          {pointed(word.text)}
          {open === index ? (
            <span className="absolute bottom-full left-1/2 z-20 mb-2 w-44 -translate-x-1/2 rounded-xl border border-line bg-paper px-3 py-2 text-left text-black shadow-lg">
              <span className="block font-hebrew text-lg leading-tight text-black">{pointed(word.lex)}</span>
              <span className="mt-1 block font-serif text-sm leading-snug text-black">{word.gloss}</span>
              <span className="mt-1 block text-xs leading-snug text-black">{word.parse}</span>
            </span>
          ) : null}
        </span>
      ))}
    </p>
  );
}

export function RuthBook({ onExit }: { onExit: () => void }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [chapter, setChapter] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const pages = chapter === 2 ? chapter2 : chapter === 3 ? chapter3 : chapter === 4 ? chapter4 : scenes;
  const scene = pages[page] ?? pages[0];
  const words = scene ? [...scene.words, ...(scene.more ?? [])] : [];

  function openChapter(number: number) {
    setChapter(number);
    setPage(0);
    const first = number === 2 ? chapter2[0] : number === 3 ? chapter3[0] : number === 4 ? chapter4[0] : scenes[0];
    playClip(audioRef.current, first.id);
  }

  function turn(next: number) {
    const scene = pages[next];
    if (!scene) return;
    setPage(next);
    playClip(audioRef.current, scene.id);
  }

  if (chapter === null) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 dir="rtl" className="mt-6 text-center font-hebrew text-5xl leading-tight">
          סֵפֶר רוּת
        </h1>
        <div className="mt-10 flex flex-col gap-3">
          {CHAPTERS.map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => openChapter(number)}
              className="h-16 rounded-2xl bg-button font-serif text-xl"
            >
              Chapter {number}
            </button>
          ))}
        </div>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-6">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setChapter(null)}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <p className="mt-2 text-xs tracking-widest text-muted uppercase">
        {scene.ref || (chapter === 3 ? "Ruth 3" : chapter === 2 ? "Ruth 2" : "Ruth 1")} · {page + 1} of {pages.length}
      </p>
      <div className="relative mt-3">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 0}
          onClick={() => turn(page - 1)}
          className="absolute top-1/2 left-2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-black bg-[#f7f1e4] font-serif text-3xl leading-none font-bold text-black shadow-[0_2px_0_#1a1a1a] disabled:opacity-30"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next page"
          disabled={page === pages.length - 1}
          onClick={() => turn(page + 1)}
          className="absolute top-1/2 right-2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-2 border-black bg-[#f7f1e4] font-serif text-3xl leading-none font-bold text-black shadow-[0_2px_0_#1a1a1a] disabled:opacity-30"
        >
          ›
        </button>
        {scene.image ? (
          <img src={scene.image} alt={scene.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        ) : (
          <div
            className="grid aspect-[4/3] w-full place-items-center rounded-2xl border border-[#c4a574]"
            style={{
              backgroundColor: "#f4e7c8",
              backgroundImage:
                "radial-gradient(ellipse at 25% 20%, rgba(255,252,244,0.85), transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(168,124,62,0.16), transparent 50%), linear-gradient(180deg, rgba(255,255,255,0.18), rgba(120,80,30,0.05))",
              boxShadow: "inset 0 0 48px rgba(92,58,18,0.16)",
            }}
          >
            <p dir="rtl" className="font-hebrew text-6xl text-[#3d2414]">
              {scene.title}
            </p>
          </div>
        )}
      </div>
      {scene.kind !== "title" ? (
        <div className="mt-4">
          <HebrewLine key={scene.id} words={words} />
        </div>
      ) : null}
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
