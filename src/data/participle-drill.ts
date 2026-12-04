import type { PrepPrompt } from "@/data/preposition-drill";

const q = "\u05B8";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";

const alef = "\u05D0";
const bet = "\u05D1";
const he = "\u05D4";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const pe = "\u05E4";
const tsade = "\u05E6";
const qof = "\u05E7";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const vav = "\u05D5";
const finalMem = "\u05DD";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

type Gender = "ms" | "fs" | "mp" | "fp";
type Letters = { a: string; b: string; c: string; aBegad?: boolean };

const PEOPLE: Record<Gender, { he: string; en: string }> = {
  ms: { he: spell([{ c: alef, v: i }, { c: yod }, { c: shin }]), en: "a man" },
  fs: { he: spell([{ c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]), en: "a woman" },
  mp: { he: spell([{ c: alef, v: hp }, { c: nun, v: q }, { c: shin, v: i }, { c: yod }, { c: finalMem }]), en: "men" },
  fp: { he: spell([{ c: nun, v: q }, { c: shin, v: i }, { c: yod }, { c: finalMem }]), en: "women" },
};

function participle(L: Letters, gender: Gender) {
  const head = { c: L.a, v: o, dot: !!L.aBegad };
  if (gender === "ms") return spell([head, { c: L.b, v: ts }, { c: L.c }]);
  if (gender === "fs") return spell([head, { c: L.b, v: e }, { c: L.c, v: e }, { c: tav }]);
  if (gender === "mp") return spell([head, { c: L.b, v: s }, { c: L.c, v: i }, { c: yod }, { c: finalMem }]);
  return spell([head, { c: L.b, v: s }, { c: L.c }, { c: vav, v: o }, { c: tav }]);
}

const STRONG: { id: string; en: string; letters: Letters }[] = [
  { id: "ktb", en: "writing", letters: { a: kaf, b: tav, c: bet, aBegad: true } },
  { id: "smr", en: "keeping", letters: { a: shin, b: mem, c: resh } },
  { id: "qbr", en: "burying", letters: { a: qof, b: bet, c: resh } },
  { id: "shbr", en: "breaking", letters: { a: shin, b: bet, c: resh } },
];

const WEAK: { id: string; en: string; aside: string; forms: Record<Gender, string> }[] = [
  {
    id: "bnh",
    en: "building",
    aside: "III-\u05D4",
    forms: {
      ms: spell([{ c: bet, v: o, dot: true }, { c: nun, v: e }, { c: he }]),
      fs: spell([{ c: bet, v: o, dot: true }, { c: nun, v: q }, { c: he }]),
      mp: spell([{ c: bet, v: o, dot: true }, { c: nun, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: bet, v: o, dot: true }, { c: nun }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "mts",
    en: "finding",
    aside: "III-\u05D0",
    forms: {
      ms: spell([{ c: mem, v: o }, { c: tsade, v: ts }, { c: alef }]),
      fs: spell([{ c: mem, v: o }, { c: tsade, v: ts }, { c: alef }, { c: tav }]),
      mp: spell([{ c: mem, v: o }, { c: tsade, v: s }, { c: alef, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: mem, v: o }, { c: tsade, v: s }, { c: alef }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "npl",
    en: "falling",
    aside: "I-\u05E0",
    forms: {
      ms: spell([{ c: nun, v: o }, { c: pe, v: ts }, { c: lamed }]),
      fs: spell([{ c: nun, v: o }, { c: pe, v: e }, { c: lamed, v: e }, { c: tav }]),
      mp: spell([{ c: nun, v: o }, { c: pe, v: s }, { c: lamed, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: nun, v: o }, { c: pe, v: s }, { c: lamed }, { c: vav, v: o }, { c: tav }]),
    },
  },
];

const GENDERS: Gender[] = ["ms", "fs", "mp", "fp"];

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

function cards(id: string, en: string, forms: Record<Gender, string>, aside?: string): PrepPrompt[] {
  const choices = GENDERS.map((gender) => ({ gender, he: forms[gender] }));
  return choices.map((form) => ({
    id: `ptc-${id}-${form.gender}`,
    en: `${PEOPLE[form.gender].en} ${en}`,
    noun: PEOPLE[form.gender].he,
    complete: true,
    aside,
    options: shuffle(choices.map((item) => ({ he: item.he, right: item.gender === form.gender }))),
  }));
}

export function participleRound(): PrepPrompt[] {
  const strong = STRONG.flatMap((verb) => cards(verb.id, verb.en, {
    ms: participle(verb.letters, "ms"),
    fs: participle(verb.letters, "fs"),
    mp: participle(verb.letters, "mp"),
    fp: participle(verb.letters, "fp"),
  }));
  const weak = WEAK.flatMap((verb) => cards(verb.id, verb.en, verb.forms, verb.aside));
  return shuffle([...strong, ...weak]);
}

export const PARTICIPLE_IDS = [
  ...STRONG.flatMap((verb) => GENDERS.map((gender) => `grammar:ptc-${verb.id}-${gender}`)),
  ...WEAK.flatMap((verb) => GENDERS.map((gender) => `grammar:ptc-${verb.id}-${gender}`)),
];
