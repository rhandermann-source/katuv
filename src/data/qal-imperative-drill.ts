import type { PrepPrompt } from "@/data/preposition-drill";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";

const bet = "\u05D1";
const dalet = "\u05D3";
const he = "\u05D4";
const vav = "\u05D5";
const zayin = "\u05D6";
const yod = "\u05D9";
const kaf = "\u05DB";
const mem = "\u05DE";
const nun = "\u05E0";
const ayin = "\u05E2";
const resh = "\u05E8";
const sin = "\u05E9\u05C2";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const PEOPLE = ["ms", "fs", "mp", "fp"] as const;

type Verb = { id: string; en: string; forms: string[] };

const VERBS: Verb[] = [
  {
    id: "shmr",
    en: "Keep!",
    forms: [
      spell([{ c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
      spell([{ c: shin, v: i }, { c: mem, v: s }, { c: resh, v: i }, { c: yod }]),
      spell([{ c: shin, v: i }, { c: mem, v: s }, { c: resh }, { c: vav, dot: true }]),
      spell([{ c: shin, v: s }, { c: mem, v: o }, { c: resh, v: s }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "ktb",
    en: "Write!",
    forms: [
      spell([{ c: kaf, v: s, dot: true }, { c: tav, v: o }, { c: bet }]),
      spell([{ c: kaf, v: i, dot: true }, { c: tav, v: s }, { c: bet, v: i, dot: true }, { c: yod }]),
      spell([{ c: kaf, v: i, dot: true }, { c: tav, v: s }, { c: bet, dot: true }, { c: vav, dot: true }]),
      spell([{ c: kaf, v: s, dot: true }, { c: tav, v: o }, { c: bet, v: s }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "zkr",
    en: "Remember!",
    forms: [
      spell([{ c: zayin, v: s }, { c: kaf, v: o }, { c: resh }]),
      spell([{ c: zayin, v: i }, { c: kaf, v: s, dot: true }, { c: resh, v: i }, { c: yod }]),
      spell([{ c: zayin, v: i }, { c: kaf, v: s, dot: true }, { c: resh }, { c: vav, dot: true }]),
      spell([{ c: zayin, v: s }, { c: kaf, v: o }, { c: resh, v: s }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "ntn",
    en: "Give!",
    forms: [
      spell([{ c: tav, v: ts, dot: true }, { c: nun }]),
      spell([{ c: tav, v: s, dot: true }, { c: nun, v: i }, { c: yod }]),
      spell([{ c: tav, v: s, dot: true }, { c: nun }, { c: vav, dot: true }]),
      spell([{ c: tav, v: ts, dot: true }, { c: nun, v: q, dot: true }, { c: he }]),
    ],
  },
  {
    id: "ysb",
    en: "Sit!",
    forms: [
      spell([{ c: shin, v: ts }, { c: bet }]),
      spell([{ c: shin, v: s }, { c: bet, v: i }, { c: yod }]),
      spell([{ c: shin, v: s }, { c: bet }, { c: vav, dot: true }]),
      spell([{ c: shin, v: ts }, { c: bet, v: s }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "ash",
    en: "Do!",
    forms: [
      spell([{ c: ayin, v: hp }, { c: sin, v: ts }, { c: he }]),
      spell([{ c: ayin, v: hp }, { c: sin, v: i }, { c: yod }]),
      spell([{ c: ayin, v: hp }, { c: sin }, { c: vav, dot: true }]),
      spell([{ c: ayin, v: hp }, { c: sin, v: e }, { c: yod, v: q }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "shm",
    en: "Hear!",
    forms: [
      spell([{ c: shin, v: s }, { c: mem, v: a }, { c: ayin }]),
      spell([{ c: shin, v: i }, { c: mem, v: s }, { c: ayin, v: i }, { c: yod }]),
      spell([{ c: shin, v: i }, { c: mem, v: s }, { c: ayin }, { c: vav, dot: true }]),
      spell([{ c: shin, v: s }, { c: mem, v: a }, { c: ayin, v: s }, { c: nun, v: q }, { c: he }]),
    ],
  },
  {
    id: "abd",
    en: "Serve!",
    forms: [
      spell([{ c: ayin, v: hp }, { c: bet, v: o }, { c: dalet }]),
      spell([{ c: ayin, v: i }, { c: bet, v: s }, { c: dalet, v: i, dot: true }, { c: yod }]),
      spell([{ c: ayin, v: i }, { c: bet, v: s }, { c: dalet, dot: true }, { c: vav, dot: true }]),
      spell([{ c: ayin, v: hp }, { c: bet, v: o }, { c: dalet, v: s }, { c: nun, v: q }, { c: he }]),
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

const CARDS: PrepPrompt[] = VERBS.flatMap((verb) =>
  PEOPLE.map((person, index) => ({
    id: `qimv-${verb.id}-${person}`,
    en: verb.en,
    image: `/vocab/imperative/imperative_${person}.jpg`,
    options: shuffle(verb.forms.map((he, form) => ({ he, right: form === index }))),
  })),
);

export function qalImperativeRound(): PrepPrompt[] {
  return shuffle(CARDS);
}

export const QAL_IMPERATIVE_IDS = CARDS.map((card) => `grammar:${card.id}`);
