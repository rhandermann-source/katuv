import type { GrammarForm } from "@/data/grammar13";
import { spokenHebrew } from "@/lib/speak";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const d = "\u05BC";
const shin = "\u05E9\u05C1";

const alef = "\u05D0";
const kaf = "\u05DB";
const tav = "\u05EA";
const bet = "\u05D1";
const mem = "\u05DE";
const resh = "\u05E8";
const pe = "\u05E4";
const tet = "\u05D8";
const he = "\u05D4";
const yod = "\u05D9";
const vav = "\u05D5";
const nun = "\u05E0";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const people = [
  { key: "3ms", who: "he", subject: "הַמֶּלֶךְ", subjectEn: "The king" },
  { key: "3fs", who: "she", subject: "הָאִשָּׁה", subjectEn: "The woman" },
  { key: "2ms", who: "you (ms)", subject: "אַתָּה", subjectEn: "You" },
  { key: "2fs", who: "you (fs)", subject: "אַתְּ", subjectEn: "You" },
  { key: "1cs", who: "I", subject: "אֲנִי", subjectEn: "I" },
  { key: "3mp", who: "they (mp)", subject: "הָאֲנָשִׁים", subjectEn: "The men" },
  { key: "3fp", who: "they (fp)", subject: "הַנָּשִׁים", subjectEn: "The women" },
  { key: "2mp", who: "you (mp)", subject: "אַתֶּם", subjectEn: "You" },
  { key: "2fp", who: "you (fp)", subject: "אַתֵּן", subjectEn: "You" },
  { key: "1cp", who: "we", subject: "אֲנַחְנוּ", subjectEn: "We" },
] as const;

export type ImperfectCard = {
  id: string;
  en: string;
  he: string;
  form: GrammarForm;
};

function verb(id: string, gloss: string, objectHe: string, objectEn: string, forms: string[]): ImperfectCard[] {
  return forms.map((he, index) => {
    const person = people[index];
    const en = `${person.who} will ${gloss}`;
    const sentenceHe = `${person.subject} ${he} ${objectHe}`;
    return {
      id: `qimp-${id}-${person.key}`,
      en,
      he,
      form: {
        id: `qimp-${id}-${person.key}`,
        who: person.key,
        he,
        gloss: en,
        say: spokenHebrew(he),
        sentence: [{ text: `${person.subject} ` }, { text: he, mark: true }, { text: ` ${objectHe}` }],
        sentenceEn: `${person.subjectEn} will ${gloss} ${objectEn}.`,
        sentenceSay: spokenHebrew(sentenceHe),
      },
    };
  });
}

const wrote = verb("ktb", "write", "אֶת־הַדָּבָר", "the word", [
  spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet, v: i }, { c: yod }]),
  spell([{ c: alef, v: e }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet }]),
  spell([{ c: yod, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: o, dot: true }, { c: bet }]),
]);

const kept = verb("smr", "keep", "אֶת־הַתּוֹרָה", "the law", [
  spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: s }, { c: resh, v: i }, { c: yod }]),
  spell([{ c: alef, v: e }, { c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
  spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: o }, { c: resh, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: s }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: o }, { c: resh, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: o }, { c: resh }]),
]);

const judged = verb("spt", "judge", "אֶת־הָעָם", "the people", [
  spell([{ c: yod, v: i }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: s, dot: true }, { c: tet, v: i }, { c: yod }]),
  spell([{ c: alef, v: e }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet }]),
  spell([{ c: yod, v: i }, { c: shin, v: s }, { c: pe, v: s, dot: true }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: s, dot: true }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet, v: s }, { c: nun, v: q }, { c: he }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: o, dot: true }, { c: tet }]),
]);

const VERBS = [wrote, kept, judged];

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

export type ImperfectStep =
  | { kind: "spell"; id: string; en: string; he: string }
  | { kind: "form"; id: string; form: GrammarForm };

/** The form first, then spell it. Persons rotate across the three verbs. */
export function qalImperfectRound(): ImperfectStep[] {
  const steps: ImperfectStep[] = [];
  shuffle(people.map((_, index) => index)).forEach((slot, index) => {
    const card = VERBS[index % VERBS.length][slot];
    steps.push({ kind: "form", id: card.id, form: card.form });
    steps.push({ kind: "spell", id: card.id, en: card.en, he: card.he });
  });
  return steps;
}

export const QAL_IMPERFECT_IDS = VERBS.flatMap((forms) => forms.map((form) => `grammar:${form.id}`));
