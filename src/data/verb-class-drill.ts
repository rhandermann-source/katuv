const q = "\u05B8";
const a = "\u05B7";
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
const zayin = "\u05D6";
const finalTsade = "\u05E5";
const finalNun = "\u05DF";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

function strong(a1: string, a2: string, a3: string, dot = false) {
  return spell([{ c: a1, v: q, dot }, { c: a2, v: a }, { c: a3 }]);
}

export const VERB_CLASSES = [
  { id: "i-guttural", name: "I-guttural" },
  { id: "ii-guttural", name: "II-guttural" },
  { id: "iii-guttural", name: "III-guttural" },
  { id: "iii-he", name: "III-ה" },
  { id: "iii-alef", name: "III-א" },
  { id: "i-nun", name: "I-נ" },
];

export type VerbCard = {
  id: string;
  he: string;
  en: string;
  weak: string | null;
};

const VERBS: VerbCard[] = [
  { id: "verb-katav", he: strong(kaf, tav, bet, true), en: "he wrote", weak: null },
  { id: "verb-shamar", he: strong(shin, mem, resh), en: "he kept", weak: null },
  { id: "verb-shafat", he: strong(shin, pe, tet), en: "he judged", weak: null },
  { id: "verb-zakhar", he: strong(zayin, kaf, resh), en: "he remembered", weak: null },
  { id: "verb-mashal", he: strong(mem, shin, lamed), en: "he ruled", weak: null },
  { id: "verb-lakhad", he: strong(lamed, kaf, dalet), en: "he captured", weak: null },
  { id: "verb-qatal", he: strong(qof, tet, lamed), en: "he killed", weak: null },
  { id: "verb-paqad", he: strong(pe, qof, dalet, true), en: "he visited", weak: null },
  { id: "verb-amad", he: strong(ayin, mem, dalet), en: "he stood", weak: "i-guttural" },
  { id: "verb-akhal", he: strong(alef, kaf, lamed), en: "he ate", weak: "i-guttural" },
  { id: "verb-avad", he: strong(ayin, bet, dalet), en: "he served", weak: "i-guttural" },
  { id: "verb-bachar", he: strong(bet, het, resh, true), en: "he chose", weak: "ii-guttural" },
  { id: "verb-shaal", he: strong(shin, alef, lamed), en: "he asked", weak: "ii-guttural" },
  { id: "verb-rachats", he: spell([{ c: resh, v: q }, { c: het, v: a }, { c: finalTsade }]), en: "he washed", weak: "ii-guttural" },
  { id: "verb-shalach", he: strong(shin, lamed, het), en: "he sent", weak: "iii-guttural" },
  { id: "verb-shama", he: strong(shin, mem, ayin), en: "he heard", weak: "iii-guttural" },
  { id: "verb-patach", he: strong(pe, tav, het, true), en: "he opened", weak: "iii-guttural" },
  { id: "verb-banah", he: spell([{ c: bet, v: q, dot: true }, { c: nun, v: q }, { c: he }]), en: "he built", weak: "iii-he" },
  { id: "verb-raah", he: spell([{ c: resh, v: q }, { c: alef, v: q }, { c: he }]), en: "he saw", weak: "iii-he" },
  { id: "verb-qanah", he: spell([{ c: qof, v: q }, { c: nun, v: q }, { c: he }]), en: "he bought", weak: "iii-he" },
  { id: "verb-matsa", he: spell([{ c: mem, v: q }, { c: tsade, v: q }, { c: alef }]), en: "he found", weak: "iii-alef" },
  { id: "verb-qara", he: spell([{ c: qof, v: q }, { c: resh, v: q }, { c: alef }]), en: "he called", weak: "iii-alef" },
  { id: "verb-bara", he: spell([{ c: bet, v: q, dot: true }, { c: resh, v: q }, { c: alef }]), en: "he created", weak: "iii-alef" },
  { id: "verb-nafal", he: strong(nun, pe, lamed), en: "he fell", weak: "i-nun" },
  { id: "verb-natan", he: spell([{ c: nun, v: q }, { c: tav, v: a }, { c: finalNun }]), en: "he gave", weak: "i-nun" },
  { id: "verb-nagash", he: strong(nun, gimel, shin), en: "he approached", weak: "i-nun" },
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

export function verbRound() {
  return shuffle(VERBS);
}

export const VERB_CLASS_IDS = VERBS.map((verb) => `grammar:${verb.id}`);
