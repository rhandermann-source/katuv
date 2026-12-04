import type { PrepPrompt } from "@/data/preposition-drill";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const i = "\u05B4";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";

const alef = "\u05D0";
const he = "\u05D4";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const nun = "\u05E0";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const vav = "\u05D5";
const finalMem = "\u05DD";
const finalNun = "\u05DF";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const PRONOUNS: Record<string, string> = {
  "3ms": "הוּא",
  "3fs": "הִיא",
  "2ms": "אַתָּה",
  "2fs": "אַתְּ",
  "1cs": "אֲנִי",
  "3mp": "הֵם",
  "3fp": "הֵן",
  "2mp": "אַתֶּם",
  "2fp": "אַתֵּן",
  "1cp": "אֲנַחְנוּ",
};

const NEAR: Record<string, string[]> = {
  "3ms": ["3fs", "2ms"],
  "3fs": ["3ms", "2fs"],
  "2ms": ["2fs", "3ms"],
  "2fs": ["2ms", "3fs"],
  "1cs": ["1cp", "2ms"],
  "3mp": ["3fp", "2mp"],
  "3fp": ["3mp", "2fp"],
  "2mp": ["2fp", "3mp"],
  "2fp": ["2mp", "3fp"],
  "1cp": ["1cs", "2mp"],
};

const WHO: Record<string, string> = {
  "3ms": "he",
  "3fs": "she",
  "2ms": "you (ms)",
  "2fs": "you (fs)",
  "1cs": "I",
  "3mp": "they (mp)",
  "3fp": "they (fp)",
  "2mp": "you (mp)",
  "2fp": "you (fp)",
  "1cp": "we",
};

function ate(key: string) {
  const forms: Record<string, string> = {
    "3ms": spell([{ c: alef, v: q }, { c: kaf, v: a }, { c: lamed }]),
    "3fs": spell([{ c: alef, v: q }, { c: kaf, v: s }, { c: lamed, v: q }, { c: he }]),
    "2ms": spell([{ c: alef, v: q }, { c: kaf, v: a }, { c: lamed, v: s }, { c: tav, v: q, dot: true }]),
    "2fs": spell([{ c: alef, v: q }, { c: kaf, v: a }, { c: lamed, v: s }, { c: tav, v: s, dot: true }]),
    "1cs": spell([{ c: alef, v: q }, { c: kaf, v: a }, { c: lamed, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
    "3cp": spell([{ c: alef, v: q }, { c: kaf, v: s }, { c: lamed }, { c: vav, dot: true }]),
    "2mp": spell([{ c: alef, v: hp }, { c: kaf, v: a }, { c: lamed, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
    "2fp": spell([{ c: alef, v: hp }, { c: kaf, v: a }, { c: lamed, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
    "1cp": spell([{ c: alef, v: q }, { c: kaf, v: a }, { c: lamed, v: s }, { c: nun }, { c: vav, dot: true }]),
  };
  return forms[key];
}

function slept(key: string) {
  const forms: Record<string, string> = {
    "3ms": spell([{ c: yod, v: q }, { c: shin, v: a }, { c: finalNun }]),
    "3fs": spell([{ c: yod, v: q }, { c: shin, v: s }, { c: nun, v: q }, { c: he }]),
    "2ms": spell([{ c: yod, v: q }, { c: shin, v: a }, { c: nun, v: s }, { c: tav, v: q, dot: true }]),
    "2fs": spell([{ c: yod, v: q }, { c: shin, v: a }, { c: nun, v: s }, { c: tav, v: s, dot: true }]),
    "1cs": spell([{ c: yod, v: q }, { c: shin, v: a }, { c: nun, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
    "3cp": spell([{ c: yod, v: q }, { c: shin, v: s }, { c: nun }, { c: vav, dot: true }]),
    "2mp": spell([{ c: yod, v: s }, { c: shin, v: a }, { c: nun, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
    "2fp": spell([{ c: yod, v: s }, { c: shin, v: a }, { c: nun, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
    "1cp": spell([{ c: yod, v: q }, { c: shin, v: a }, { c: nun, v: s }, { c: nun }, { c: vav, dot: true }]),
  };
  return forms[key];
}

const KEYS = ["3ms", "3fs", "2ms", "2fs", "1cs", "3mp", "3fp", "2mp", "2fp", "1cp"];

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

const VERBS = [
  { id: "ate", en: "ate", form: ate },
  { id: "slept", en: "slept", form: slept },
];

export function pronounRound(): PrepPrompt[] {
  const prompts = VERBS.flatMap((verb) =>
    KEYS.map((key) => ({
      id: `pron-${verb.id}-${key}`,
      en: `${WHO[key]} ${verb.en}`,
      noun: verb.form(key === "3mp" || key === "3fp" ? "3cp" : key),
      flip: true,
      options: shuffle([
        { he: PRONOUNS[key], right: true },
        ...NEAR[key].map((other) => ({ he: PRONOUNS[other], right: false })),
      ]),
    })),
  );
  return shuffle(prompts);
}

export const PRONOUN_IDS = VERBS.flatMap((verb) => KEYS.map((key) => `grammar:pron-${verb.id}-${key}`));
