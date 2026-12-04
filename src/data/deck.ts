import { CHAPTER_3, type VocabWord } from "@/data/chapter3";
import { CHAPTER_4 } from "@/data/chapter4";
import { CHAPTER_5 } from "@/data/chapter5";
import { CHAPTER_6 } from "@/data/chapter6";
import { CHAPTER_7 } from "@/data/chapter7";
import { CHAPTER_8 } from "@/data/chapter8";
import { CHAPTER_20 } from "@/data/chapter20";
import { REST } from "@/data/bbh-rest";
import { CHAPTERS_26_35 } from "@/data/bbh-26-35";
import { mediaFor } from "@/data/library";
import { isDue, type MemoryBank } from "@/lib/memory";

export type PhrasePart = { text: string; mark?: boolean };

export type StudyStep = {
  image?: string;
  video?: string;
  poster?: string;
  parts?: PhrasePart[];
  sub?: string;
  en?: string;
  gloss?: string;
  lex?: string;
  ref?: string;
  plate?: boolean;
  audio: string;
  times: number;
};

export type StudyCard = {
  id: string;
  chapter: number;
  steps: StudyStep[];
};

const LISTS: { number: number; title: string; words: VocabWord[] }[] = [
  { number: 2, title: "Names", words: REST[2] },
  { number: 3, title: "Nouns", words: CHAPTER_3 },
  { number: 4, title: "Nouns", words: CHAPTER_4 },
  { number: 5, title: "Nouns", words: CHAPTER_5 },
  { number: 6, title: "Prepositions", words: [...CHAPTER_6, ...REST[6]] },
  { number: 7, title: "Adjectives", words: [...CHAPTER_7, ...REST[7]] },
  { number: 8, title: "Pronouns", words: [...CHAPTER_8, ...REST[8]] },
  { number: 9, title: "Pronominal Suffixes", words: REST[9] },
  { number: 10, title: "Construct Chain", words: REST[10] },
  { number: 11, title: "Numbers", words: REST[11] },
  { number: 12, title: "Verbs", words: REST[12] },
  { number: 13, title: "Qal Perfect", words: REST[13] },
  { number: 14, title: "Qal Perfect, Weak", words: REST[14] },
  { number: 15, title: "Qal Imperfect", words: REST[15] },
  { number: 16, title: "Qal Imperfect, Weak", words: REST[16] },
  { number: 17, title: "Waw Consecutive", words: REST[17] },
  { number: 18, title: "Imperative", words: REST[18] },
  { number: 19, title: "Verb Suffixes", words: REST[19] },
  { number: 20, title: "Infinitive Construct", words: REST[20] },
  { number: 21, title: "Infinitive Absolute", words: REST[21] },
  { number: 22, title: "Qal Participle", words: REST[22] },
  { number: 23, title: "Sentence Syntax", words: REST[23] },
  { number: 24, title: "Niphal", words: REST[24] },
  { number: 25, title: "Niphal, Weak", words: REST[25] },
  ...CHAPTERS_26_35,
];

export const CHAPTERS = LISTS.map((chapter) => ({
  number: chapter.number,
  title: chapter.title,
  count: chapter.words.length + (chapter.number === 20 ? CHAPTER_20.length : 0),
}));

function nounCard(chapter: number, word: VocabWord): StudyCard {
  const media = mediaFor(word);
  const image = media?.image || word.image;
  const video = media?.video;
  const poster = media?.poster || image;
  const heard = new Set([
    "ch24-yasha",
    "ch24-kun",
    "ch24-malat",
    "ch24-nacham",
    "ch24-nakah",
    "ch24-natsav",
    "ch24-natsal",
    "ch24-satar",
    "ch24-shachat",
    "ch24-shamad",
    "ch26-baqash",
    "ch26-tsavah",
    "ch26-nava",
    "ch26-sharat",
    "ch26-qatar",
    "ch26-mahar",
    "ch30-nagad",
    "ch30-shalakh",
    "ch32-nabat",
    "ch32-yadah",
    "ch34-palal",
    "ch35-chavah",
  ]);
  const fresh = heard.has(word.id)
    ? "?v=2"
    : word.id === "ch13-malakh" || word.id === "ch4-lev" || word.id === "ch6-chokhmah" || word.id === "ch14-alah"
      ? "?v=4"
      : word.id === "ch6-tachat" || word.id === "ch6-tavekh" || word.id === "ch12-halakh" || word.id === "ch12-akh" || word.id === "ch11-avon" || word.id === "ch19-dor" || word.id === "ch21-panah" || word.id === "ch20-samach" || word.id === "ch21-shaar"
        ? "?v=2"
        : word.id === "ch6-lemaan" || word.id === "ch13-barakh" || word.id === "ch16-yasaf" || word.id === "ch16-tamam"
          ? "?v=3"
          : "";
  const clip = `/vocab/audio/${word.id}.mp3${fresh}`;
  const phraseAudio = word.phrase.length ? `/vocab/audio/${word.id}-phrase.mp3${fresh}` : "";
  const visual = video ? { video, poster } : image ? { image } : {};
  const steps: StudyStep[] = [
    { ...visual, audio: clip, times: 1 },
    { ...visual, parts: [{ text: word.he }], audio: clip, times: 1 },
    { ...visual, parts: [{ text: word.he }], gloss: word.gloss, lex: word.lex, audio: "", times: 1 },
  ];
  for (const alt of media?.alts ?? []) {
    const altVisual = alt.image ? { image: alt.image } : { video: alt.video, poster: alt.poster };
    steps.push(
      { ...altVisual, audio: clip, times: 1 },
      { ...altVisual, parts: [{ text: word.he }], gloss: alt.gloss, lex: word.lex, audio: clip, times: 1 },
    );
    if (alt.phrase?.length && alt.audio) {
      steps.push({ audio: alt.audio, times: 1 });
      steps.push({ parts: alt.phrase, ref: alt.ref, audio: alt.audio, times: 1 });
      steps.push({ parts: alt.phrase, en: alt.phraseEn, ref: alt.ref, audio: "", times: 1 });
    }
  }
  if (word.phrase.length > 0) {
    steps.push({ audio: phraseAudio, times: 1 });
    steps.push({
      parts: word.phrase,
      ref: word.ref,
      audio: phraseAudio,
      times: 1,
    });
    steps.push({
      parts: word.phrase,
      en: word.phraseEn,
      ref: word.ref,
      audio: "",
      times: 1,
    });
  }
  return { id: `${chapter}:${word.id}`, chapter, steps };
}

export function cardsFor(chapters: number[]): StudyCard[] {
  const wanted = new Set(chapters);
  const cards: StudyCard[] = [];
  for (const chapter of LISTS) {
    if (!wanted.has(chapter.number)) continue;
    for (const word of chapter.words) cards.push(nounCard(chapter.number, word));
  }
  if (wanted.has(20)) {
    for (const verb of CHAPTER_20) {
      cards.push({
        id: `20:${verb.id}`,
        chapter: 20,
        steps: verb.steps.map((step) => ({
          image: step.image,
          video: step.video,
          poster: step.poster,
          parts: step.parts,
          sub: step.sub,
          en: step.en,
          ref: step.ref,
          audio: step.audio,
          times: step.times,
        })),
      });
    }
  }
  return cards;
}

export function dueCards(cards: StudyCard[], memory: MemoryBank, now: number) {
  return cards.filter((card) => isDue(memory[card.id], now));
}

export function reinsert(queue: StudyCard[]) {
  if (queue.length === 0) return queue;
  const [card, ...rest] = queue;
  const next = rest.slice();
  next.splice(Math.min(2, next.length), 0, card);
  return next;
}
