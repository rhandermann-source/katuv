import type { GrammarForm } from "@/data/grammar13";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const i = "\u05B4";
const s = "\u05B0";
const hp = "\u05B2";
const d = "\u05BC";

const alef = "\u05D0";
const bet = "\u05D1";
const gimel = "\u05D2";
const dalet = "\u05D3";
const he = "\u05D4";
const het = "\u05D7";
const tet = "\u05D8";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const ayin = "\u05E2";
const pe = "\u05E4";
const tsade = "\u05E6";
const qof = "\u05E7";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";
const yod = "\u05D9";
const vav = "\u05D5";
const finalMem = "\u05DD";
const finalNun = "\u05DF";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const people = [
  { key: "3ms", who: "he", subject: "הָאִישׁ", subjectEn: "The man" },
  { key: "3fs", who: "she", subject: "הָאִשָּׁה", subjectEn: "The woman" },
  { key: "2ms", who: "you (ms)", subject: "אַתָּה", subjectEn: "You" },
  { key: "2fs", who: "you (fs)", subject: "אַתְּ", subjectEn: "You" },
  { key: "1cs", who: "I", subject: "אֲנִי", subjectEn: "I" },
  { key: "3cp", who: "they", subject: "הָאֲנָשִׁים", subjectEn: "The men" },
  { key: "2mp", who: "you (mp)", subject: "אַתֶּם", subjectEn: "You" },
  { key: "2fp", who: "you (fp)", subject: "אַתֵּן", subjectEn: "You" },
  { key: "1cp", who: "we", subject: "אֲנַחְנוּ", subjectEn: "We" },
] as const;

export type WeakClassId = "iii-he" | "iii-alef" | "ii-guttural" | "i-guttural" | "iii-guttural" | "i-nun";

export const WEAK_CLASSES: { id: WeakClassId; name: string }[] = [
  { id: "iii-he", name: "III-ה" },
  { id: "iii-alef", name: "III-א" },
  { id: "ii-guttural", name: "II-guttural" },
  { id: "i-guttural", name: "I-guttural" },
  { id: "iii-guttural", name: "III-guttural" },
  { id: "i-nun", name: "I-נ" },
];

export type WeakStep =
  | { kind: "form"; id: string; he: string; en: string; sentence: string; sentenceEn: string }
  | { kind: "contrast"; id: string; strongHe: string; strongEn: string; he: string; en: string }
  | { kind: "spell"; id: string; he: string; en: string }
  | { kind: "same"; id: string; strongHe: string; strongEn: string; he: string; en: string; note: string };

type Card = { id: string; he: string; en: string; form: GrammarForm };

function line(id: string, gloss: string, objectHe: string, objectEn: string, forms: { key: string; he: string }[]): Card[] {
  return forms.map((form) => {
    const person = people.find((item) => item.key === form.key) ?? people[0];
    const en = `${person.who} ${gloss}`;
    return {
      id: `${id}-${form.key}`,
      he: form.he,
      en,
      form: {
        id: `${id}-${form.key}`,
        who: form.key,
        he: form.he,
        gloss: en,
        say: form.he,
        sentence: [{ text: `${person.subject} ` }, { text: form.he, mark: true }, { text: ` ${objectHe}` }],
        sentenceEn: `${person.subjectEn} ${gloss} ${objectEn}.`,
        sentenceSay: `${person.subject} ${form.he} ${objectHe}`,
      },
    };
  });
}

function sentenceOf(card: Card) {
  const text = card.form.sentence.map((part) => part.text).join("");
  return { sentence: text, sentenceEn: card.form.sentenceEn };
}

const built = line("iii-he-bnh", "built", "בַּיִת", "a house", [
  { key: "3ms", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: q }, { c: he }]) },
  { key: "3fs", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: s }, { c: tav }, { c: he, v: q }]) },
  { key: "2ms", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: i }, { c: yod }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: i }, { c: yod }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: i }, { c: yod }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: bet, v: q, dot: true }, { c: nun }, { c: vav, dot: true }]) },
  { key: "2mp", he: spell([{ c: bet, v: s, dot: true }, { c: nun, v: i }, { c: yod }, { c: tav, v: e }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: bet, v: s, dot: true }, { c: nun, v: i }, { c: yod }, { c: tav, v: e }, { c: finalNun }]) },
  { key: "1cp", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: i }, { c: yod }, { c: nun }, { c: vav, dot: true }]) },
]);

const bought = line("iii-he-qnh", "bought", "בַּיִת", "a house", [
  { key: "3ms", he: spell([{ c: qof, v: q }, { c: nun, v: q }, { c: he }]) },
  { key: "3fs", he: spell([{ c: qof, v: q }, { c: nun, v: s }, { c: tav }, { c: he, v: q }]) },
  { key: "2ms", he: spell([{ c: qof, v: q }, { c: nun, v: i }, { c: yod }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: qof, v: q }, { c: nun, v: i }, { c: yod }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: qof, v: q }, { c: nun, v: i }, { c: yod }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: qof, v: q }, { c: nun }, { c: vav, dot: true }]) },
  { key: "2mp", he: spell([{ c: qof, v: s }, { c: nun, v: i }, { c: yod }, { c: tav, v: e }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: qof, v: s }, { c: nun, v: i }, { c: yod }, { c: tav, v: e }, { c: finalNun }]) },
  { key: "1cp", he: spell([{ c: qof, v: q }, { c: nun, v: i }, { c: yod }, { c: nun }, { c: vav, dot: true }]) },
]);

const uncovered = line("iii-he-glh", "uncovered", "אֶת־הַדָּבָר", "the matter", [
  { key: "3ms", he: spell([{ c: gimel, v: q }, { c: lamed, v: q }, { c: he }]) },
  { key: "3fs", he: spell([{ c: gimel, v: q }, { c: lamed, v: s }, { c: tav }, { c: he, v: q }]) },
  { key: "2ms", he: spell([{ c: gimel, v: q }, { c: lamed, v: i }, { c: yod }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: gimel, v: q }, { c: lamed, v: i }, { c: yod }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: gimel, v: q }, { c: lamed, v: i }, { c: yod }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: gimel, v: q }, { c: lamed }, { c: vav, dot: true }]) },
  { key: "2mp", he: spell([{ c: gimel, v: s }, { c: lamed, v: i }, { c: yod }, { c: tav, v: e }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: gimel, v: s }, { c: lamed, v: i }, { c: yod }, { c: tav, v: e }, { c: finalNun }]) },
  { key: "1cp", he: spell([{ c: gimel, v: q }, { c: lamed, v: i }, { c: yod }, { c: nun }, { c: vav, dot: true }]) },
]);

const found = line("iii-alef-mts", "found", "אֶת־הַדָּבָר", "the matter", [
  { key: "3ms", he: spell([{ c: mem, v: q }, { c: tsade, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: mem, v: q }, { c: tsade, v: q }, { c: alef }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: mem, v: q }, { c: tsade, v: q }, { c: alef }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: mem, v: q }, { c: tsade, v: q }, { c: alef }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: mem, v: q }, { c: tsade, v: s }, { c: alef }, { c: vav, dot: true }]) },
]);

const called = line("iii-alef-qra", "called", "אֶל־הָאִישׁ", "to the man", [
  { key: "3ms", he: spell([{ c: qof, v: q }, { c: resh, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: qof, v: q }, { c: resh, v: q }, { c: alef }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: qof, v: q }, { c: resh, v: q }, { c: alef }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: qof, v: q }, { c: resh, v: q }, { c: alef }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: qof, v: q }, { c: resh, v: s }, { c: alef }, { c: vav, dot: true }]) },
]);

const created = line("iii-alef-bra", "created", "אֶת־הַכֹּל", "everything", [
  { key: "3ms", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: q }, { c: alef }, { c: tav, v: q }]) },
  { key: "2fs", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: q }, { c: alef }, { c: tav, v: s }]) },
  { key: "1cs", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: q }, { c: alef }, { c: tav, v: i }, { c: yod }]) },
  { key: "3cp", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: s }, { c: alef }, { c: vav, dot: true }]) },
]);

const wroteShe = spell([{ c: kaf, v: q, dot: true }, { c: tav, v: s }, { c: bet }, { c: he, v: q }]);
const wroteHe = spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet }]);

const chose = line("ii-guttural-bhr", "chose", "אֶת־הַדָּבָר", "the matter", [
  { key: "3fs", he: spell([{ c: bet, v: q, dot: true }, { c: het, v: hp }, { c: resh }, { c: he, v: q }]) },
  { key: "3cp", he: spell([{ c: bet, v: q, dot: true }, { c: het, v: hp }, { c: resh }, { c: vav, dot: true }]) },
]);
const asked = line("ii-guttural-shl", "asked", "אֶת־הָאִישׁ", "the man", [
  { key: "3fs", he: spell([{ c: shin, v: q }, { c: alef, v: hp }, { c: lamed }, { c: he, v: q }]) },
  { key: "3cp", he: spell([{ c: shin, v: q }, { c: alef, v: hp }, { c: lamed }, { c: vav, dot: true }]) },
]);
const washed = line("ii-guttural-rhts", "washed", "אֶת־הַבַּיִת", "the house", [
  { key: "3fs", he: spell([{ c: resh, v: q }, { c: het, v: hp }, { c: tsade }, { c: he, v: q }]) },
  { key: "3cp", he: spell([{ c: resh, v: q }, { c: het, v: hp }, { c: tsade }, { c: vav, dot: true }]) },
]);

const stood = line("i-guttural-amd", "stood", "שָׁם", "there", [
  { key: "2mp", he: spell([{ c: ayin, v: hp }, { c: mem, v: a }, { c: dalet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: ayin, v: hp }, { c: mem, v: a }, { c: dalet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]) },
]);
const served = line("i-guttural-abd", "served", "אֶת־הַמֶּלֶךְ", "the king", [
  { key: "2mp", he: spell([{ c: ayin, v: hp }, { c: bet, v: a, dot: true }, { c: dalet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: ayin, v: hp }, { c: bet, v: a, dot: true }, { c: dalet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]) },
]);
const wereStrong = line("i-guttural-hzq", "were strong", "הַיּוֹם", "today", [
  { key: "2mp", he: spell([{ c: het, v: hp }, { c: zayin(), v: a }, { c: qof, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]) },
  { key: "2fp", he: spell([{ c: het, v: hp }, { c: zayin(), v: a }, { c: qof, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]) },
]);

function zayin() {
  return "\u05D6";
}

function same(id: string, strongHe: string, strongEn: string, he: string, en: string): WeakStep {
  return { kind: "same", id, strongHe, strongEn, he, en, note: "Same vowels as the strong verb." };
}

const sentHe = spell([{ c: shin, v: q }, { c: lamed, v: a }, { c: het }]);
const sentShe = spell([{ c: shin, v: q }, { c: lamed, v: s }, { c: het }, { c: he, v: q }]);
const fellHe = spell([{ c: nun, v: q }, { c: pe, v: a, dot: true }, { c: lamed }]);
const fellShe = spell([{ c: nun, v: q }, { c: pe, v: s, dot: true }, { c: lamed }, { c: he, v: q }]);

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

function formThenSpell(groups: Card[][]): WeakStep[] {
  const steps: WeakStep[] = [];
  const count = groups[0]?.length ?? 0;
  shuffle(Array.from({ length: count }, (_, index) => index)).forEach((slot, index) => {
    const card = groups[index % groups.length][slot];
    const spoken = sentenceOf(card);
    steps.push({ kind: "form", id: card.id, he: card.he, en: card.en, sentence: spoken.sentence, sentenceEn: spoken.sentenceEn });
    steps.push({ kind: "spell", id: card.id, he: card.he, en: card.en });
  });
  return steps;
}

function eachThenSpell(cards: Card[]): WeakStep[] {
  return shuffle(cards).flatMap((card) => {
    const spoken = sentenceOf(card);
    return [
      { kind: "form" as const, id: card.id, he: card.he, en: card.en, sentence: spoken.sentence, sentenceEn: spoken.sentenceEn },
      { kind: "spell" as const, id: card.id, he: card.he, en: card.en },
    ];
  });
}

export function weakRound(kind: WeakClassId): WeakStep[] {
  if (kind === "iii-he") return formThenSpell([built, bought, uncovered]);
  if (kind === "iii-alef") return formThenSpell([found, called, created]);
  if (kind === "ii-guttural") return eachThenSpell([...chose, ...asked, ...washed]);
  if (kind === "i-guttural") return eachThenSpell([...stood, ...served, ...wereStrong]);
  if (kind === "iii-guttural") {
    return shuffle([
      same("iii-guttural-3ms", wroteHe, "he wrote", sentHe, "he sent"),
      same("iii-guttural-3fs", wroteShe, "she wrote", sentShe, "she sent"),
    ]);
  }
  return shuffle([
    same("i-nun-3ms", wroteHe, "he wrote", fellHe, "he fell"),
    same("i-nun-3fs", wroteShe, "she wrote", fellShe, "she fell"),
  ]);
}

export function weakIds(kind: WeakClassId) {
  return CLASS_IDS[kind];
}

const CLASS_IDS: Record<WeakClassId, string[]> = {
  "iii-he": [...built, ...bought, ...uncovered].map((card) => `grammar:${card.id}`),
  "iii-alef": [...found, ...called, ...created].map((card) => `grammar:${card.id}`),
  "ii-guttural": [...chose, ...asked, ...washed].map((card) => `grammar:${card.id}`),
  "i-guttural": [...stood, ...served, ...wereStrong].map((card) => `grammar:${card.id}`),
  "iii-guttural": ["grammar:iii-guttural-3ms", "grammar:iii-guttural-3fs"],
  "i-nun": ["grammar:i-nun-3ms", "grammar:i-nun-3fs"],
};
