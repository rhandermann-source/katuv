import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CHAPTER_3, type VocabWord } from "@/data/chapter3";
import { CHAPTER_4 } from "@/data/chapter4";
import { CHAPTER_5 } from "@/data/chapter5";
import { CHAPTER_6 } from "@/data/chapter6";
import { CHAPTER_7 } from "@/data/chapter7";
import { CHAPTER_8 } from "@/data/chapter8";
import { REST } from "@/data/bbh-rest";
import { qalPerfectRound, stemIds, stemRound, type Stem } from "@/data/qal-perfect-drill";
import { FlagButton } from "@/components/flag-button";
import { LearnMarks } from "@/components/learn-marks";
import { remember } from "@/lib/memory";
import { playHebrew } from "@/lib/speak";

type Part = "letter" | "vowel" | "dagesh";
type Cell = { letter: string; vowel: string; dagesh: boolean; locked?: boolean };

const VOWELS = ["ַ", "ָ", "ִ", "ֵ", "ֶ", "ֹ", "ֻ", "ְ", "ֲ", "ֱ", "ֳ"];
const EXTRA_LETTERS = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ", "ק", "ר", "ש", "ת"];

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

function parseWord(he: string): Cell[] {
  const cells: Cell[] = [];
  const marks = Array.from(he);
  let i = 0;
  while (i < marks.length) {
    const mark = marks[i];
    if (!/[\u05D0-\u05EA]/.test(mark)) {
      i += 1;
      continue;
    }
    const cell: Cell = { letter: mark, vowel: "", dagesh: false };
    i += 1;
    while (i < marks.length && marks[i] >= "\u0591" && marks[i] <= "\u05C7") {
      const point = marks[i];
      if (point === "\u05BC" || point === "\u05C1" || point === "\u05C2") cell.letter += point;
      else if (/[\u05B0-\u05BB\u05C7]/.test(point)) cell.vowel = point;
      i += 1;
    }
    cells.push(cell);
  }
  return cells;
}

type Tile = { id: string; kind: Part; value: string; used: boolean };
type Snap = { built: Cell[]; focus: { index: number; part: Part }; tiles: Tile[] };

function makeTray(cells: Cell[]): Tile[] {
  const letters = cells.filter((cell) => !cell.locked).map((cell) => cell.letter);
  const vowels = cells.map((cell) => cell.vowel).filter(Boolean);
  const used = new Set(letters.map((letter) => letter.replace(/[\u05BC\u05C1\u05C2]/g, "")));
  const extras = shuffle(EXTRA_LETTERS.filter((letter) => !used.has(letter))).slice(0, 2);
  const extraVowel = VOWELS.find((vowel) => !vowels.includes(vowel)) ?? "ָ";
  const tiles: Tile[] = [];
  let n = 0;
  for (const letter of [...letters, ...extras]) tiles.push({ id: `t${n++}`, kind: "letter", value: letter, used: false });
  for (const vowel of [...vowels, extraVowel]) tiles.push({ id: `t${n++}`, kind: "vowel", value: vowel, used: false });
  return tiles;
}

function above(vowel: string) {
  return vowel === "ֹ" || vowel === "ֺ";
}

function Holem() {
  return <span className="absolute top-3 left-1.5 h-1.5 w-1.5 rounded-full bg-black" />;
}

function Shewa() {
  return (
    <span className="flex flex-col items-center gap-px">
      <span className="h-[3px] w-[3px] rounded-full bg-black" />
      <span className="h-[3px] w-[3px] rounded-full bg-black" />
    </span>
  );
}

function Tsere() {
  return (
    <span className="flex items-center gap-1">
      <span className="h-1 w-1 rounded-full bg-black" />
      <span className="h-1 w-1 rounded-full bg-black" />
    </span>
  );
}

function VowelMark({ vowel }: { vowel: string }) {
  if (above(vowel)) return <Holem />;
  if (vowel === "\u05B0") return <Shewa />;
  if (vowel === "\u05B5") return <Tsere />;
  return <span className="font-hebrew text-4xl leading-none text-black">{vowel}</span>;
}

const PAST: Record<string, string> = {
  add: "added",
  answer: "answered",
  arise: "arose",
  ask: "asked",
  bear: "bore",
  bless: "blessed",
  break: "broke",
  build: "built",
  burn: "burned",
  bury: "buried",
  call: "called",
  capture: "captured",
  cease: "ceased",
  choose: "chose",
  come: "came",
  count: "counted",
  cover: "covered",
  curse: "cursed",
  cut: "cut",
  "delight in": "delighted in",
  die: "died",
  do: "did",
  "draw near": "drew near",
  drink: "drank",
  dwell: "dwelt",
  eat: "ate",
  fall: "fell",
  fear: "feared",
  find: "found",
  finish: "finished",
  flee: "fled",
  form: "formed",
  gather: "gathered",
  give: "gave",
  go: "went",
  "go down": "went down",
  "go out": "went out",
  "go up": "went up",
  "grow up": "grew up",
  hear: "heard",
  judge: "judged",
  keep: "kept",
  kill: "killed",
  know: "knew",
  leave: "left",
  "lie down": "lay down",
  lift: "lifted",
  live: "lived",
  love: "loved",
  "pass over": "passed over",
  perish: "perished",
  possess: "possessed",
  "pour out": "poured out",
  "put on": "put on",
  redeem: "redeemed",
  reign: "reigned",
  rejoice: "rejoiced",
  remember: "remembered",
  return: "returned",
  say: "said",
  see: "saw",
  seek: "sought",
  seize: "seized",
  send: "sent",
  serve: "served",
  set: "set",
  shepherd: "shepherded",
  sin: "sinned",
  sit: "sat",
  stand: "stood",
  "stretch out": "stretched out",
  surround: "surrounded",
  take: "took",
  think: "thought",
  trust: "trusted",
  "turn aside": "turned aside",
  uncover: "uncovered",
  understand: "understood",
  visit: "visited",
  weep: "wept",
  write: "wrote",
};

function spellEnglish(gloss: string) {
  const first = gloss.split(",")[0]?.trim() ?? "";
  if (!first.startsWith("to ")) return first;
  const rest = first.slice(3).trim();
  if (rest === "be") return "he was";
  if (rest.startsWith("be ")) return `he was ${rest.slice(3)}`;
  const past = PAST[rest];
  return past ? `he ${past}` : first;
}

function startBuilt(cells: Cell[]): Cell[] {
  return cells.map((cell) =>
    cell.locked ? { letter: cell.letter, vowel: "", dagesh: false, locked: true } : { letter: "", vowel: "", dagesh: false },
  );
}

function firstFocus(cells: Cell[]): { index: number; part: Part } {
  for (let index = 0; index < cells.length; index += 1) {
    if (!cells[index].locked) return { index, part: "letter" };
    if (cells[index].vowel) return { index, part: "vowel" };
  }
  return { index: 0, part: "letter" };
}

function stepFocus(cells: Cell[], index: number) {
  for (let next = index + 1; next < cells.length; next += 1) {
    if (!cells[next].locked) return { index: next, part: "letter" as const };
    if (cells[next].vowel) return { index: next, part: "vowel" as const };
  }
  return null;
}

function same(built: Cell[], answer: Cell[]) {
  if (built.length !== answer.length) return false;
  return built.every((cell, index) => cell.letter === answer[index].letter && cell.vowel === answer[index].vowel && cell.dagesh === answer[index].dagesh);
}

type Puzzle = { id: string; en: string; cells: Cell[]; points?: boolean };

function words(chapters: Set<number>): Puzzle[] {
  const all: VocabWord[] = [...CHAPTER_3, ...CHAPTER_4, ...CHAPTER_5, ...CHAPTER_6, ...CHAPTER_7, ...CHAPTER_8, ...Object.values(REST).flat()];
  const seen = new Set<string>();
  const playable = [];
  for (const word of all) {
    const chapter = Number(word.id.match(/^ch(\d+)/)?.[1] ?? 0);
    if (!chapters.has(chapter) || seen.has(word.id) || word.he.includes(" ") || word.he.includes("־")) continue;
    const cells = parseWord(word.he);
    if (cells.length < 2 || cells.length > 3) continue;
    seen.add(word.id);
    const en = spellEnglish(word.gloss);
    if (!en) continue;
    playable.push({ id: word.id, en, cells });
  }
  return shuffle(playable);
}

export function HangmanSample({
  onExit,
  chapters,
  load,
  marks,
  onDone,
  embedded = false,
}: {
  onExit: () => void;
  chapters: number[];
  load?: () => Puzzle[];
  marks?: string[];
  onDone?: (right: boolean) => void;
  embedded?: boolean;
}) {
  const allowed = useMemo(() => new Set(chapters), [chapters]);
  const allowedRef = useRef(allowed);
  allowedRef.current = allowed;
  const loadRef = useRef(load);
  loadRef.current = load;
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const fresh = () => (loadRef.current ? loadRef.current() : words(allowedRef.current));
  const [upcoming, setUpcoming] = useState<Puzzle[]>(() => (load ? load() : words(allowed)));
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<"play" | "right" | "wrong" | "answer">("play");
  const puzzle = upcoming[0];
  const roundKey = puzzle ? `${puzzle.id}:${turn}` : "";
  const [built, setBuilt] = useState<Cell[]>(() => startBuilt(upcoming[0]?.cells ?? []));
  const [focus, setFocus] = useState<{ index: number; part: Part }>(() => firstFocus(upcoming[0]?.cells ?? []));
  const [tiles, setTiles] = useState<Tile[]>(() => makeTray(puzzle?.cells ?? []));
  const [history, setHistory] = useState<Snap[]>([]);
  const [seen, setSeen] = useState(roundKey);
  const [markStamp, setMarkStamp] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  if (puzzle && seen !== roundKey) {
    setSeen(roundKey);
    setBuilt(startBuilt(puzzle.cells));
    setFocus(firstFocus(puzzle.cells));
    setTiles(makeTray(puzzle.cells));
    setHistory([]);
    setPhase("play");
  }
  const face = phase === "answer" && puzzle ? puzzle.cells : built;
  const lettersDone = built.length === puzzle?.cells.length && built.every((cell) => cell.letter);
  const waitingOnDot =
    !!puzzle?.points &&
    focus.part === "letter" &&
    !!puzzle.cells[focus.index]?.dagesh &&
    !puzzle.cells[focus.index]?.vowel &&
    !!built[focus.index]?.letter &&
    !built[focus.index]?.dagesh;
  const filled = !!puzzle && lettersDone && !waitingOnDot && puzzle.cells.every((cell, index) => !cell.vowel || built[index]?.vowel);

  function snapshot() {
    setHistory((current) => [...current, { built, focus, tiles }]);
  }

  function undo() {
    if (phase !== "play") return;
    const previous = history[history.length - 1];
    if (!previous) return;
    setBuilt(previous.built);
    setFocus(previous.focus);
    setTiles(previous.tiles);
    setHistory((current) => current.slice(0, -1));
  }

  function freeValue(kind: Part, value: string, list: Tile[], exceptId = "") {
    const tile = [...list].reverse().find((item) => item.used && item.id !== exceptId && item.kind === kind && item.value === value);
    if (!tile) return list;
    return list.map((item) => (item.id === tile.id ? { ...item, used: false } : item));
  }

  function select(index: number, part: Part) {
    if (phase !== "play" || !puzzle) return;
    if (part === "letter" && built[index]?.locked) return;
    if (part === "vowel" && (!built[index]?.letter || !puzzle.cells[index].vowel)) return;
    if (focus.index === index && focus.part === part) {
      const current = built[index];
      const filled = part === "letter" ? current.letter : part === "vowel" ? current.vowel : current.dagesh;
      if (!filled) return;
      snapshot();
      setBuilt((cells) => cells.map((cell, cellIndex) => {
        if (cellIndex !== index) return cell;
        if (part === "letter") return { ...cell, letter: "" };
        if (part === "vowel") return { ...cell, vowel: "" };
        return { ...cell, dagesh: false };
      }));
      setTiles((currentTiles) => freeValue(part, part === "dagesh" ? "" : String(filled), currentTiles));
      return;
    }
    setFocus({ index, part });
  }

  function spend(tile: Tile) {
    if (phase !== "play" || tile.used || !puzzle) return;
    const index = focus.index;
    const previous = built[index];
    const answer = puzzle.cells[index];
    if (!previous || !answer) return;
    if (tile.kind === "letter" && previous.locked) return;
    if (tile.kind === "vowel" && (!previous.letter || !answer.vowel)) return;
    if (tile.kind === "dagesh") {
      if (!previous.letter || !puzzle.points) return;
      const turningOn = !previous.dagesh;
      snapshot();
      setBuilt((current) => current.map((cell, cellIndex) => (cellIndex === index ? { ...cell, dagesh: !cell.dagesh } : cell)));
      if (turningOn && answer.dagesh) {
        if (answer.vowel) setFocus({ index, part: "vowel" });
        else {
          const next = stepFocus(puzzle.cells, index);
          setFocus(next ?? { index, part: "vowel" });
        }
      }
      return;
    }
    snapshot();
    setTiles((current) => {
      let next = current.map((item) => (item.id === tile.id ? { ...item, used: true } : item));
      if (tile.kind === "letter" && previous.letter) next = freeValue("letter", previous.letter, next, tile.id);
      if (tile.kind === "vowel" && previous.vowel) next = freeValue("vowel", previous.vowel, next, tile.id);
      if (tile.kind === "dagesh" && previous.dagesh) next = freeValue("dagesh", "", next, tile.id);
      return next;
    });
    setBuilt((current) => current.map((cell, cellIndex) => {
      if (cellIndex !== index) return cell;
      if (tile.kind === "letter") return { ...cell, letter: tile.value, dagesh: false };
      if (tile.kind === "vowel") return { ...cell, vowel: tile.value };
      return { ...cell, dagesh: true };
    }));
    if (tile.kind === "letter") {
      if (answer.dagesh) return;
      if (answer.vowel) setFocus({ index, part: "vowel" });
      else {
        const next = stepFocus(puzzle.cells, index);
        if (next) setFocus(next);
      }
    }
    if (tile.kind === "vowel") {
      const next = stepFocus(puzzle.cells, index);
      if (next) setFocus(next);
    }
  }

  useEffect(() => {
    if (phase !== "play" || !filled || !puzzle) return;
    setPhase(same(built, puzzle.cells) ? "right" : "wrong");
  }, [filled, phase, built, puzzle]);

  useEffect(() => {
    if (!puzzle || !marks || (phase !== "right" && phase !== "wrong")) return;
    remember(`grammar:${puzzle.id}`, phase === "right");
    setMarkStamp((value) => value + 1);
  }, [phase, puzzle, marks]);

  useEffect(() => {
    if (!puzzle || phase !== "right") return;
    const word = puzzle.cells.map((cell) => cell.letter + (cell.dagesh ? "\u05BC" : "") + cell.vowel).join("");
    let timer = 0;
    let cancelled = false;
    const leave = () => {
      if (onDoneRef.current) {
        onDoneRef.current(true);
        return;
      }
      setUpcoming((current) => {
        const rest = current.slice(1);
        return rest.length ? rest : fresh();
      });
      setTurn((current) => current + 1);
      setPhase("play");
    };
    playHebrew(audioRef.current, word, () => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
        if (!cancelled) leave();
      }, 1000);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [phase, puzzle]);

  useEffect(() => {
    if (!puzzle || phase !== "answer") return;
    const word = puzzle.cells.map((cell) => cell.letter + (cell.dagesh ? "\u05BC" : "") + cell.vowel).join("");
    let timer = 0;
    let cancelled = false;
    const leave = () => {
      if (onDoneRef.current) {
        onDoneRef.current(false);
        return;
      }
      setUpcoming((current) => {
        const [missed, next, ...rest] = current;
        if (!missed) return fresh();
        if (!next) return [missed];
        return [next, missed, ...rest];
      });
      setTurn((current) => current + 1);
      setPhase("play");
    };
    playHebrew(audioRef.current, word, () => {
      if (cancelled) return;
      timer = window.setTimeout(() => {
        if (!cancelled) leave();
      }, 1000);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [phase, puzzle]);

  useEffect(() => {
    if (phase !== "wrong") return;
    const wait = window.setTimeout(() => setPhase("answer"), 1000);
    return () => window.clearTimeout(wait);
  }, [phase]);

  const vowelsDone = phase === "play" && lettersDone && !!puzzle && puzzle.cells.every((cell, index) => !cell.vowel || built[index]?.vowel);

  function letterTone(index: number) {
    if (!puzzle) return "";
    const answer = puzzle.cells[index];
    const got = built[index];
    const ok = got?.letter === answer?.letter && Boolean(got?.dagesh) === Boolean(answer?.dagesh);
    if (phase !== "play") return "";
    if (!lettersDone || answer?.locked) return "";
    return ok ? "bg-[#d9ead3]" : "bg-[#f4d6d2]";
  }

  function vowelTone(index: number) {
    if (!puzzle) return "";
    const answer = puzzle.cells[index];
    if (!answer?.vowel) return "";
    if (!answer?.vowel || phase !== "play") return "";
    if (!vowelsDone) return "";
    return built[index]?.vowel === answer.vowel ? "bg-[#d9ead3]" : "bg-[#f4d6d2]";
  }

  function columnTone(index: number) {
    if (!puzzle || phase === "play") return "bg-[#f7f1e4]";
    if (phase === "answer") return "bg-[#d9ead3]";
    if (phase === "right") return "bg-[#b7d7a8]";
    const answer = puzzle.cells[index];
    const got = built[index];
    const ok = !!answer && !!got && got.letter === answer.letter && got.vowel === answer.vowel && Boolean(got.dagesh) === Boolean(answer.dagesh);
    return ok ? "bg-[#b7d7a8]" : "bg-[#d97b74]";
  }

  const shell = embedded
    ? "flex min-h-dvh flex-col px-2 py-3"
    : "mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8";

  if (!puzzle) {
    return (
      <main className={shell}>
        {embedded ? null : (
          <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
            <ArrowLeft className="h-6 w-6" />
          </button>
        )}
        <p className="mt-10 text-center font-serif text-2xl">Nothing in these chapters.</p>
      </main>
    );
  }

  return (
    <main className={shell}>
      <header className="flex items-center justify-between gap-3">
        {embedded ? <span /> : (
          <button type="button" aria-label="Back" className="grid h-10 w-10 shrink-0 place-items-center rounded-full" onClick={onExit}>
            <ArrowLeft className="h-6 w-6" />
          </button>
        )}
        {marks ? <LearnMarks ids={marks} stamp={markStamp} /> : null}
      </header>
      <p className="mt-8 text-center font-serif text-3xl">{puzzle.en}</p>
      <div className={`mt-6 flex flex-row-reverse justify-center ${puzzle.cells.length > 3 ? "gap-1.5" : "gap-3"}`}>
        {face.map((cell, index) => {
          const answer = puzzle.cells[index];
          if (!answer) return null;
          const vowelReady = Boolean(cell.letter && answer.vowel);
          const box = embedded
            ? puzzle.cells.length >= 5
              ? "w-11"
              : puzzle.cells.length === 4
                ? "w-12"
                : "w-14"
            : puzzle.cells.length >= 5
              ? "w-14"
              : puzzle.cells.length === 4
                ? "w-16"
                : "w-24";
          const letterSize = puzzle.cells.length >= 5 || embedded ? "text-3xl" : "text-5xl";
          return (
          <div key={index} className={`flex ${embedded ? "h-40" : "h-52"} ${box} flex-col rounded-2xl border-2 border-[#3d2414] ${columnTone(index)}`}>
            {vowelReady && above(answer.vowel) ? (
              <button
                type="button"
                onClick={() => select(index, "vowel")}
                className={`relative grid h-12 place-items-center rounded-t-xl ${vowelTone(index)} ${phase === "play" && focus.index === index && focus.part === "vowel" ? "bg-[#efe4cf]" : ""}`}
              >
                {above(cell.vowel) ? <Holem /> : null}
              </button>
            ) : (
              <div className="h-12" />
            )}
            <div className={`relative grid flex-1 place-items-center ${letterTone(index)}`}>
              <button type="button" onClick={() => select(index, "letter")} className={`absolute inset-0 ${phase === "play" && focus.index === index && focus.part === "letter" ? "bg-[#efe4cf]" : ""}`} />
              {cell.letter ? (
                <span className={`relative z-10 px-1 font-hebrew ${letterSize} leading-normal text-black`}>
                  {cell.letter}
                  {cell.dagesh ? "\u05BC" : ""}
                </span>
              ) : null}
            </div>
            {vowelReady && !above(answer.vowel) ? (
              <button
                type="button"
                onClick={() => select(index, "vowel")}
                className={`grid h-14 place-items-center rounded-b-xl border-t border-[#c4a574] ${vowelTone(index)} ${phase === "play" && focus.index === index && focus.part === "vowel" ? "bg-[#efe4cf]" : ""}`}
              >
                {cell.vowel ? <VowelMark vowel={cell.vowel} /> : null}
              </button>
            ) : (
              <div className="h-14" />
            )}
          </div>
          );
        })}
      </div>
      <FlagButton cardId={puzzle.id} label={`${puzzle.en} — ${puzzle.cells.map((cell) => cell.letter).join("")}`} />
      <div className="mt-2 flex h-20 flex-wrap justify-center gap-2">
        {(focus.part === "vowel" ? tiles.filter((tile) => tile.kind === "vowel") : tiles.filter((tile) => tile.kind === "letter")).map((tile) => (
          <button
            key={tile.id}
            type="button"
            disabled={phase !== "play" || tile.used}
            onClick={() => spend(tile)}
            className={`relative grid ${embedded ? "h-14 w-12 text-3xl" : "h-20 w-16 text-4xl"} place-items-center rounded-2xl border border-line bg-paper font-hebrew leading-normal text-black ${tile.used ? "opacity-30" : ""}`}
          >
            {above(tile.value) ? <Holem /> : <VowelMark vowel={tile.value} />}
          </button>
        ))}
        {puzzle.points && focus.part !== "vowel" ? (
          <button
            type="button"
            disabled={phase !== "play" || !built[focus.index]?.letter}
            onClick={() => spend({ id: "dagesh", kind: "dagesh", value: "\u05BC", used: false })}
            className={`grid ${embedded ? "h-14 w-12" : "h-20 w-16"} place-items-center rounded-2xl border border-line bg-paper disabled:opacity-30`}
          >
            <span className="h-3 w-3 rounded-full bg-black" />
          </button>
        ) : null}
      </div>
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}

export function spellPuzzle(id: string, en: string, he: string): Puzzle {
  return {
    id,
    en,
    points: true,
    cells: parseWord(he).map((cell) => ({
      ...cell,
      letter: cell.letter.replace(/\u05BC/g, ""),
      dagesh: cell.letter.includes("\u05BC"),
    })),
  };
}

function pointed(round: () => { id: string; en: string; he: string }[]): Puzzle[] {
  return round().map((prompt) => spellPuzzle(prompt.id, prompt.en, prompt.he));
}

function qalPuzzles(): Puzzle[] {
  return pointed(qalPerfectRound);
}

export function QalPerfectDrill({ onExit }: { onExit: () => void }) {
  return <StemDrill stems={["qal"]} onExit={onExit} />;
}

export function StemDrill({ stems, onExit }: { stems: Stem[]; onExit: () => void }) {
  const load = () => pointed(() => stemRound(stems));
  return <HangmanSample onExit={onExit} chapters={[]} load={load} marks={stemIds(stems)} />;
}
