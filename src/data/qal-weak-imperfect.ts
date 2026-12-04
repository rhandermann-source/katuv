import type { GrammarForm } from "@/data/grammar13";
import type { WeakStep } from "@/data/qal-weak-perfect";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const hp = "\u05B2";
const hs = "\u05B1";
const d = "\u05BC";

const alef = "\u05D0";
const bet = "\u05D1";
const gimel = "\u05D2";
const dalet = "\u05D3";
const he = "\u05D4";
const het = "\u05D7";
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
const tet = "\u05D8";
const yod = "\u05D9";
const vav = "\u05D5";
const finalMem = "\u05DD";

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

export const IMPERFECT_WEAK_CLASSES = [
  { id: "iii-he", name: "III-ה" },
  { id: "iii-alef", name: "III-א" },
  { id: "ii-guttural", name: "II-guttural" },
  { id: "i-guttural", name: "I-guttural" },
  { id: "iii-guttural", name: "III-guttural" },
  { id: "i-nun", name: "I-נ" },
];

type Card = { id: string; he: string; en: string; form: GrammarForm };

function line(id: string, gloss: string, objectHe: string, objectEn: string, forms: { key: string; he: string }[]): Card[] {
  return forms.map((form) => {
    const person = people.find((item) => item.key === form.key) ?? people[0];
    const en = `${person.who} will ${gloss}`;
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
        sentence: [{ text: `${person.subject} ` }, { text: form.he, mark: true }, { text: objectHe ? ` ${objectHe}` : "" }],
        sentenceEn: `${person.subjectEn} will ${gloss}${objectEn ? ` ${objectEn}` : ""}.`,
        sentenceSay: `${person.subject} ${form.he} ${objectHe}`,
      },
    };
  });
}

function heStem(r1: string, r2: string, r1dot: boolean): { key: string; he: string }[] {
  const pre = (letter: string, vowel: string, dot = false) => ({ c: letter, v: vowel, dot });
  const mid = { c: r1, v: s, dot: r1dot };
  return [
    { key: "3ms", he: spell([pre(yod, i), mid, { c: r2, v: e }, { c: he }]) },
    { key: "3fs", he: spell([pre(tav, i, true), mid, { c: r2, v: e }, { c: he }]) },
    { key: "2ms", he: spell([pre(tav, i, true), mid, { c: r2, v: e }, { c: he }]) },
    { key: "2fs", he: spell([pre(tav, i, true), mid, { c: r2, v: i }, { c: yod }]) },
    { key: "1cs", he: spell([pre(alef, e), mid, { c: r2, v: e }, { c: he }]) },
    { key: "3mp", he: spell([pre(yod, i), mid, { c: r2 }, { c: vav, dot: true }]) },
    { key: "3fp", he: spell([pre(tav, i, true), mid, { c: r2, v: e }, { c: yod }, { c: nun, v: q }, { c: he }]) },
    { key: "2mp", he: spell([pre(tav, i, true), mid, { c: r2 }, { c: vav, dot: true }]) },
    { key: "2fp", he: spell([pre(tav, i, true), mid, { c: r2, v: e }, { c: yod }, { c: nun, v: q }, { c: he }]) },
    { key: "1cp", he: spell([pre(nun, i), mid, { c: r2, v: e }, { c: he }]) },
  ];
}

function nunStem(r2: string, r3: string): { key: string; he: string }[] {
  const holem = { c: r2, v: o, dot: true };
  const shewa = { c: r2, v: s, dot: true };
  return [
    { key: "3ms", he: spell([{ c: yod, v: i }, holem, { c: r3 }]) },
    { key: "3fs", he: spell([{ c: tav, v: i, dot: true }, holem, { c: r3 }]) },
    { key: "2ms", he: spell([{ c: tav, v: i, dot: true }, holem, { c: r3 }]) },
    { key: "2fs", he: spell([{ c: tav, v: i, dot: true }, shewa, { c: r3, v: i }, { c: yod }]) },
    { key: "1cs", he: spell([{ c: alef, v: e }, holem, { c: r3 }]) },
    { key: "3mp", he: spell([{ c: yod, v: i }, shewa, { c: r3 }, { c: vav, dot: true }]) },
    { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, holem, { c: r3, v: s }, { c: nun, v: q }, { c: he }]) },
    { key: "2mp", he: spell([{ c: tav, v: i, dot: true }, shewa, { c: r3 }, { c: vav, dot: true }]) },
    { key: "2fp", he: spell([{ c: tav, v: i, dot: true }, holem, { c: r3, v: s }, { c: nun, v: q }, { c: he }]) },
    { key: "1cp", he: spell([{ c: nun, v: i }, holem, { c: r3 }]) },
  ];
}

const built = line("yi-bnh", "build", "בַּיִת", "a house", heStem(bet, nun, true));
const bought = line("yi-qnh", "buy", "בַּיִת", "a house", heStem(qof, nun, false));
const uncovered = line("yi-glh", "uncover", "אֶת־הַדָּבָר", "the matter", heStem(gimel, lamed, false));

const found = line("yi-mts", "find", "אֶת־הַדָּבָר", "the matter", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: mem, v: s }, { c: tsade, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: tav, v: i, dot: true }, { c: mem, v: s }, { c: tsade, v: q }, { c: alef }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: mem, v: s }, { c: tsade, v: q }, { c: alef }]) },
  { key: "1cp", he: spell([{ c: nun, v: i }, { c: mem, v: s }, { c: tsade, v: q }, { c: alef }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: mem, v: s }, { c: tsade, v: ts }, { c: alef }, { c: nun, v: q }, { c: he }]) },
]);
const called = line("yi-qra", "call", "אֶל־הָאִישׁ", "to the man", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: qof, v: s }, { c: resh, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: tav, v: i, dot: true }, { c: qof, v: s }, { c: resh, v: q }, { c: alef }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: qof, v: s }, { c: resh, v: q }, { c: alef }]) },
  { key: "1cp", he: spell([{ c: nun, v: i }, { c: qof, v: s }, { c: resh, v: q }, { c: alef }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: qof, v: s }, { c: resh, v: ts }, { c: alef }, { c: nun, v: q }, { c: he }]) },
]);
const created = line("yi-bra", "create", "אֶת־הַכֹּל", "everything", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: bet, v: s, dot: true }, { c: resh, v: q }, { c: alef }]) },
  { key: "2ms", he: spell([{ c: tav, v: i, dot: true }, { c: bet, v: s, dot: true }, { c: resh, v: q }, { c: alef }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: bet, v: s, dot: true }, { c: resh, v: q }, { c: alef }]) },
  { key: "1cp", he: spell([{ c: nun, v: i }, { c: bet, v: s, dot: true }, { c: resh, v: q }, { c: alef }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: bet, v: s, dot: true }, { c: resh, v: ts }, { c: alef }, { c: nun, v: q }, { c: he }]) },
]);

const chose = line("yi-bhr", "choose", "אֶת־הַדָּבָר", "the matter", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: bet, v: s, dot: true }, { c: het, v: a }, { c: resh }]) },
  { key: "2fs", he: spell([{ c: tav, v: i, dot: true }, { c: bet, v: s, dot: true }, { c: het, v: hp }, { c: resh, v: i }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: i }, { c: bet, v: s, dot: true }, { c: het, v: hp }, { c: resh }, { c: vav, dot: true }]) },
]);
const asked = line("yi-shl", "ask", "אֶת־הָאִישׁ", "the man", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: alef, v: a }, { c: lamed }]) },
  { key: "2fs", he: spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: alef, v: hp }, { c: lamed, v: i }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: alef, v: hp }, { c: lamed }, { c: vav, dot: true }]) },
]);
const washed = line("yi-rhts", "wash", "אֶת־הַבַּיִת", "the house", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: resh, v: s }, { c: het, v: a }, { c: tsade }]) },
  { key: "2fs", he: spell([{ c: tav, v: i, dot: true }, { c: resh, v: s }, { c: het, v: hp }, { c: tsade, v: i }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: i }, { c: resh, v: s }, { c: het, v: hp }, { c: tsade }, { c: vav, dot: true }]) },
]);

const stood = line("yi-amd", "stand", "שָׁם", "there", [
  { key: "3ms", he: spell([{ c: yod, v: a }, { c: ayin, v: hp }, { c: mem, v: o }, { c: dalet }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: ayin, v: hs }, { c: mem, v: o }, { c: dalet }]) },
  { key: "2fs", he: spell([{ c: tav, v: a, dot: true }, { c: ayin, v: a }, { c: mem, v: s }, { c: dalet, v: i, dot: true }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: a }, { c: ayin, v: a }, { c: mem, v: s }, { c: dalet, dot: true }, { c: vav, dot: true }]) },
]);
const served = line("yi-abd", "serve", "אֶת־הַמֶּלֶךְ", "the king", [
  { key: "3ms", he: spell([{ c: yod, v: a }, { c: ayin, v: hp }, { c: bet, v: o }, { c: dalet }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: ayin, v: hs }, { c: bet, v: o }, { c: dalet }]) },
  { key: "2fs", he: spell([{ c: tav, v: a, dot: true }, { c: ayin, v: a }, { c: bet, v: s }, { c: dalet, v: i, dot: true }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: a }, { c: ayin, v: a }, { c: bet, v: s }, { c: dalet, dot: true }, { c: vav, dot: true }]) },
]);
const dreamed = line("yi-hlm", "dream", "חֲלוֹם", "a dream", [
  { key: "3ms", he: spell([{ c: yod, v: a }, { c: het, v: hp }, { c: lamed, v: o }, { c: finalMem }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: het, v: hs }, { c: lamed, v: o }, { c: finalMem }]) },
  { key: "2fs", he: spell([{ c: tav, v: a, dot: true }, { c: het, v: a }, { c: lamed, v: s }, { c: mem, v: i }, { c: yod }]) },
  { key: "3mp", he: spell([{ c: yod, v: a }, { c: het, v: a }, { c: lamed, v: s }, { c: mem }, { c: vav, dot: true }]) },
]);

const sent = line("yi-slh", "send", "אֶת־הָאִישׁ", "the man", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: lamed, v: a }, { c: het }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: shin, v: s }, { c: lamed, v: a }, { c: het }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: lamed, v: a }, { c: het, v: s }, { c: nun, v: q }, { c: he }]) },
]);
const heard = line("yi-shm", "hear", "אֶת־הַדָּבָר", "the word", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: ayin }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: shin, v: s }, { c: mem, v: a }, { c: ayin }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: shin, v: s }, { c: mem, v: a }, { c: ayin, v: s }, { c: nun, v: q }, { c: he }]) },
]);
const opened = line("yi-pth", "open", "אֶת־הַבַּיִת", "the house", [
  { key: "3ms", he: spell([{ c: yod, v: i }, { c: pe, v: s, dot: true }, { c: tav, v: a, dot: true }, { c: het }]) },
  { key: "1cs", he: spell([{ c: alef, v: e }, { c: pe, v: s, dot: true }, { c: tav, v: a, dot: true }, { c: het }]) },
  { key: "3fp", he: spell([{ c: tav, v: i, dot: true }, { c: pe, v: s, dot: true }, { c: tav, v: a, dot: true }, { c: het, v: s }, { c: nun, v: q }, { c: he }]) },
]);

const fell = line("yi-npl", "fall", "שָׁם", "there", nunStem(pe, lamed));
const kissed = line("yi-nshq", "kiss", "אֶת־הָאִישׁ", "the man", nunStem(shin, qof));
const lifted = line("yi-ntl", "lift", "אֶת־הָאֶבֶן", "the stone", nunStem(tet, lamed));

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

function spoken(card: Card) {
  return { sentence: card.form.sentence.map((part) => part.text).join(""), sentenceEn: card.form.sentenceEn };
}

function formThenSpell(groups: Card[][]): WeakStep[] {
  const steps: WeakStep[] = [];
  const count = groups[0]?.length ?? 0;
  shuffle(Array.from({ length: count }, (_, index) => index)).forEach((slot, index) => {
    const card = groups[index % groups.length][slot];
    const say = spoken(card);
    steps.push({ kind: "form", id: card.id, he: card.he, en: card.en, sentence: say.sentence, sentenceEn: say.sentenceEn });
    steps.push({ kind: "spell", id: card.id, he: card.he, en: card.en });
  });
  return steps;
}

function eachThenSpell(cards: Card[]): WeakStep[] {
  return shuffle(cards).flatMap((card) => {
    const say = spoken(card);
    return [
      { kind: "form" as const, id: card.id, he: card.he, en: card.en, sentence: say.sentence, sentenceEn: say.sentenceEn },
      { kind: "spell" as const, id: card.id, he: card.he, en: card.en },
    ];
  });
}

export function imperfectWeakRound(kind: string): WeakStep[] {
  if (kind === "iii-he") return formThenSpell([built, bought, uncovered]);
  if (kind === "iii-alef") return eachThenSpell([...found, ...called, ...created]);
  if (kind === "ii-guttural") return eachThenSpell([...chose, ...asked, ...washed]);
  if (kind === "i-guttural") return eachThenSpell([...stood, ...served, ...dreamed]);
  if (kind === "iii-guttural") return eachThenSpell([...sent, ...heard, ...opened]);
  return formThenSpell([fell, kissed, lifted]);
}

const CLASS_IDS: Record<string, string[]> = {
  "iii-he": [...built, ...bought, ...uncovered].map((card) => `grammar:${card.id}`),
  "iii-alef": [...found, ...called, ...created].map((card) => `grammar:${card.id}`),
  "ii-guttural": [...chose, ...asked, ...washed].map((card) => `grammar:${card.id}`),
  "i-guttural": [...stood, ...served, ...dreamed].map((card) => `grammar:${card.id}`),
  "iii-guttural": [...sent, ...heard, ...opened].map((card) => `grammar:${card.id}`),
  "i-nun": [...fell, ...kissed, ...lifted].map((card) => `grammar:${card.id}`),
};

export function imperfectWeakIds(kind: string) {
  return CLASS_IDS[kind] ?? [];
}
