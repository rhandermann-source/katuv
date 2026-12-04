import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CHAPTER_3, type VocabWord } from "@/data/chapter3";
import { CHAPTER_4 } from "@/data/chapter4";
import { CHAPTER_5 } from "@/data/chapter5";
import { CHAPTER_6 } from "@/data/chapter6";
import { CHAPTER_7 } from "@/data/chapter7";
import { CHAPTER_8 } from "@/data/chapter8";
import { REST } from "@/data/bbh-rest";
import { CHAPTERS_26_35 } from "@/data/bbh-26-35";
import { mediaFor } from "@/data/library";
import { HangmanSample } from "@/components/hangman-sample";
import { ChapterSlider, chaptersThrough, loadThrough, saveThrough } from "@/components/chapter-slider";
import { noteChange, scopedKey } from "@/lib/account";
import { pointed } from "@/lib/pointed";

export type Piece = { id: string; he: string; en: string; chapter: number; image?: string; video?: string };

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

function bare(he: string) {
  return he.replace(/[\u0591-\u05C7]/g, "");
}

function english(gloss: string) {
  const first = gloss.split(",")[0]?.trim() ?? "";
  return first.split(/\s+/).length <= 2 ? first : "";
}

function pool(): Piece[] {
  const groups: [number, VocabWord[]][] = [
    [2, REST[2] ?? []],
    [3, CHAPTER_3],
    [4, CHAPTER_4],
    [5, CHAPTER_5],
    [6, [...CHAPTER_6, ...(REST[6] ?? [])]],
    [7, [...CHAPTER_7, ...(REST[7] ?? [])]],
    [8, [...CHAPTER_8, ...(REST[8] ?? [])]],
  ];
  for (const key of Object.keys(REST)) {
    const number = Number(key);
    if (number >= 9) groups.push([number, REST[number] ?? []]);
  }
  for (const chapter of CHAPTERS_26_35) groups.push([chapter.number, [...chapter.words]]);
  const seen = new Set<string>();
  const pieces: Piece[] = [];
  for (const [chapter, words] of groups) {
    for (const word of words) {
      if (!word?.gloss || !word.he || !word.id) continue;
      const en = english(word.gloss);
      if (!en || seen.has(word.id)) continue;
      seen.add(word.id);
      const media = mediaFor(word);
      pieces.push({
        id: word.id,
        he: word.he,
        en,
        chapter,
        image: media?.image || media?.poster || word.image || undefined,
      });
    }
  }
  return pieces;
}

const WORDS = pool();

export function piecesFor(chapters: number[]) {
  const wanted = new Set(chapters);
  return WORDS.filter((word) => wanted.has(word.chapter));
}

export function matchChoices(answer: Piece, hebrew: boolean, deck: Piece[]) {
  return options(answer, hebrew, deck);
}

function options(answer: Piece, hebrew: boolean, deck: Piece[]) {
  const source = deck.filter((word) => word.id !== answer.id);
  const basis = hebrew ? bare(answer.he) : answer.en.toLowerCase();
  const ranked = source
    .map((word) => {
      const other = hebrew ? bare(word.he) : word.en.toLowerCase();
      let score = word.chapter === answer.chapter ? 6 : 0;
      if (Math.abs(basis.length - other.length) <= 2) score += 2;
      for (const mark of other) if (basis.includes(mark)) score += 1;
      return { word, score };
    })
    .sort((a, b) => b.score - a.score);
  const near = ranked.slice(0, 6).map((item) => item.word);
  const picked = [answer];
  const seen = new Set<string>([hebrew ? answer.he : answer.en]);
  for (const word of shuffle(near)) {
    const label = hebrew ? word.he : word.en;
    if (seen.has(label)) continue;
    seen.add(label);
    picked.push(word);
    if (picked.length === 4) break;
  }
  return shuffle(picked);
}

type MatchBox = { right: number; wrong: number; fresh: string[]; stored: string[]; again: string[] };

function loadMatch(deck: Piece[]): MatchBox {
  const keys = deck.flatMap((word) => [`${word.id}:he`, `${word.id}:en`]);
  const known = new Set(keys);
  try {
    const raw = localStorage.getItem(scopedKey("bbh-matching-v1"));
    if (raw) {
      const parsed = JSON.parse(raw) as MatchBox;
      const fresh = (parsed.fresh ?? []).filter((key) => known.has(key));
      const stored = (parsed.stored ?? []).filter((key) => known.has(key));
      const again = (parsed.again ?? []).filter((key) => known.has(key));
      const used = new Set([...fresh, ...stored, ...again]);
      return {
        right: parsed.right || 0,
        wrong: parsed.wrong || 0,
        fresh: [...fresh, ...keys.filter((key) => !used.has(key))],
        stored,
        again,
      };
    }
  } catch {
    /* start a new box */
  }
  return { right: 0, wrong: 0, fresh: shuffle(keys), stored: [], again: [] };
}

function saveMatch(box: MatchBox, active: Set<string>) {
  let previous: MatchBox = { right: 0, wrong: 0, fresh: [], stored: [], again: [] };
  try {
    const raw = localStorage.getItem(scopedKey("bbh-matching-v1"));
    if (raw) previous = JSON.parse(raw) as MatchBox;
  } catch {
    /* keep the current box */
  }
  const outside = (list: string[] | undefined) => (list ?? []).filter((key) => !active.has(key));
  localStorage.setItem(
    scopedKey("bbh-matching-v1"),
    JSON.stringify({
      right: box.right,
      wrong: box.wrong,
      fresh: [...outside(previous.fresh), ...box.fresh],
      stored: [...outside(previous.stored), ...box.stored],
      again: [...outside(previous.again), ...box.again],
    }),
  );
  noteChange();
}

function nextKey(box: MatchBox, skip: string) {
  const again = box.again.filter((key) => key !== skip);
  const fresh = box.fresh.filter((key) => key !== skip);
  const stored = box.stored.filter((key) => key !== skip);
  if (fresh.length && (box.right % 3 !== 0 || again.length === 0)) return fresh[0];
  if (again.length) return again[0];
  if (fresh.length) return fresh[0];
  return stored[0] ?? skip;
}

export function Games({ onExit }: { onExit: () => void }) {
  const [through, setThrough] = useState(loadThrough);
  const [note, setNote] = useState("");
  const [game, setGame] = useState<"menu" | "matching" | "hangman">("menu");
  const chapters = useMemo(() => chaptersThrough(through), [through]);
  const deck = useMemo(() => {
    const inRange = WORDS.filter((word) => chapters.includes(word.chapter));
    const pictures = inRange.filter((word) => word.image);
    return shuffle(pictures.length > 3 ? pictures : inRange);
  }, [chapters]);

  function open(next: "matching" | "hangman") {
    if (deck.length === 0) {
      setNote("Nothing in these chapters");
      return;
    }
    setNote("");
    setGame(next);
  }

  if (game === "hangman") return <HangmanSample key={through} chapters={chapters} onExit={() => setGame("menu")} />;
  if (game === "matching") return <Matching deck={deck} onExit={() => setGame("menu")} />;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-6 text-center font-serif text-3xl leading-tight">Review</h1>
      <ChapterSlider
        value={through}
        onChange={(next) => {
          setThrough(next);
          saveThrough(next);
          setNote("");
        }}
      />
      <div className="mt-8 flex flex-col gap-3">
        <button type="button" onClick={() => open("matching")} className="h-16 rounded-2xl bg-button font-serif text-xl">
          Match
        </button>
        <button type="button" onClick={() => open("hangman")} className="h-16 rounded-2xl bg-button font-serif text-xl">
          Spell
        </button>
      </div>
      {note ? <p className="mt-3 text-center text-sm text-muted">{note}</p> : null}
    </main>
  );
}

function Matching({ onExit, deck }: { onExit: () => void; deck: Piece[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const active = useMemo(() => new Set(deck.flatMap((word) => [`${word.id}:he`, `${word.id}:en`])), [deck]);
  const [boot] = useState(() => {
    const loaded = loadMatch(deck);
    return { box: loaded, cursor: nextKey(loaded, "") };
  });
  const [box, setBox] = useState<MatchBox>(boot.box);
  const [cursor, setCursor] = useState(boot.cursor);
  const [missed, setMissed] = useState<string[]>([]);
  const [slipped, setSlipped] = useState(false);
  const [id, mode] = cursor.split(":");
  const answer = deck.find((word) => word.id === id) ?? deck[0];
  const hebrewRound = mode !== "en";
  const choices = useMemo(() => options(answer, hebrewRound, deck), [answer, hebrewRound, deck]);

  useEffect(() => {
    saveMatch(box, active);
  }, [box, active]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !answer) return;
    if (hebrewRound) {
      audio.pause();
      return;
    }
    audio.src = `/vocab/audio/${answer.id}.mp3`;
    void audio.play().catch(() => undefined);
  }, [answer, hebrewRound]);

  function pick(word: Piece) {
    if (word.id !== answer.id) {
      setBox((current) => ({ ...current, wrong: current.wrong + 1 }));
      setSlipped(true);
      setMissed((current) => (current.includes(word.id) ? current : [...current, word.id]));
      return;
    }
    const fresh = box.fresh.filter((key) => key !== cursor);
    const again = box.again.filter((key) => key !== cursor);
    const stored = box.stored.filter((key) => key !== cursor);
    if (slipped) again.push(cursor);
    else stored.push(cursor);
    const next = { ...box, right: box.right + 1, fresh, again, stored };
    setBox(next);
    setCursor(nextKey(next, cursor));
    setMissed([]);
    setSlipped(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <p className="mt-4 flex justify-center gap-8 text-sm tracking-widest uppercase">
        <span className="text-[#1a4731]">Right {box.right}</span>
        <span className="text-mark">Wrong {box.wrong}</span>
      </p>
      {answer.image ? (
        <img src={answer.image} alt="" className="mt-6 aspect-[4/3] w-full rounded-2xl object-cover" />
      ) : null}
      {hebrewRound ? null : (
        <p dir="rtl" className="mx-auto mt-4 grid min-h-20 w-full place-items-center rounded-2xl bg-[#f7f1e4] px-4 font-hebrew text-5xl text-black">
          {pointed(answer.he)}
        </p>
      )}
      <div className="mt-6 flex flex-col gap-3">
        {choices.map((word) => (
          <button
            key={word.id}
            type="button"
            onClick={() => pick(word)}
            className={`min-h-14 rounded-2xl border border-[#c4a574] bg-[#f7f1e4] px-3 text-black ${missed.includes(word.id) ? "text-mark" : ""} ${hebrewRound ? "font-hebrew text-4xl" : "font-serif text-xl"}`}
          >
            <span dir={hebrewRound ? "rtl" : undefined}>{hebrewRound ? pointed(word.he) : word.en}</span>
          </button>
        ))}
      </div>
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
