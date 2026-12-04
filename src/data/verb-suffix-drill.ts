import type { PrepPrompt } from "@/data/preposition-drill";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const d = "\u05BC";

const zayin = "\u05D6";
const yod = "\u05D9";
const kaf = "\u05DB";
const finalKaf = "\u05DA";
const mem = "\u05DE";
const finalMem = "\u05DD";
const nun = "\u05E0";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const bet = "\u05D1";
const he = "\u05D4";
const vav = "\u05D5";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

type Ending = { key: string; en: string; he: string };

const VERBS: { id: string; en: string; perfect: Ending[]; imperfect: Ending[] }[] = [
  {
    id: "shmr",
    en: "kept",
    perfect: [
      { key: "me", en: "he kept me", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: a }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he kept you", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: s }, { c: finalKaf, v: q }]) },
      { key: "youf", en: "he kept you (f.)", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: ts }, { c: finalKaf, v: s }]) },
      { key: "him", en: "he kept him", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh }, { c: vav, v: o }]) },
      { key: "her", en: "he kept her", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: q }, { c: he, dot: true }]) },
      { key: "us", en: "he kept us", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: q }, { c: nun }, { c: vav, dot: true }]) },
      { key: "youp", en: "he kept you all", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: s }, { c: kaf, v: e }, { c: finalMem }]) },
      { key: "them", en: "he kept them", he: spell([{ c: shin, v: s }, { c: mem, v: q }, { c: resh, v: q }, { c: finalMem }]) },
    ],
    imperfect: [
      { key: "me", en: "he will keep me", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: ts }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he will keep you", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: q }, { c: resh, v: s }, { c: finalKaf, v: q }]) },
      { key: "him", en: "he will keep him", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: ts }, { c: he }, { c: vav, dot: true }]) },
      { key: "her", en: "he will keep her", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: e }, { c: he, v: q }]) },
      { key: "us", en: "he will keep us", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: ts }, { c: nun }, { c: vav, dot: true }]) },
      { key: "them", en: "he will keep them", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: ts }, { c: finalMem }]) },
    ],
  },
  {
    id: "zkr",
    en: "remembered",
    perfect: [
      { key: "me", en: "he remembered me", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: a }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he remembered you", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: s }, { c: finalKaf, v: q }]) },
      { key: "youf", en: "he remembered you (f.)", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: ts }, { c: finalKaf, v: s }]) },
      { key: "him", en: "he remembered him", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh }, { c: vav, v: o }]) },
      { key: "her", en: "he remembered her", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: q }, { c: he, dot: true }]) },
      { key: "us", en: "he remembered us", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: q }, { c: nun }, { c: vav, dot: true }]) },
      { key: "them", en: "he remembered them", he: spell([{ c: zayin, v: s }, { c: kaf, v: q }, { c: resh, v: q }, { c: finalMem }]) },
    ],
    imperfect: [
      { key: "me", en: "he will remember me", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: s, dot: true }, { c: resh, v: ts }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he will remember you", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: q, dot: true }, { c: resh, v: s }, { c: finalKaf, v: q }]) },
      { key: "him", en: "he will remember him", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: s, dot: true }, { c: resh, v: ts }, { c: he }, { c: vav, dot: true }]) },
      { key: "her", en: "he will remember her", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: s, dot: true }, { c: resh, v: e }, { c: he, v: q }]) },
      { key: "us", en: "he will remember us", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: s, dot: true }, { c: resh, v: ts }, { c: nun }, { c: vav, dot: true }]) },
      { key: "them", en: "he will remember them", he: spell([{ c: yod, v: i }, { c: zayin, v: s }, { c: kaf, v: s, dot: true }, { c: resh, v: ts }, { c: finalMem }]) },
    ],
  },
  {
    id: "ktb",
    en: "wrote",
    perfect: [
      { key: "me", en: "he wrote me", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: a }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he wrote you", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: s }, { c: finalKaf, v: q }]) },
      { key: "youf", en: "he wrote you (f.)", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: ts }, { c: finalKaf, v: s }]) },
      { key: "him", en: "he wrote him", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet }, { c: vav, v: o }]) },
      { key: "her", en: "he wrote her", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: q }, { c: he, dot: true }]) },
      { key: "us", en: "he wrote us", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: q }, { c: nun }, { c: vav, dot: true }]) },
      { key: "them", en: "he wrote them", he: spell([{ c: kaf, v: s }, { c: tav, v: q }, { c: bet, v: q }, { c: finalMem }]) },
    ],
    imperfect: [
      { key: "me", en: "he will write me", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: ts }, { c: nun, v: i }, { c: yod }]) },
      { key: "you", en: "he will write you", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: q, dot: true }, { c: bet, v: s }, { c: finalKaf, v: q }]) },
      { key: "him", en: "he will write him", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: ts }, { c: he }, { c: vav, dot: true }]) },
      { key: "her", en: "he will write her", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: e }, { c: he, v: q }]) },
      { key: "us", en: "he will write us", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: ts }, { c: nun }, { c: vav, dot: true }]) },
      { key: "them", en: "he will write them", he: spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: ts }, { c: finalMem }]) },
    ],
  },
];

function shuffle<T>(items: T[]) {
  const next = items.slice();
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

function prompts(verbId: string, tense: string, forms: Ending[]): PrepPrompt[] {
  return forms.map((form) => {
    const decoys = shuffle(forms.filter((item) => item.key !== form.key)).slice(0, 2);
    return {
      id: `vs-${verbId}-${tense}-${form.key}`,
      en: form.en,
      options: shuffle([form, ...decoys]).map((item) => ({ he: item.he, right: item.key === form.key })),
    };
  });
}

const CARDS = VERBS.flatMap((verb) => [
  ...prompts(verb.id, "pf", verb.perfect),
  ...prompts(verb.id, "impf", verb.imperfect),
]);

export function verbSuffixRound(): PrepPrompt[] {
  return shuffle(CARDS);
}

export const VERB_SUFFIX_IDS = CARDS.map((card) => `grammar:${card.id}`);
