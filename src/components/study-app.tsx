import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { cardsFor, type StudyCard, type StudyStep } from "@/data/deck";
import { loadMemory, isDue, remember } from "@/lib/memory";
import { type GrammarSet } from "@/data/grammar13";
import { GRAMMAR_3_TO_14 } from "@/data/grammar-3-14";
import { GRAMMAR_SET_15_EXAMPLES } from "@/data/grammar15-examples";
import { GRAMMAR_SET_17_EXAMPLES } from "@/data/grammar17-examples";
import { GRAMMAR_SET_24_EXAMPLES } from "@/data/grammar24-examples";
import { GRAMMAR_SET_25_EXAMPLES } from "@/data/grammar25-examples";
import { GRAMMAR_AFTER_NIPHAL, GRAMMAR_BEFORE_NIPHAL } from "@/data/grammar-20-30";
import { GrammarLesson, WeakStemChart } from "@/components/grammar-lesson";
import { StemDrill } from "@/components/hangman-sample";
import { QalImperfectDrill, QalImperativeDrill } from "@/components/qal-imperfect-session";
import { ConstructDrill } from "@/components/construct-session";
import { ParticipleDrill } from "@/components/participle-session";
import { VerbSuffixDrill } from "@/components/verb-suffix-session";
import { ArticleDrill } from "@/components/article-session";
import { AdjectiveDrill } from "@/components/adjective-session";
import { NumberDrill } from "@/components/number-session";
import { PronounDrill } from "@/components/pronoun-session";
import { BinyanDrill } from "@/components/binyan-session";
import { VerbClassDrill } from "@/components/verb-class-session";
import { BINYAN_CHAPTER } from "@/data/binyan-basic";
import { PrepositionDrill } from "@/components/preposition-session";
import { MixedGrammarDrill } from "@/components/grammar-mix";
import { StemSentences } from "@/components/hiphil-paradigm";
import { HophalWeakDrill } from "@/components/hophal-weak-session";
import { QalWeakDrill, QalWeakImperfectDrill } from "@/components/qal-weak-session";
import type { Stem } from "@/data/qal-perfect-drill";
import { pointed } from "@/lib/pointed";
import { LearnMarks } from "@/components/learn-marks";
import { GradeBar, useSoonQueue } from "@/components/grade-bar";
import { FlagButton } from "@/components/flag-button";
import { returnsSoon } from "@/lib/memory";
import { noteChange, scopedKey } from "@/lib/account";
import { matchChoices, piecesFor, type Piece } from "@/components/games";
import { Profile } from "@/components/profile";
import { Readings } from "@/components/readings";
import { Paradigms } from "@/components/paradigms";

const VOCAB_PICK = "bbh-vocab-pick-v1";
const GRAMMAR_PICK = "bbh-grammar-pick-v2";
const CUSTOM_GRAMMAR = new Set([5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 18, 19, 22, 24, 26, 28, 30, 32, 33, 34]);

type ReviewSlot =
  | { kind: "card"; card: StudyCard }
  | { kind: "match"; id: string; chapter: number; answer: Piece; choices: Piece[]; hebrew: boolean };

function loadVocabPick(order: number[]) {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(scopedKey(VOCAB_PICK));
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.filter((number): number is number => typeof number === "number" && order.includes(number));
      }
    }
  } catch {
    /* first visit falls through */
  }
  return [];
}

function saveVocabPick(next: number[]) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(scopedKey(VOCAB_PICK), JSON.stringify(next));
  noteChange();
}

function saveGrammarPick(next: number[]) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(scopedKey(GRAMMAR_PICK), JSON.stringify(next));
  noteChange();
}

function playOn(
  audio: HTMLAudioElement,
  step: StudyStep,
  tokenRef: { current: number },
  leftRef: { current: number },
  onDone?: () => void,
) {
  const mine = ++tokenRef.current;
  leftRef.current = step.times;
  audio.onended = () => {
    if (tokenRef.current !== mine) return;
    if (leftRef.current > 1) {
      leftRef.current -= 1;
      window.setTimeout(() => {
        if (tokenRef.current !== mine) return;
        audio.currentTime = 0;
        void audio.play();
      }, 350);
      return;
    }
    onDone?.();
  };
  if (!step.audio) {
    audio.pause();
    return;
  }
  if (!audio.src.endsWith(step.audio)) audio.src = step.audio;
  try {
    if (audio.readyState >= 1) audio.currentTime = 0;
  } catch {
    /* a new clip may not be seekable yet */
  }
  void audio.play();
}

const GRAMMAR_NAMES: Record<number, string> = {
  3: "Syllables",
  4: "Nouns",
  5: "Article",
  6: "Prepositions",
  7: "Adjectives",
  8: "Pronouns",
  9: "Suffixes",
  10: "Construct",
  11: "Numbers",
  12: "Verbs",
  13: "Qal perfect",
  14: "Qal perfect, weak",
  15: "Qal imperfect",
  16: "Qal imperfect, weak",
  17: "Waw consecutive",
  18: "Qal imperative",
  19: "Verb suffixes",
  20: "Qal infinitive, construct",
  21: "Qal infinitive, absolute",
  22: "Qal participle",
  23: "Syntax",
  24: "Niphal",
  25: "Niphal, weak",
  26: "Piel",
  27: "Piel, weak",
  28: "Pual",
  29: "Pual, weak",
  30: "Hiphil",
  31: "Hiphil, weak",
  32: "Hophal",
  33: "Hophal, weak",
  34: "Hithpael",
  35: "Hithpael, weak",
};

const SENTENCE_TABS: Record<number, string> = {
  25: "niphal",
  27: "piel",
  29: "pual",
  31: "hiphil",
  33: "hophal",
  35: "hithpael",
};

const SENTENCE_SETS = {
  niphal: { title: "Niphal Sentences", memoryKey: "niphal-sent" },
  piel: { title: "Piel Sentences", memoryKey: "piel-sent" },
  pual: { title: "Pual Sentences", memoryKey: "pual-sent" },
  hiphil: { title: "Hiphil Sentences", memoryKey: "hiphil-sent" },
  hophal: { title: "Hophal Sentences", memoryKey: "hophal-sent" },
  hithpael: { title: "Hithpael Sentences", memoryKey: "hithpael-sent" },
};

const GRAMMAR_SECTIONS = [
  { title: "Nouns and Nominals", from: 3, to: 11 },
  { title: "Qal Verbs", from: 12, to: 23 },
  { title: "Other Verb Paradigms", from: 24, to: 35 },
];

type GrammarTopic = { number: number; name: string; exercise: GrammarSet };

function grammarTopic(heading: string, exercise: GrammarSet): GrammarTopic {
  const number = Number(heading.match(/Chapter (\d+)/)?.[1] ?? 0);
  return { number, name: GRAMMAR_NAMES[number] ?? heading, exercise };
}

const GRAMMAR_MENU: GrammarTopic[] = [
  ...GRAMMAR_3_TO_14.map((chapter) => grammarTopic(chapter.heading, chapter.exercises)),
  grammarTopic("Chapter 15", GRAMMAR_SET_15_EXAMPLES),
  grammarTopic("Chapter 17", GRAMMAR_SET_17_EXAMPLES),
  ...GRAMMAR_BEFORE_NIPHAL.map((chapter) => grammarTopic(chapter.heading, chapter.exercises)),
  grammarTopic("Chapter 24", GRAMMAR_SET_24_EXAMPLES),
  grammarTopic("Chapter 25", GRAMMAR_SET_25_EXAMPLES),
  ...GRAMMAR_AFTER_NIPHAL.map((chapter) => grammarTopic(chapter.heading, chapter.exercises)),
];

function shuffleForms<T>(items: T[]) {
  const next = items.slice();
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

function plainByChapter(chapters: number[]) {
  const grouped: Record<number, GrammarSet["forms"]> = {};
  for (const chapter of GRAMMAR_MENU) {
    if (!chapters.includes(chapter.number) || CUSTOM_GRAMMAR.has(chapter.number)) continue;
    grouped[chapter.number] = chapter.exercise.forms;
  }
  return grouped;
}

function chapterForms(chapters: number[]) {
  const forms: GrammarSet["forms"] = [];
  for (const chapter of chapters) {
    const group = plainByChapter([chapter])[chapter];
    if (group) forms.push(...shuffleForms(group));
  }
  return forms;
}

function MatchStep({
  slot,
  onExit,
  onDone,
}: {
  slot: Extract<ReviewSlot, { kind: "match" }>;
  onExit: () => void;
  onDone: () => void;
}) {
  const [missed, setMissed] = useState<string[]>([]);
  function pick(id: string) {
    if (id !== slot.answer.id) {
      setMissed((current) => (current.includes(id) ? current : [...current, id]));
      return;
    }
    onDone();
  }
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <p className="mt-4 text-xs tracking-widest text-muted uppercase">Match</p>
      {slot.answer.image ? <img src={slot.answer.image} alt="" className="mt-6 aspect-[4/3] w-full rounded-2xl object-cover" /> : null}
      {slot.hebrew ? (
        <p className="mt-6 text-center font-serif text-2xl">{slot.answer.en}</p>
      ) : (
        <p dir="rtl" className="mt-6 text-center font-hebrew text-5xl">{pointed(slot.answer.he)}</p>
      )}
      <div className="mt-6 flex flex-col gap-3">
        {slot.choices.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => pick(choice.id)}
            className={`min-h-14 rounded-2xl border border-line bg-button px-3 ${missed.includes(choice.id) ? "text-mark" : ""} ${slot.hebrew ? "font-hebrew text-4xl" : "font-serif text-xl"}`}
          >
            <span dir={slot.hebrew ? "rtl" : undefined}>{slot.hebrew ? pointed(choice.he) : choice.en}</span>
          </button>
        ))}
      </div>
    </main>
  );
}

export function StudyApp() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const tokenRef = useRef(0);
  const leftRef = useRef(1);
  const pointRef = useRef<{ x: number; y: number; photo: boolean } | null>(null);
  const skipRef = useRef(false);
  const order = Array.from({ length: 34 }, (_, index) => index + 2);
  const [selected, setSelected] = useState<number[]>(() => loadVocabPick(order));
  const [grammarSelected, setGrammarSelected] = useState<number[]>([]);
  const [grammarResting, setGrammarResting] = useState(false);
  const [screen, setScreen] = useState<"home" | "vocab" | "grammar" | "readings" | "paradigms" | "study" | "done" | "profile" | "games">("home");
  const [grammarSet, setGrammarSet] = useState<GrammarSet | null>(null);
  const [resting, setResting] = useState("");
  const [markIds, setMarkIds] = useState<string[]>([]);
  const [queue, setQueue] = useState<ReviewSlot[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [voiced, setVoiced] = useState(false);
  const [stamp, setStamp] = useState(0);
  const soon = useSoonQueue<StudyCard>((item) => item.id);
  const playedRef = useRef(false);

  const slot = queue[0];
  const card = slot?.kind === "card" ? slot.card : undefined;
  const step = card?.steps[stepIndex];

  function play(next: StudyStep, onDone?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;
    if (!next.audio) {
      audio.pause();
      return;
    }
    playOn(audio, next, tokenRef, leftRef, onDone);
  }

  function revealSpoken(index: number, spoken: StudyCard) {
    const current = spoken.steps[index];
    const upcoming = spoken.steps[index + 1];
    if (!current?.audio || current.parts?.length || current.gloss || current.en || current.sub) return;
    if (!upcoming?.parts?.length || upcoming.sub || upcoming.audio !== current.audio) return;
    skipRef.current = true;
    playedRef.current = true;
    setStepIndex(index + 1);
    play(upcoming);
  }

  function openQueue(nextQueue: ReviewSlot[]) {
    audioRef.current?.pause();
    setVoiced(false);
    playedRef.current = false;
    setQueue(nextQueue);
    setStepIndex(0);
    setOffset(0);
    setScreen("study");
  }

  function advance(next: ReviewSlot[]) {
    if (next.length === 0) {
      audioRef.current?.pause();
      setQueue([]);
      setStepIndex(0);
      setOffset(0);
      setScreen("vocab");
      return;
    }
    audioRef.current?.pause();
    setVoiced(false);
    playedRef.current = false;
    setQueue(next);
    setStepIndex(0);
    setOffset(0);
    setScreen("study");
  }

  function dueIn(chapters: number[]) {
    const now = Date.now();
    const memory = loadMemory();
    const cards = cardsFor(chapters);
    const due = cards.filter((item) => isDue(memory[item.id], now));
    const caughtUp = due
      .filter((item) => memory[item.id]?.reviewedAt)
      .sort((left, right) => (memory[left.id]?.due ?? 0) - (memory[right.id]?.due ?? 0));
    const fresh = due.filter((item) => !memory[item.id]?.reviewedAt);
    return [...caughtUp, ...fresh];
  }

  function weave(cards: StudyCard[], chapters: number[]): ReviewSlot[] {
    const memory = loadMemory();
    const deck = piecesFor(chapters);
    const seen = deck.filter((piece) => memory[piece.id]?.reviewedAt);
    const slots: ReviewSlot[] = [];
    let matches = 0;
    for (let index = 0; index < cards.length; index += 1) {
      const item = cards[index];
      if (!item) continue;
      slots.push({ kind: "card", card: item });
      if ((index + 1) % 4 !== 0 || seen.length < 2) continue;
      const answer = seen[matches % seen.length];
      if (!answer) continue;
      matches += 1;
      const choices = matchChoices(answer, matches % 2 === 1, deck);
      if (choices.length < 2) continue;
      slots.push({ kind: "match", id: `match-${answer.id}-${matches}`, chapter: answer.chapter, answer, choices, hebrew: matches % 2 === 1 });
    }
    return slots;
  }

  function review() {
    if (selected.length === 0) {
      setResting("Choose a chapter");
      return;
    }
    const chapters = [...selected].sort((left, right) => left - right);
    const groups = chapters.map((number) => dueIn([number]));
    const cards: StudyCard[] = [];
    const longest = Math.max(0, ...groups.map((group) => group.length));
    for (let index = 0; index < longest; index += 1) {
      for (const group of groups) {
        const item = group[index];
        if (item) cards.push(item);
      }
    }
    if (cards.length === 0) {
      setResting("Nothing is due");
      return;
    }
    setResting("");
    setMarkIds(cardsFor(chapters).map((item) => item.id));
    openQueue(weave(cards, chapters));
  }

  function placeBack(items: ReviewSlot[]) {
    if (items.length === 0) return items;
    const [item, ...rest] = items;
    if (!item) return items;
    const next = rest.slice();
    next.splice(Math.min(2, next.length), 0, item);
    return next;
  }

  function grade(recall: boolean | "keep") {
    if (!card) return;
    const memory = remember(card.id, recall);
    setStamp((current) => current + 1);
    if (recall === true && returnsSoon(memory)) soon.note(card, memory);
    else soon.drop(card);
    const next = recall === false ? placeBack(queue) : queue.slice(1);
    advance(next);
  }

  function hear() {
    if (!card || !step) return;
    if (step.audio && !playedRef.current) {
      playedRef.current = true;
      skipRef.current = true;
      setVoiced(true);
      const index = stepIndex;
      const spoken = card;
      play(step, () => revealSpoken(index, spoken));
      return;
    }
    const nextIndex = stepIndex < card.steps.length - 1 ? stepIndex + 1 : 0;
    const next = card.steps[nextIndex];
    playedRef.current = !!next?.audio;
    skipRef.current = true;
    setVoiced(true);
    setStepIndex(nextIndex);
    if (next?.audio) {
      const spoken = card;
      play(next, () => revealSpoken(nextIndex, spoken));
    } else audioRef.current?.pause();
  }

  useEffect(() => {
    if (screen !== "study") {
      soon.clear();
      return;
    }
    if (!soon.ready.length) return;
    const incoming = soon.ready;
    const ids = incoming.map((item) => item.id);
    soon.consume(ids);
    setQueue((current) => {
      const rest = current.filter((item) => item.kind === "match" || !ids.includes(item.card.id));
      const incomingSlots: ReviewSlot[] = incoming.map((item) => ({ kind: "card", card: item }));
      if (rest.length === 0) return incomingSlots;
      const [first, ...tail] = rest;
      return first ? [first, ...incomingSlots, ...tail] : incomingSlots;
    });
  }, [soon.pulse, screen]);

  useEffect(() => {
    if (!voiced || screen !== "study" || !step) return;
    if (skipRef.current) {
      skipRef.current = false;
      return;
    }
    play(step);
  }, [voiced, screen, card?.id, stepIndex]);

  function toggle(number: number) {
    setResting("");
    setSelected((current) => {
      const next = current.includes(number) ? current.filter((item) => item !== number) : [...current, number];
      saveVocabPick(next);
      return next;
    });
  }

  function toggleGrammar(number: number) {
    setGrammarResting(false);
    setGrammarSelected((current) => {
      const next = current.includes(number) ? current.filter((item) => item !== number) : [...current, number];
      saveGrammarPick(next);
      return next;
    });
  }

  const STEM_BY_CHAPTER: Record<number, Stem> = {
    13: "qal",
  };

  function reviewGrammar() {
    if (grammarSelected.length === 0) {
      setGrammarResting(true);
      return;
    }
    const chapters = [...grammarSelected].sort((left, right) => left - right);
    if (chapters.length > 1 && chapters.some((number) => CUSTOM_GRAMMAR.has(number))) {
      setGrammarResting(false);
      setGrammarSet({ id: `mix:${chapters.join(",")}`, title: "Review", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 5) {
      setGrammarResting(false);
      setGrammarSet({ id: "article-drill", title: "Article", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 6) {
      setGrammarResting(false);
      setGrammarSet({ id: "preposition-drill", title: "Prepositions", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 7) {
      setGrammarResting(false);
      setGrammarSet({ id: "adjective-drill", title: "Adjectives", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 8) {
      setGrammarResting(false);
      setGrammarSet({ id: "pronoun-drill", title: "Pronouns", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 11) {
      setGrammarResting(false);
      setGrammarSet({ id: "number-drill", title: "Numbers", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 12) {
      setGrammarResting(false);
      setGrammarSet({ id: "verb-class-drill", title: "Verbs", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && BINYAN_CHAPTER[grammarSelected[0]]) {
      setGrammarResting(false);
      setGrammarSet({ id: `binyan-drill:${BINYAN_CHAPTER[grammarSelected[0]]}`, title: "Review", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 10) {
      setGrammarResting(false);
      setGrammarSet({ id: "construct-drill", title: "Construct", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 14) {
      setGrammarResting(false);
      setGrammarSet({ id: "qal-weak-drill", title: "Qal perfect, weak", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && [25, 27, 29].includes(grammarSelected[0])) {
      setGrammarResting(false);
      setGrammarSet({ id: `weak-stem:${grammarSelected[0]}`, title: "Review", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 16) {
      setGrammarResting(false);
      setGrammarSet({ id: "qal-weak-imperfect-drill", title: "Qal imperfect, weak", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 15) {
      setGrammarResting(false);
      setGrammarSet({ id: "qal-imperfect-drill", title: "Qal imperfect", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 22) {
      setGrammarResting(false);
      setGrammarSet({ id: "participle-drill", title: "Qal participle", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 19) {
      setGrammarResting(false);
      setGrammarSet({ id: "verb-suffix-drill", title: "Verb suffixes", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 33) {
      setGrammarResting(false);
      setGrammarSet({ id: "hophal-weak-drill", title: "Hophal, weak", forms: [] });
      return;
    }
    if (grammarSelected.length === 1 && grammarSelected[0] === 18) {
      setGrammarResting(false);
      setGrammarSet({ id: "qal-imperative-drill", title: "Qal imperative", forms: [] });
      return;
    }
    const chosen = GRAMMAR_MENU.filter((chapter) => grammarSelected.includes(chapter.number));
    const stems = chosen.map((chapter) => STEM_BY_CHAPTER[chapter.number]).filter((stem): stem is Stem => !!stem);
    if (chosen.length > 0 && stems.length === chosen.length) {
      setGrammarResting(false);
      setGrammarSet({ id: `stem-drill:${stems.join(",")}`, title: "Review", forms: [] });
      return;
    }
    const forms = chapterForms(chapters);
    if (forms.length === 0) {
      setGrammarResting(true);
      return;
    }
    setGrammarResting(false);
    setGrammarSet({ id: `review-grammar:${chapters.join(",")}`, title: "Review", forms });
  }

  if (screen === "home") {
    return (
      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-5 py-10">
        <button
          type="button"
          aria-label="Profile"
          onClick={() => setScreen("profile")}
          className="absolute top-6 right-5 grid h-11 w-11 place-items-center rounded-full text-muted"
        >
          <Settings size={22} />
        </button>
        <h1 dir="rtl" className="w-full text-center font-hebrew text-7xl leading-none font-black">
          כתוב
        </h1>
        <p className="mt-5 text-center font-serif text-base text-muted">
          Studying <em>Basics of Biblical Hebrew</em>
        </p>
        <div className="mt-10 flex w-56 flex-col gap-3">
          <button type="button" onClick={() => setScreen("vocab")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Vocabulary
          </button>
          <button type="button" onClick={() => setScreen("grammar")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Grammar
          </button>
          <button type="button" onClick={() => setScreen("readings")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Readings
          </button>
          <button type="button" onClick={() => setScreen("paradigms")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Paradigms
          </button>
        </div>
        <p className="absolute bottom-6 text-center text-xs tracking-wide text-muted">beta version 1.0</p>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  if (screen === "profile") {
    return (
      <Profile onExit={() => setScreen("home")} />
    );
  }

  if (screen === "readings") {
    return <Readings onExit={() => setScreen("home")} />;
  }

  if (screen === "paradigms") {
    return <Paradigms onExit={() => setScreen("home")} />;
  }

  if (screen === "grammar" && grammarSet) {
    if (grammarSet.id.startsWith("mix:")) {
      const chapters = grammarSet.id.slice(4).split(",").map(Number).filter((number) => Number.isFinite(number));
      return <MixedGrammarDrill chapters={chapters} plainByChapter={plainByChapter(chapters)} onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "article-drill") {
      return <ArticleDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "preposition-drill") {
      return <PrepositionDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "verb-suffix-drill") {
      return <VerbSuffixDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "participle-drill") {
      return <ParticipleDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "adjective-drill") {
      return <AdjectiveDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "pronoun-drill") {
      return <PronounDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id.startsWith("sentences:")) {
      const stem = grammarSet.id.slice("sentences:".length) as keyof typeof SENTENCE_SETS;
      const set = SENTENCE_SETS[stem];
      if (set) return <StemSentences title={set.title} stem={stem} memoryKey={set.memoryKey} onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id.startsWith("binyan-drill:")) {
      const stem = grammarSet.id.slice("binyan-drill:".length);
      if (stem === "niphal" || stem === "piel" || stem === "pual" || stem === "hiphil" || stem === "hophal" || stem === "hithpael") {
        return <BinyanDrill stem={stem} onExit={() => setGrammarSet(null)} />;
      }
    }
    if (grammarSet.id === "number-drill") {
      return <NumberDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "verb-class-drill") {
      return <VerbClassDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "construct-drill") {
      return <ConstructDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "qal-weak-drill") {
      return <QalWeakDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id.startsWith("weak-stem:")) {
      const chapter = Number(grammarSet.id.slice("weak-stem:".length));
      return <WeakStemChart chapter={chapter} onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "qal-weak-imperfect-drill") {
      return <QalWeakImperfectDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "qal-imperfect-drill") {
      return <QalImperfectDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "hophal-weak-drill") {
      return <HophalWeakDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id === "qal-imperative-drill") {
      return <QalImperativeDrill onExit={() => setGrammarSet(null)} />;
    }
    if (grammarSet.id.startsWith("stem-drill:") || grammarSet.id === "grammar-13-examples") {
      const stems = (grammarSet.id === "grammar-13-examples" ? "qal" : grammarSet.id.slice("stem-drill:".length))
        .split(",")
        .filter(Boolean) as Stem[];
      return <StemDrill key={grammarSet.id} stems={stems} onExit={() => setGrammarSet(null)} />;
    }
    return <GrammarLesson key={grammarSet.id} set={grammarSet} review={grammarSet.id.startsWith("review-grammar")} onExit={() => setGrammarSet(null)} />;
  }

  if (screen === "grammar") {
    const grammarChapters = [...grammarSelected].sort((left, right) => left - right);
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setScreen("home")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-6 text-center font-serif text-3xl leading-tight">Grammar</h1>
        {GRAMMAR_SECTIONS.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="px-1 text-xs tracking-widest text-muted uppercase">{section.title}</h2>
            <div className="mt-3 flex flex-col gap-2">
              {Array.from({ length: section.to - section.from + 1 }, (_, index) => section.from + index).map((number) => {
                const on = grammarSelected.includes(number);
                const name = GRAMMAR_NAMES[number] ?? "";
                const row = (
                  <button
                    key={number}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleGrammar(number)}
                    className={`flex h-12 items-center gap-3 rounded-2xl px-3 text-left ${on ? "bg-[#3e5644] text-paper" : "border border-line bg-button"}`}
                  >
                    <span className="w-8 text-center font-serif text-xl">{number}</span>
                    <span className="font-serif text-lg">{name}</span>
                  </button>
                );
                const tab = SENTENCE_TABS[number];
                if (!tab) return row;
                const set = SENTENCE_SETS[tab as keyof typeof SENTENCE_SETS];
                return [
                  row,
                  <button
                    key={`${tab}-sentences`}
                    type="button"
                    onClick={() => setGrammarSet({ id: `sentences:${tab}`, title: set.title, forms: [] })}
                    className="flex h-12 items-center gap-3 rounded-2xl border border-line bg-button px-3 text-left"
                  >
                    <span className="w-8" />
                    <span className="font-serif text-lg">{set.title}</span>
                  </button>,
                ];
              })}
            </div>
          </section>
        ))}
        <div className="sticky bottom-0 mt-auto bg-bg/90 py-4 backdrop-blur-sm">
          <button type="button" onClick={reviewGrammar} className="h-16 w-full rounded-2xl bg-button font-serif text-xl">
            Review
          </button>
          {grammarChapters.length > 1 ? (
            <p className="mt-3 text-center text-sm text-muted">Chapters {grammarChapters.join(", ")}</p>
          ) : null}
          {grammarResting ? (
            <p className="mt-3 text-center text-sm text-muted">
              {grammarSelected.length === 0 ? "Choose a chapter" : "Nothing is due"}
            </p>
          ) : null}
        </div>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  if (screen === "vocab") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setScreen("home")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-2 text-center font-serif text-3xl leading-tight">Vocabulary</h1>
        <div className="mt-6 grid grid-cols-6 gap-2">
          {order.map((number) => {
            const on = selected.includes(number);
            return (
              <button
                key={number}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(number)}
                className={`grid h-11 place-items-center rounded-xl font-serif text-lg ${on ? "bg-[#3e5644] text-paper" : "border border-line bg-button"}`}
              >
                {number}
              </button>
            );
          })}
        </div>
        <div className="sticky bottom-0 mt-auto pt-3 pb-8">
          <button type="button" onClick={review} className="h-16 w-full rounded-2xl bg-button font-serif text-xl">
            Review
          </button>
          <p className="mt-2 h-5 text-center text-sm text-muted">{resting ?? ""}</p>
        </div>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  if (screen === "study" && slot?.kind === "match") {
    return (
      <MatchStep
        slot={slot}
        onExit={() => {
          audioRef.current?.pause();
          setScreen("vocab");
        }}
        onDone={() => advance(queue.slice(1))}
      />
    );
  }

  if (screen === "done" || screen !== "study" || slot?.kind !== "card" || !card || !step) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setScreen("vocab")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex flex-1 flex-col justify-center gap-6">
          <p className="text-xs tracking-widest text-muted uppercase">Finished</p>
          <h1 className="font-serif text-4xl">That set is done.</h1>
        </div>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  const tint = offset > 24 ? "rgba(26,71,49,0.45)" : offset < -24 ? "rgba(92,34,30,0.5)" : "transparent";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-5">
      <header className="flex items-center justify-between gap-3">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setScreen("vocab")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <LearnMarks ids={markIds} stamp={stamp} />
      </header>
      <section
        className="mt-4 flex flex-1 touch-pan-y flex-col gap-4 rounded-card border border-line bg-surface p-3.5 select-none"
        style={{ transform: `translateX(${offset}px)`, boxShadow: `inset 0 0 0 1000px ${tint}` }}
        onPointerDown={(event) => {
          const el = event.target instanceof Element ? event.target : null;
          pointRef.current = { x: event.clientX, y: event.clientY, photo: !!el?.closest("img,video") };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!pointRef.current || pointRef.current.photo) return;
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
          if (!start.photo && dx > 72) grade(true);
          else if (!start.photo && dx < -72) grade(false);
          else if (Math.abs(dx) < 28 && Math.abs(dy) < 28) hear();
        }}
        onPointerCancel={() => {
          pointRef.current = null;
          setOffset(0);
        }}
      >
        {step.video ? (
          <video
            key={step.video}
            src={step.video}
            poster={step.poster}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={(event) => {
              event.currentTarget.play().catch(() => undefined);
            }}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        ) : step.image ? (
          <img src={step.image} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        ) : null}
        <p dir="rtl" className="min-h-16 text-center font-hebrew text-5xl leading-tight">
          {step.parts?.map((part, partIndex) =>
            part.mark ? (
              <span key={partIndex} className="text-mark">
                {pointed(part.text)}
              </span>
            ) : (
              <span key={partIndex}>{pointed(part.text)}</span>
            ),
          )}
        </p>
        <p className="min-h-6 text-center text-base text-fg">{step.sub ?? ""}</p>
        <p className="min-h-8 text-center text-lg text-muted">{step.gloss ?? ""}</p>
        {step.lex ? <p dir="rtl" className="text-center font-hebrew text-3xl leading-tight text-muted">{pointed(step.lex)}</p> : null}
        <p className="min-h-7 text-center text-lg text-muted">{step.en ?? ""}</p>
        <p className="mt-auto text-right text-sm text-muted">{step.ref ?? ""}</p>
      </section>
      <FlagButton cardId={card.id} label={step.gloss || step.en || card.id} />
      <GradeBar onMiss={() => grade(false)} onHit={() => grade(true)} onKeep={() => grade("keep")} />
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
