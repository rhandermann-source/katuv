const q = "\u05B8";
const a = "\u05B7";
const ts = "\u05B5";
const i = "\u05B4";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";
const maq = "\u05BE";

const alef = "\u05D0";
const bet = "\u05D1";
const he = "\u05D4";
const het = "\u05D7";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const samekh = "\u05E1";
const ayin = "\u05E2";
const pe = "\u05E4";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const vav = "\u05D5";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const theMan = spell([{ c: he, v: q }, { c: alef, v: i }, { c: yod }, { c: shin }]);
const theWoman = spell([{ c: he, v: q }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]);
const theCow = spell([{ c: he, v: a }, { c: pe, v: q, dot: true }, { c: resh, v: q }, { c: he }]);
const theHorse = spell([{ c: he, v: a }, { c: samekh, dot: true }, { c: vav, dot: true }, { c: samekh }]);

const on = spell([{ c: ayin, v: a }, { c: lamed }]);
const under = spell([{ c: tav, v: a, dot: true }, { c: het, v: a }, { c: tav }]);
const before = spell([{ c: lamed, v: i }, { c: pe, v: s }, { c: nun, v: ts }, { c: yod }]);
const after = spell([{ c: alef, v: a }, { c: het, v: hp }, { c: resh, v: ts }, { c: yod }]);
const from = spell([{ c: mem, v: i }, { c: nun }]);

type Form = { prep: string; definite: boolean; he: string };

const FORMS: Record<string, Form[]> = {
  horse: [
    { prep: "in", definite: false, he: spell([{ c: bet, v: s }, { c: samekh }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "in", definite: true, he: spell([{ c: bet, v: a, dot: true }, { c: samekh, dot: true }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "like", definite: false, he: spell([{ c: kaf, v: s }, { c: samekh }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "like", definite: true, he: spell([{ c: kaf, v: a, dot: true }, { c: samekh, dot: true }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "to", definite: false, he: spell([{ c: lamed, v: s }, { c: samekh }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "to", definite: true, he: spell([{ c: lamed, v: a, dot: true }, { c: samekh, dot: true }, { c: vav, dot: true }, { c: samekh }]) },
    { prep: "from", definite: true, he: `${from}${maq}${theHorse}` },
    { prep: "on", definite: true, he: `${on}${maq}${theHorse}` },
    { prep: "under", definite: true, he: `${under} ${theHorse}` },
    { prep: "after", definite: true, he: `${after} ${theHorse}` },
  ],
  cow: [
    { prep: "in", definite: false, he: spell([{ c: bet, v: s }, { c: pe, v: q }, { c: resh, v: q }, { c: he }]) },
    { prep: "in", definite: true, he: spell([{ c: bet, v: a, dot: true }, { c: pe, v: q, dot: true }, { c: resh, v: q }, { c: he }]) },
    { prep: "like", definite: false, he: spell([{ c: kaf, v: s }, { c: pe, v: q }, { c: resh, v: q }, { c: he }]) },
    { prep: "like", definite: true, he: spell([{ c: kaf, v: a, dot: true }, { c: pe, v: q, dot: true }, { c: resh, v: q }, { c: he }]) },
    { prep: "to", definite: false, he: spell([{ c: lamed, v: s }, { c: pe, v: q }, { c: resh, v: q }, { c: he }]) },
    { prep: "to", definite: true, he: spell([{ c: lamed, v: a, dot: true }, { c: pe, v: q, dot: true }, { c: resh, v: q }, { c: he }]) },
    { prep: "from", definite: true, he: `${from}${maq}${theCow}` },
    { prep: "under", definite: true, he: `${under} ${theCow}` },
    { prep: "before", definite: true, he: `${before} ${theCow}` },
    { prep: "after", definite: true, he: `${after} ${theCow}` },
  ],
  man: [
    { prep: "in", definite: false, he: spell([{ c: bet, v: s }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "in", definite: true, he: spell([{ c: bet, v: q }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "like", definite: false, he: spell([{ c: kaf, v: s }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "like", definite: true, he: spell([{ c: kaf, v: q }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "to", definite: false, he: spell([{ c: lamed, v: s }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "to", definite: true, he: spell([{ c: lamed, v: q }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "from", definite: false, he: spell([{ c: mem, v: ts }, { c: alef, v: i }, { c: yod }, { c: shin }]) },
    { prep: "on", definite: true, he: `${on}${maq}${theMan}` },
    { prep: "before", definite: true, he: `${before} ${theMan}` },
    { prep: "after", definite: true, he: `${after} ${theMan}` },
  ],
  woman: [
    { prep: "in", definite: false, he: spell([{ c: bet, v: s }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "in", definite: true, he: spell([{ c: bet, v: q }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "like", definite: false, he: spell([{ c: kaf, v: s }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "like", definite: true, he: spell([{ c: kaf, v: q }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "to", definite: false, he: spell([{ c: lamed, v: s }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "to", definite: true, he: spell([{ c: lamed, v: q }, { c: alef, v: i }, { c: shin, v: q, dot: true }, { c: he }]) },
    { prep: "on", definite: true, he: `${on}${maq}${theWoman}` },
    { prep: "under", definite: true, he: `${under} ${theWoman}` },
    { prep: "before", definite: true, he: `${before} ${theWoman}` },
  ],
};

type Prompt = { id: string; prep: string; noun: string; definite: boolean; en: string };

const PROMPTS: Prompt[] = [
  { id: "prep-in-horse", prep: "in", noun: "horse", definite: false, en: "in a horse" },
  { id: "prep-in-cow", prep: "in", noun: "cow", definite: true, en: "in the cow" },
  { id: "prep-in-man", prep: "in", noun: "man", definite: true, en: "in the man" },
  { id: "prep-like-horse", prep: "like", noun: "horse", definite: true, en: "like the horse" },
  { id: "prep-like-woman", prep: "like", noun: "woman", definite: false, en: "like a woman" },
  { id: "prep-like-cow", prep: "like", noun: "cow", definite: false, en: "like a cow" },
  { id: "prep-to-woman", prep: "to", noun: "woman", definite: false, en: "to a woman" },
  { id: "prep-to-man", prep: "to", noun: "man", definite: true, en: "to the man" },
  { id: "prep-to-horse", prep: "to", noun: "horse", definite: false, en: "to a horse" },
  { id: "prep-from-cow", prep: "from", noun: "cow", definite: true, en: "from the cow" },
  { id: "prep-from-man", prep: "from", noun: "man", definite: false, en: "from a man" },
  { id: "prep-from-horse", prep: "from", noun: "horse", definite: true, en: "from the horse" },
  { id: "prep-on-man", prep: "on", noun: "man", definite: true, en: "on the man" },
  { id: "prep-on-woman", prep: "on", noun: "woman", definite: true, en: "on the woman" },
  { id: "prep-on-horse", prep: "on", noun: "horse", definite: true, en: "on the horse" },
  { id: "prep-under-horse", prep: "under", noun: "horse", definite: true, en: "under the horse" },
  { id: "prep-under-cow", prep: "under", noun: "cow", definite: true, en: "under the cow" },
  { id: "prep-under-woman", prep: "under", noun: "woman", definite: true, en: "under the woman" },
  { id: "prep-before-man", prep: "before", noun: "man", definite: true, en: "before the man" },
  { id: "prep-before-woman", prep: "before", noun: "woman", definite: true, en: "before the woman" },
  { id: "prep-before-cow", prep: "before", noun: "cow", definite: true, en: "before the cow" },
  { id: "prep-after-cow", prep: "after", noun: "cow", definite: true, en: "after the cow" },
  { id: "prep-after-man", prep: "after", noun: "man", definite: true, en: "after the man" },
  { id: "prep-after-horse", prep: "after", noun: "horse", definite: true, en: "after the horse" },
];

function formOf(noun: string, prep: string, definite: boolean) {
  return FORMS[noun].find((item) => item.prep === prep && item.definite === definite);
}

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

export type PrepChoice = { he: string; right: boolean };

export type PrepExample = {
  parts: { text: string; mark?: boolean }[];
  say: string;
  en: string;
  ref: string;
  who: string;
};

export type PrepPrompt = {
  id: string;
  en: string;
  image?: string;
  label?: string;
  rule?: string;
  mark?: string;
  noun?: string;
  complete?: boolean;
  aside?: string;
  flip?: boolean;
  equation?: { left: string; op: "+" | "-"; right: string };
  example?: PrepExample;
  options: PrepChoice[];
};

const INSEPARABLE = new Set(["in", "like", "to"]);

export function prepositionRound(): PrepPrompt[] {
  return shuffle(PROMPTS).map((item) => {
    const answer = formOf(item.noun, item.prep, item.definite);
    const pool = FORMS[item.noun].filter((option) => option.he !== answer?.he);
    const pair = INSEPARABLE.has(item.prep) ? pool.find((option) => option.prep === item.prep) : undefined;
    const rest = shuffle(pool.filter((option) => option !== pair));
    const picked = [pair, rest[0], rest[1]].filter((option): option is Form => !!option).slice(0, 2);
    return {
      id: item.id,
      en: item.en,
      options: shuffle([
        { he: answer?.he ?? "", right: true },
        ...picked.map((option) => ({ he: option.he, right: false })),
      ]),
    };
  });
}

export const PREPOSITION_IDS = PROMPTS.map((item) => `grammar:${item.id}`);
