import type { PrepPrompt } from "@/data/preposition-drill";

const q = "\u05B8";
const a = "\u05B7";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const u = "\u05BB";
const s = "\u05B0";
const d = "\u05BC";

const bet = "\u05D1";
const gimel = "\u05D2";
const dalet = "\u05D3";
const he = "\u05D4";
const het = "\u05D7";
const vav = "\u05D5";
const zayin = "\u05D6";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const samekh = "\u05E1";
const pe = "\u05E4";
const qof = "\u05E7";
const resh = "\u05E8";
const shin = "\u05E9\u05C1";
const tav = "\u05EA";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

type Kind = "perf" | "impf" | "impv" | "infc" | "infa" | "ptc";
export type Binyan = "niphal" | "piel" | "pual" | "hiphil" | "hophal" | "hithpael";
type StemName = "qal" | Binyan;

const KINDS: Kind[] = ["perf", "impf", "impv", "infc", "infa", "ptc"];
const KIND_NAME: Record<Kind, string> = {
  perf: "Perfect",
  impf: "Imperfect",
  impv: "Imperative",
  infc: "Infinitive Construct",
  infa: "Infinitive Absolute",
  ptc: "Participle",
};
const STEM_NAME: Record<StemName, string> = {
  qal: "Qal",
  niphal: "Niphal",
  piel: "Piel",
  pual: "Pual",
  hiphil: "Hiphil",
  hophal: "Hophal",
  hithpael: "Hithpael",
};

type Letters = { a: string; b: string; c: string; aBegad?: boolean; bBegad?: boolean };
type Forms = Record<Kind, string>;

const holdsDagesh = (letter: string) => letter !== shin && letter !== resh;

function qal(L: Letters, stative = false): Forms {
  return {
    perf: spell([{ c: L.a, v: q, dot: !!L.aBegad }, { c: L.b, v: a }, { c: L.c }]),
    impf: spell([{ c: yod, v: i }, { c: L.a, v: s }, { c: L.b, v: stative ? a : o, dot: !!L.bBegad }, { c: L.c }]),
    impv: spell([{ c: L.a, v: s, dot: !!L.aBegad }, { c: L.b, v: stative ? a : o }, { c: L.c }]),
    infc: spell([{ c: L.a, v: s, dot: !!L.aBegad }, { c: L.b, v: o }, { c: L.c }]),
    infa: spell([{ c: L.a, v: q, dot: !!L.aBegad }, { c: L.b }, { c: vav, v: o }, { c: L.c }]),
    ptc: spell([{ c: L.a, v: o, dot: !!L.aBegad }, { c: L.b, v: ts }, { c: L.c }]),
  };
}

function niphal(L: Letters): Forms {
  const forte = holdsDagesh(L.a);
  return {
    perf: spell([{ c: nun, v: i }, { c: L.a, v: s }, { c: L.b, v: a, dot: !!L.bBegad }, { c: L.c }]),
    impf: spell([{ c: yod, v: i }, { c: L.a, v: q, dot: forte }, { c: L.b, v: ts }, { c: L.c }]),
    impv: spell([{ c: he, v: i }, { c: L.a, v: q, dot: forte }, { c: L.b, v: ts }, { c: L.c }]),
    infc: spell([{ c: he, v: i }, { c: L.a, v: q, dot: forte }, { c: L.b, v: ts }, { c: L.c }]),
    infa: spell([{ c: nun, v: i }, { c: L.a, v: s }, { c: L.b, dot: !!L.bBegad }, { c: vav, v: o }, { c: L.c }]),
    ptc: spell([{ c: nun, v: i }, { c: L.a, v: s }, { c: L.b, v: q, dot: !!L.bBegad }, { c: L.c }]),
  };
}

function piel(L: Letters): Forms {
  return {
    perf: spell([{ c: L.a, v: i, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    impf: spell([{ c: yod, v: s }, { c: L.a, v: a }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    impv: spell([{ c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    infc: spell([{ c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    infa: spell([{ c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, dot: true }, { c: vav, v: o }, { c: L.c }]),
    ptc: spell([{ c: mem, v: s }, { c: L.a, v: a }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
  };
}

function pual(L: Letters): Forms {
  return {
    perf: spell([{ c: L.a, v: u, dot: !!L.aBegad }, { c: L.b, v: a, dot: true }, { c: L.c }]),
    impf: spell([{ c: yod, v: s }, { c: L.a, v: u }, { c: L.b, v: a, dot: true }, { c: L.c }]),
    impv: spell([{ c: L.a, v: u, dot: !!L.aBegad }, { c: L.b, v: a, dot: true }, { c: L.c }]),
    infc: spell([{ c: L.a, v: u, dot: !!L.aBegad }, { c: L.b, v: a, dot: true }, { c: L.c }]),
    infa: spell([{ c: L.a, v: u, dot: !!L.aBegad }, { c: L.b, dot: true }, { c: vav, v: o }, { c: L.c }]),
    ptc: spell([{ c: mem, v: s }, { c: L.a, v: u }, { c: L.b, v: q, dot: true }, { c: L.c }]),
  };
}

function hiphil(L: Letters): Forms {
  return {
    perf: spell([{ c: he, v: i }, { c: L.a, v: s }, { c: L.b, v: i, dot: !!L.bBegad }, { c: yod }, { c: L.c }]),
    impf: spell([{ c: yod, v: a }, { c: L.a, v: s }, { c: L.b, v: i, dot: !!L.bBegad }, { c: yod }, { c: L.c }]),
    impv: spell([{ c: he, v: a }, { c: L.a, v: s }, { c: L.b, v: ts, dot: !!L.bBegad }, { c: L.c }]),
    infc: spell([{ c: he, v: a }, { c: L.a, v: s }, { c: L.b, v: i, dot: !!L.bBegad }, { c: yod }, { c: L.c }]),
    infa: spell([{ c: he, v: a }, { c: L.a, v: s }, { c: L.b, v: ts, dot: !!L.bBegad }, { c: L.c }]),
    ptc: spell([{ c: mem, v: a }, { c: L.a, v: s }, { c: L.b, v: i, dot: !!L.bBegad }, { c: yod }, { c: L.c }]),
  };
}

function hophal(L: Letters): Forms {
  return {
    perf: spell([{ c: he, v: q }, { c: L.a, v: s }, { c: L.b, v: a, dot: !!L.bBegad }, { c: L.c }]),
    impf: spell([{ c: yod, v: q }, { c: L.a, v: s }, { c: L.b, v: a, dot: !!L.bBegad }, { c: L.c }]),
    impv: spell([{ c: he, v: q }, { c: L.a, v: s }, { c: L.b, v: a, dot: !!L.bBegad }, { c: L.c }]),
    infc: spell([{ c: he, v: q }, { c: L.a, v: s }, { c: L.b, v: ts, dot: !!L.bBegad }, { c: L.c }]),
    infa: spell([{ c: he, v: q }, { c: L.a, v: s }, { c: L.b, v: ts, dot: !!L.bBegad }, { c: L.c }]),
    ptc: spell([{ c: mem, v: q }, { c: L.a, v: s }, { c: L.b, v: q, dot: !!L.bBegad }, { c: L.c }]),
  };
}

function hithpael(L: Letters): Forms {
  return {
    perf: spell([{ c: he, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    impf: spell([{ c: yod, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    impv: spell([{ c: he, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    infc: spell([{ c: he, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
    infa: spell([{ c: he, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, dot: true }, { c: vav, v: o }, { c: L.c }]),
    ptc: spell([{ c: mem, v: i }, { c: tav, v: s }, { c: L.a, v: a, dot: !!L.aBegad }, { c: L.b, v: ts, dot: true }, { c: L.c }]),
  };
}

type Verb = {
  id: string;
  qal: Forms;
  stem: Forms;
  gloss: Record<"qal" | "stem", Record<Kind, string>>;
};

function line(base: string[]): Record<Kind, string> {
  return { perf: base[0], impf: base[1], impv: base[2], infc: base[3], infa: base[4], ptc: base[5] };
}

function verb(id: string, qalForms: Forms, stemForms: Forms, qalGloss: string[], stemGloss: string[]): Verb {
  return { id, qal: qalForms, stem: stemForms, gloss: { qal: line(qalGloss), stem: line(stemGloss) } };
}

const ktb: Letters = { a: kaf, b: tav, c: bet, aBegad: true, bBegad: true };
const smr: Letters = { a: shin, b: mem, c: resh };
const qbr: Letters = { a: qof, b: bet, c: resh, bBegad: true };
const shbr: Letters = { a: shin, b: bet, c: resh, bBegad: true };
const spr: Letters = { a: samekh, b: pe, c: resh, bBegad: true };
const dbr: Letters = { a: dalet, b: bet, c: resh, aBegad: true, bBegad: true };
const zkr: Letters = { a: zayin, b: kaf, c: resh, bBegad: true };
const pqd: Letters = { a: pe, b: qof, c: dalet, aBegad: true };
const krt: Letters = { a: kaf, b: resh, c: tav, aBegad: true };
const kbs: Letters = { a: kaf, b: bet, c: samekh, aBegad: true, bBegad: true };
const lhm: Letters = { a: lamed, b: het, c: mem };
const smd: Letters = { a: shin, b: mem, c: dalet };
const gdl: Letters = { a: gimel, b: dalet, c: lamed, aBegad: true, bBegad: true };

const wrote = ["he wrote", "he will write", "write!", "to write", "surely write", "writing"];
const wasWritten = ["he was written", "he will be written", "be written!", "to be written", "surely be written", "written"];
const kept = ["he kept", "he will keep", "keep!", "to keep", "surely keep", "keeping"];
const wasKept = ["he was kept", "he will be kept", "be kept!", "to be kept", "surely be kept", "kept"];
const buried = ["he buried", "he will bury", "bury!", "to bury", "surely bury", "burying"];
const wasBuried = ["he was buried", "he will be buried", "be buried!", "to be buried", "surely be buried", "buried"];

const SETS: Record<Binyan, Verb[]> = {
  niphal: [
    verb("ktb", qal(ktb), niphal(ktb), wrote, wasWritten),
    verb("smr", qal(smr), niphal(smr), kept, wasKept),
    verb("qbr", qal(qbr), niphal(qbr), buried, wasBuried),
    verb("lhm", qal(lhm), niphal(lhm), ["he fought", "he will fight", "fight!", "to fight", "surely fight", "fighting"], ["he fought", "he will fight", "fight!", "to fight", "surely fight", "fighting"]),
    verb("smd", qal(smd), niphal(smd), ["he destroyed", "he will destroy", "destroy!", "to destroy", "surely destroy", "destroying"], ["he was destroyed", "he will be destroyed", "be destroyed!", "to be destroyed", "surely be destroyed", "destroyed"]),
  ],
  piel: [
    verb("shbr", qal(shbr), piel(shbr), ["he broke", "he will break", "break!", "to break", "surely break", "breaking"], ["he smashed", "he will smash", "smash!", "to smash", "surely smash", "smashing"]),
    verb("spr", qal(spr), piel(spr), ["he counted", "he will count", "count!", "to count", "surely count", "counting"], ["he told", "he will tell", "tell!", "to tell", "surely tell", "telling"]),
    verb("dbr", qal(dbr), piel(dbr), ["he spoke", "he will speak", "speak!", "to speak", "surely speak", "speaking"], ["he spoke", "he will speak", "speak!", "to speak", "surely speak", "speaking"]),
  ],
  pual: [
    verb("shbr", qal(shbr), pual(shbr), ["he broke", "he will break", "break!", "to break", "surely break", "breaking"], ["it was smashed", "it will be smashed", "be smashed!", "to be smashed", "surely be smashed", "smashed"]),
    verb("spr", qal(spr), pual(spr), ["he counted", "he will count", "count!", "to count", "surely count", "counting"], ["it was told", "it will be told", "be told!", "to be told", "surely be told", "told"]),
    verb("dbr", qal(dbr), pual(dbr), ["he spoke", "he will speak", "speak!", "to speak", "surely speak", "speaking"], ["it was spoken", "it will be spoken", "be spoken!", "to be spoken", "surely be spoken", "spoken"]),
  ],
  hiphil: [
    verb("zkr", qal(zkr), hiphil(zkr), ["he remembered", "he will remember", "remember!", "to remember", "surely remember", "remembering"], ["he mentioned", "he will mention", "mention!", "to mention", "surely mention", "mentioning"]),
    verb("pqd", qal(pqd), hiphil(pqd), ["he attended", "he will attend", "attend!", "to attend", "surely attend", "attending"], ["he appointed", "he will appoint", "appoint!", "to appoint", "surely appoint", "appointing"]),
    verb("krt", qal(krt), hiphil(krt), ["he cut", "he will cut", "cut!", "to cut", "surely cut", "cutting"], ["he cut off", "he will cut off", "cut off!", "to cut off", "surely cut off", "cutting off"]),
  ],
  hophal: [
    verb("zkr", qal(zkr), hophal(zkr), ["he remembered", "he will remember", "remember!", "to remember", "surely remember", "remembering"], ["he was mentioned", "he will be mentioned", "be mentioned!", "to be mentioned", "surely be mentioned", "mentioned"]),
    verb("pqd", qal(pqd), hophal(pqd), ["he attended", "he will attend", "attend!", "to attend", "surely attend", "attending"], ["he was appointed", "he will be appointed", "be appointed!", "to be appointed", "surely be appointed", "appointed"]),
    verb("krt", qal(krt), hophal(krt), ["he cut", "he will cut", "cut!", "to cut", "surely cut", "cutting"], ["he was cut off", "he will be cut off", "be cut off!", "to be cut off", "surely be cut off", "cut off"]),
  ],
  hithpael: [
    verb("pqd", qal(pqd), hithpael(pqd), ["he attended", "he will attend", "attend!", "to attend", "surely attend", "attending"], ["he registered", "he will register", "register!", "to register", "surely register", "registering"]),
    verb("kbs", qal(kbs), hithpael(kbs), ["he washed", "he will wash", "wash!", "to wash", "surely wash", "washing"], ["he washed himself", "he will wash himself", "wash yourself!", "to wash oneself", "surely wash oneself", "washing oneself"]),
    verb("gdl", qal(gdl, true), hithpael(gdl), ["he grew", "he will grow", "grow!", "to grow", "surely grow", "growing"], ["he magnified himself", "he will magnify himself", "magnify yourself!", "to magnify oneself", "surely magnify oneself", "magnifying oneself"]),
  ],
};

export const BINYAN_CHAPTER: Record<number, Binyan> = {
  24: "niphal",
  26: "piel",
  28: "pual",
  30: "hiphil",
  32: "hophal",
  34: "hithpael",
};

type Item = { side: "qal" | "stem"; kind: Kind; he: string; en: string };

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

function poolOf(verbForms: Verb): Item[] {
  return (["qal", "stem"] as const).flatMap((side) =>
    KINDS.map((kind) => ({
      side,
      kind,
      he: verbForms[side][kind],
      en: verbForms.gloss[side][kind],
    })),
  );
}

function choices(answer: Item, pool: Item[]) {
  const mate = pool.find((item) => item.kind === answer.kind && item.side !== answer.side && item.he !== answer.he);
  const rest = shuffle(pool.filter((item) => item !== mate && item.he !== answer.he));
  const picked: Item[] = [];
  const seen = new Set([answer.he]);
  for (const item of [mate, ...rest]) {
    if (!item || seen.has(item.he)) continue;
    seen.add(item.he);
    picked.push(item);
    if (picked.length === 2) break;
  }
  return shuffle([{ he: answer.he, right: true }, ...picked.map((item) => ({ he: item.he, right: false }))]);
}

const tet = "\u05D8";
const qtl: Letters = { a: qof, b: tet, c: lamed };
const pattern = {
  qal: qal(qtl),
  niphal: niphal(qtl),
  piel: piel(qtl),
  pual: pual(qtl),
  hiphil: hiphil(qtl),
  hophal: hophal(qtl),
  hithpael: hithpael(qtl),
};
const PREFIXES = "\u05D9\u00A0\u00A0\u05EA\u00A0\u00A0\u05D0\u00A0\u00A0\u05E0";

const RULES: Record<string, { rule: string; mark?: string }> = {
  "Qal Perfect": { rule: "The vowels follow this pattern.", mark: pattern.qal.perf },
  "Qal Imperfect": { rule: "The imperfect always starts with a consonant.", mark: PREFIXES },
  "Qal Imperative": { rule: "The vowels follow this pattern.", mark: pattern.qal.impv },
  "Qal Infinitive Construct": { rule: "Looks like the command.", mark: pattern.qal.infc },
  "Qal Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.qal.infa },
  "Qal Participle": { rule: "The vowels follow this pattern.", mark: pattern.qal.ptc },
  "Niphal Perfect": { rule: "Niphal in the perfect always has this.", mark: pattern.niphal.perf },
  "Niphal Imperfect": { rule: "The imperfect always starts with a consonant.", mark: PREFIXES },
  "Niphal Imperative": { rule: "The vowels follow this pattern.", mark: pattern.niphal.impv },
  "Niphal Infinitive Construct": { rule: "Looks like the command.", mark: pattern.niphal.infc },
  "Niphal Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.niphal.infa },
  "Niphal Participle": { rule: "The vowels follow this pattern.", mark: pattern.niphal.ptc },
  "Piel Perfect": { rule: "The vowels follow this pattern.", mark: pattern.piel.perf },
  "Piel Imperfect": { rule: "Piel puts a shewa under the prefix and a dagesh in the middle letter. Qal puts a hireq there and has no dagesh.", mark: pattern.piel.impf },
  "Piel Imperative": { rule: "The vowels follow this pattern.", mark: pattern.piel.impv },
  "Piel Infinitive Construct": { rule: "Looks like the command.", mark: pattern.piel.infc },
  "Piel Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.piel.infa },
  "Piel Participle": { rule: "The vowels follow this pattern.", mark: pattern.piel.ptc },
  "Pual Perfect": { rule: "The vowels follow this pattern.", mark: pattern.pual.perf },
  "Pual Imperfect": { rule: "The imperfect always starts with a consonant.", mark: PREFIXES },
  "Pual Imperative": { rule: "The vowels follow this pattern.", mark: pattern.pual.impv },
  "Pual Infinitive Construct": { rule: "Looks like the command.", mark: pattern.pual.infc },
  "Pual Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.pual.infa },
  "Pual Participle": { rule: "The vowels follow this pattern.", mark: pattern.pual.ptc },
  "Hiphil Perfect": { rule: "The vowels follow this pattern.", mark: pattern.hiphil.perf },
  "Hiphil Imperfect": { rule: "The imperfect always starts with a consonant.", mark: PREFIXES },
  "Hiphil Imperative": { rule: "The vowels follow this pattern.", mark: pattern.hiphil.impv },
  "Hiphil Infinitive Construct": { rule: "The vowels follow this pattern.", mark: pattern.hiphil.infc },
  "Hiphil Infinitive Absolute": { rule: "Looks like the command.", mark: pattern.hiphil.infa },
  "Hiphil Participle": { rule: "The vowels follow this pattern.", mark: pattern.hiphil.ptc },
  "Hophal Perfect": { rule: "The vowels follow this pattern.", mark: pattern.hophal.perf },
  "Hophal Imperfect": { rule: "The imperfect always starts with a consonant.", mark: PREFIXES },
  "Hophal Imperative": { rule: "The vowels follow this pattern.", mark: pattern.hophal.impv },
  "Hophal Infinitive Construct": { rule: "The vowels follow this pattern.", mark: pattern.hophal.infc },
  "Hophal Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.hophal.infa },
  "Hophal Participle": { rule: "The vowels follow this pattern.", mark: pattern.hophal.ptc },
  "Hithpael Perfect": { rule: "Hithpael in the perfect begins with", mark: "\u05D4\u05B4\u05EA\u05B0" },
  "Hithpael Imperfect": { rule: "The imperfect always starts with a consonant, then \u05EA.", mark: PREFIXES },
  "Hithpael Imperative": { rule: "Hithpael in the imperative begins with", mark: "\u05D4\u05B4\u05EA\u05B0" },
  "Hithpael Infinitive Construct": { rule: "Looks like the command.", mark: pattern.hithpael.infc },
  "Hithpael Infinitive Absolute": { rule: "The vowels follow this pattern.", mark: pattern.hithpael.infa },
  "Hithpael Participle": { rule: "Hithpael in the participle begins with", mark: "\u05DE\u05B4\u2060\u05EA\u05B0" },
};

function card(verbForms: Verb, side: "qal" | "stem", kind: Kind, pool: Item[], stemName: Binyan): PrepPrompt {
  const answer = pool.find((item) => item.side === side && item.kind === kind) ?? pool[0];
  const label = `${STEM_NAME[side === "qal" ? "qal" : stemName]} ${KIND_NAME[kind]}`;
  return {
    id: `binyan-${stemName}-${verbForms.id}-${side === "qal" ? "qal" : stemName}-${kind}`,
    label,
    rule: RULES[label]?.rule,
    mark: RULES[label]?.mark,
    en: answer.en,
    options: choices(answer, pool),
  };
}

export type BinyanKind = Kind;

export const BINYAN_KINDS: { id: BinyanKind; label: string }[] = [
  { id: "perf", label: "Perfect" },
  { id: "impf", label: "Imperfect" },
  { id: "impv", label: "Imperative" },
  { id: "infc", label: "Inf. const." },
  { id: "infa", label: "Inf. abs." },
  { id: "ptc", label: "Participle" },
];

/** Real Niphal imperatives. Cantillation stripped; pointing follows the Leningrad text. */
export const NIPHAL_IMPV_EXAMPLES: PrepPrompt[] = [
  {
    id: "niphal-impv-gen24",
    label: "Niphal Imperative",
    en: "Be careful.",
    example: {
      who: "ms",
      say: "הִשָּׁמֶר לְךָ",
      en: "Be careful.",
      ref: "Gen 24:6",
      parts: [{ text: "הִשָּׁמֶר", mark: true }, { text: " לְךָ" }],
    },
    options: [],
  },
  {
    id: "niphal-impv-gen19",
    label: "Niphal Imperative",
    en: "Escape for your life.",
    example: {
      who: "ms",
      say: "הִמָּלֵט עַל־נַפְשֶׁךָ",
      en: "Escape for your life.",
      ref: "Gen 19:17",
      parts: [{ text: "הִמָּלֵט", mark: true }, { text: " עַל־נַפְשֶׁךָ" }],
    },
    options: [],
  },
  {
    id: "niphal-impv-ex17",
    label: "Niphal Imperative",
    en: "Go out and fight with Amalek.",
    example: {
      who: "ms",
      say: "וְצֵא הִלָּחֵם בַּעֲמָלֵק",
      en: "Go out and fight with Amalek.",
      ref: "Exod 17:9",
      parts: [{ text: "וְצֵא " }, { text: "הִלָּחֵם", mark: true }, { text: " בַּעֲמָלֵק" }],
    },
    options: [],
  },
  {
    id: "niphal-impv-gen49",
    label: "Niphal Imperative",
    en: "Assemble, and I will tell you.",
    example: {
      who: "mp",
      say: "הֵאָסְפוּ וְאַגִּידָה לָכֶם",
      en: "Assemble, and I will tell you.",
      ref: "Gen 49:1",
      parts: [{ text: "הֵאָסְפוּ", mark: true }, { text: " וְאַגִּידָה לָכֶם" }],
    },
    options: [],
  },
  {
    id: "niphal-impv-amos4",
    label: "Niphal Imperative",
    en: "Prepare to meet your God.",
    example: {
      who: "ms",
      say: "הִכּוֹן לִקְרַאת־אֱלֹהֶיךָ",
      en: "Prepare to meet your God.",
      ref: "Amos 4:12",
      parts: [{ text: "הִכּוֹן", mark: true }, { text: " לִקְרַאת־אֱלֹהֶיךָ" }],
    },
    options: [],
  },
];

export function binyanRound(stem: Binyan, kind?: Kind): PrepPrompt[] {
  const kinds = kind ? [kind] : KINDS;
  const onlyStem = stem === "niphal" && !!kind;
  const pairs = SETS[stem].flatMap((verbForms) => {
    const pool = poolOf(verbForms);
    return kinds.flatMap((item) =>
      onlyStem ? [card(verbForms, "stem", item, pool, stem)] : [card(verbForms, "qal", item, pool, stem), card(verbForms, "stem", item, pool, stem)],
    );
  });
  const round = shuffle(pairs).flat();
  return stem === "niphal" && kind === "impv" ? [...round, ...NIPHAL_IMPV_EXAMPLES] : round;
}

export function binyanIds(stem: Binyan, kind?: Kind) {
  const kinds = kind ? [kind] : KINDS;
  const ids = SETS[stem].flatMap((verbForms) =>
    kinds.flatMap((item) =>
      stem === "niphal" && kind
        ? [`grammar:binyan-${stem}-${verbForms.id}-${stem}-${item}`]
        : [`grammar:binyan-${stem}-${verbForms.id}-qal-${item}`, `grammar:binyan-${stem}-${verbForms.id}-${stem}-${item}`],
    ),
  );
  return stem === "niphal" && kind === "impv" ? [...ids, ...NIPHAL_IMPV_EXAMPLES.map((item) => `grammar:${item.id}`)] : ids;
}
