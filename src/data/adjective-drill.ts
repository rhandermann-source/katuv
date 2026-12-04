const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";

const alef = "\u05D0";
const bet = "\u05D1";
const gimel = "\u05D2";
const dalet = "\u05D3";
const he = "\u05D4";
const vav = "\u05D5";
const zayin = "\u05D6";
const het = "\u05D7";
const tet = "\u05D8";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const samekh = "\u05E1";
const ayin = "\u05E2";
const pe = "\u05E4";
const qof = "\u05E7";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const finalMem = "\u05DD";
const finalNun = "\u05DF";
const finalPe = "\u05E3";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

type Gender = "m" | "f";
type Number = "s" | "p";
type Slot = "ms" | "fs" | "mp" | "fp";

const slotOf = (gender: Gender, number: Number): Slot => `${gender}${number}` as Slot;

const NOUNS: Record<string, { he: string; en: string; gender: Gender; number: Number; article: boolean }> = {
  father: { he: spell([{ c: alef, v: q }, { c: bet }]), en: "father", gender: "m", number: "s", article: true },
  fathers: { he: spell([{ c: alef, v: q }, { c: bet }, { c: vav, v: o }, { c: tav }]), en: "fathers", gender: "m", number: "p", article: false },
  mother: { he: spell([{ c: alef, v: ts }, { c: mem }]), en: "mother", gender: "f", number: "s", article: true },
  mothers: { he: spell([{ c: alef, v: i }, { c: mem, dot: true }, { c: vav, v: o }, { c: tav }]), en: "mothers", gender: "f", number: "p", article: false },
  brother: { he: spell([{ c: alef, v: q }, { c: het }]), en: "brother", gender: "m", number: "s", article: true },
  brothers: { he: spell([{ c: alef, v: a }, { c: het, v: i }, { c: yod }, { c: finalMem }]), en: "brothers", gender: "m", number: "p", article: false },
  sister: { he: spell([{ c: alef, v: q }, { c: het }, { c: vav, v: o }, { c: tav }]), en: "sister", gender: "f", number: "s", article: true },
  sisters: { he: spell([{ c: alef, v: a }, { c: het, v: s }, { c: yod }, { c: vav, v: o }, { c: tav }]), en: "sisters", gender: "f", number: "p", article: false },
  gold: { he: spell([{ c: zayin, v: q }, { c: he, v: q }, { c: bet }]), en: "gold", gender: "m", number: "s", article: false },
  silver: { he: spell([{ c: kaf, v: e, dot: true }, { c: samekh, v: e }, { c: finalPe }]), en: "silver", gender: "m", number: "s", article: false },
};

type Adj = { id: string; en: string; an?: boolean; forms: Record<Slot, string> };

const ADJECTIVES: Adj[] = [
  {
    id: "good",
    en: "good",
    forms: {
      ms: spell([{ c: tet }, { c: vav, v: o }, { c: bet }]),
      fs: spell([{ c: tet }, { c: vav, v: o }, { c: bet, v: q }, { c: he }]),
      mp: spell([{ c: tet }, { c: vav, v: o }, { c: bet, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: tet }, { c: vav, v: o }, { c: bet }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "big",
    en: "big",
    forms: {
      ms: spell([{ c: gimel, v: q, dot: true }, { c: dalet }, { c: vav, v: o }, { c: lamed }]),
      fs: spell([{ c: gimel, v: s }, { c: dalet }, { c: vav, v: o }, { c: lamed, v: q }, { c: he }]),
      mp: spell([{ c: gimel, v: s }, { c: dalet }, { c: vav, v: o }, { c: lamed, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: gimel, v: s }, { c: dalet }, { c: vav, v: o }, { c: lamed }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "small",
    en: "small",
    forms: {
      ms: spell([{ c: qof, v: q }, { c: tet, v: o }, { c: finalNun }]),
      fs: spell([{ c: qof, v: s }, { c: tet, v: a }, { c: nun, v: q, dot: true }, { c: he }]),
      mp: spell([{ c: qof, v: s }, { c: tet, v: a }, { c: nun, v: i, dot: true }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: qof, v: s }, { c: tet, v: a }, { c: nun, dot: true }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "bad",
    en: "bad",
    forms: {
      ms: spell([{ c: resh, v: a }, { c: ayin }]),
      fs: spell([{ c: resh, v: q }, { c: ayin, v: q }, { c: he }]),
      mp: spell([{ c: resh, v: q }, { c: ayin, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: resh, v: q }, { c: ayin }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "old",
    en: "old",
    an: true,
    forms: {
      ms: spell([{ c: zayin, v: q }, { c: qof, v: ts }, { c: finalNun }]),
      fs: spell([{ c: zayin, v: s }, { c: qof, v: ts }, { c: nun, v: q }, { c: he }]),
      mp: spell([{ c: zayin, v: s }, { c: qof, v: ts }, { c: nun, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: zayin, v: s }, { c: qof, v: ts }, { c: nun }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "wise",
    en: "wise",
    forms: {
      ms: spell([{ c: het, v: q }, { c: kaf, v: q }, { c: finalMem }]),
      fs: spell([{ c: het, v: hp }, { c: kaf, v: q }, { c: mem, v: q }, { c: he }]),
      mp: spell([{ c: het, v: hp }, { c: kaf, v: q }, { c: mem, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: het, v: hp }, { c: kaf, v: q }, { c: mem }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "holy",
    en: "holy",
    forms: {
      ms: spell([{ c: qof, v: q }, { c: dalet }, { c: vav, v: o }, { c: shin }]),
      fs: spell([{ c: qof, v: s }, { c: dalet }, { c: vav, v: o }, { c: shin, v: q }, { c: he }]),
      mp: spell([{ c: qof, v: s }, { c: dalet }, { c: vav, v: o }, { c: shin, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: qof, v: s }, { c: dalet }, { c: vav, v: o }, { c: shin }, { c: vav, v: o }, { c: tav }]),
    },
  },
  {
    id: "new",
    en: "new",
    forms: {
      ms: spell([{ c: het, v: q }, { c: dalet, v: q }, { c: shin }]),
      fs: spell([{ c: het, v: hp }, { c: dalet, v: q }, { c: shin, v: q }, { c: he }]),
      mp: spell([{ c: het, v: hp }, { c: dalet, v: q }, { c: shin, v: i }, { c: yod }, { c: finalMem }]),
      fp: spell([{ c: het, v: hp }, { c: dalet, v: q }, { c: shin }, { c: vav, v: o }, { c: tav }]),
    },
  },
];

const SETS = [
  ["father", "mother", "fathers", "mothers", "gold"],
  ["brother", "sister", "brothers", "sisters", "silver"],
  ["father", "sister", "brothers", "mothers", "gold"],
  ["brother", "mother", "fathers", "sisters", "silver"],
  ["father", "mother", "brothers", "sisters", "gold"],
  ["brother", "sister", "fathers", "mothers", "father"],
  ["father", "sister", "fathers", "sisters", "gold"],
  ["brother", "mother", "brothers", "mothers", "silver"],
];

const NEAR: Record<Slot, Slot[]> = {
  ms: ["fs", "mp"],
  fs: ["ms", "fp"],
  mp: ["fp", "ms"],
  fp: ["mp", "fs"],
};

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

export type AdjPrompt = {
  id: string;
  en: string;
  noun: string;
  options: { he: string; right: boolean }[];
};

function phrase(adj: Adj, noun: (typeof NOUNS)[string]) {
  if (!noun.article) return `${adj.en} ${noun.en}`;
  return `${adj.an ? "an" : "a"} ${adj.en} ${noun.en}`;
}

export function adjectiveRound(): AdjPrompt[] {
  const prompts = ADJECTIVES.flatMap((adj, index) =>
    SETS[index].map((name) => {
      const noun = NOUNS[name];
      const slot = slotOf(noun.gender, noun.number);
      return {
        id: `adj-${adj.id}-${name}`,
        en: phrase(adj, noun),
        noun: noun.he,
        options: shuffle([
          { he: adj.forms[slot], right: true },
          ...NEAR[slot].map((other) => ({ he: adj.forms[other], right: false })),
        ]),
      };
    }),
  );
  return shuffle(prompts);
}

export const ADJECTIVE_IDS = ADJECTIVES.flatMap((adj, index) => SETS[index].map((name) => `grammar:adj-${adj.id}-${name}`));
