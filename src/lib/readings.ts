import { VOCAB_CHAPTERS } from "@/data/reading-catalog";

export type Corpus = {
  books: string[];
  bookNames: string[];
  lemmas: string[];
  morphs: string[];
  weak: number[];
  verses: [number, number, number, string, [number, number][]][];
};

export type ReadingToken = {
  text: string;
  maqaf: boolean;
  lex: string;
  gloss: string;
  parse: string;
};

export type ReadingPassage = {
  label: string;
  verses: { verse: number; ref: string; words: ReadingToken[] }[];
};

const LEXICON = new Map<string, { he: string; gloss: string }[]>();
for (const chapter of VOCAB_CHAPTERS) {
  for (const word of chapter.words) {
    const list = LEXICON.get(word.lemma) ?? [];
    list.push({ he: word.he, gloss: word.gloss });
    LEXICON.set(word.lemma, list);
  }
}

const STEMS: Record<string, string> = {
  q: "Qal",
  N: "Niphal",
  p: "Piel",
  P: "Pual",
  h: "Hiphil",
  H: "Hophal",
  t: "Hithpael",
  o: "Polel",
  O: "Polal",
  r: "Hithpolel",
  m: "Poel",
  M: "Poal",
  k: "Palel",
  K: "Pulal",
  Q: "Qal passive",
  l: "Pilpel",
  L: "Polpal",
  f: "Hithpalpel",
  D: "Nithpael",
  j: "Pealal",
  i: "Pilel",
  u: "Hothpaal",
  c: "Tiphil",
  v: "Hishtaphel",
  w: "Nithpalel",
  y: "Nithpoel",
  z: "Hithpoel",
};

const ASPECTS: Record<string, string> = {
  p: "perfect",
  i: "imperfect",
  w: "wayyiqtol",
  q: "weqatal",
  v: "imperative",
  h: "cohortative",
  j: "jussive",
  r: "participle",
  s: "passive participle",
  a: "infinitive absolute",
  c: "infinitive construct",
};

const PARTICLES: Record<string, string> = {
  a: "Affirmation",
  d: "Article",
  e: "Entreaty",
  i: "Interrogative",
  j: "Interjection",
  m: "Demonstrative",
  n: "Negative",
  o: "Object marker",
  p: "Prep + article",
  r: "Relative",
};

function letters(text: string): string {
  return text
    .replace(/[^\u05D0-\u05EA]/g, "")
    .replace(/ך/g, "כ")
    .replace(/ם/g, "מ")
    .replace(/ן/g, "נ")
    .replace(/ף/g, "פ")
    .replace(/ץ/g, "צ");
}

function personGenderNumber(person: string, gender: string, number: string): string {
  const who = person === "1" || person === "2" || person === "3" ? person : "";
  const g = gender === "m" || gender === "f" ? gender : gender === "c" || gender === "b" ? "c" : "";
  const n = number === "s" || number === "p" || number === "d" ? number : "";
  return `${who}${g}${n}`;
}

function nominalWho(gender: string, number: string): string {
  const short = number === "s" || number === "p" || number === "d" ? number : "";
  if (gender === "m" || gender === "f") return `${gender}${short}`;
  if (gender === "b" || gender === "c") {
    const name = number === "s" ? "sg" : number === "p" ? "pl" : number === "d" ? "du" : "";
    return name ? `common ${name}` : "common";
  }
  return short === "s" ? "sg" : short === "p" ? "pl" : short === "d" ? "du" : "";
}

function stateOf(code: string): string {
  if (code === "a") return "absolute";
  if (code === "c") return "construct";
  if (code === "d") return "determined";
  return "";
}

function describePart(part: string): string {
  if (part === "C") return "Conj";
  if (part === "D") return "Adverb";
  if (part === "R") return "Prep";
  if (part === "Rd") return "Prep + article";
  const kind = part[0];
  if (kind === "T") return PARTICLES[part[1] ?? ""] ?? "Particle";
  if (kind === "S") {
    if (part[1] === "d") return "Directional";
    if (part[1] === "h") return "Paragogic ה";
    if (part[1] === "n") return "Paragogic nun";
    const who = personGenderNumber(part[2] ?? "", part[3] ?? "", part[4] ?? "");
    return who ? `Suffix ${who}` : "Suffix";
  }
  if (kind === "V") {
    const stem = STEMS[part[1] ?? ""] ?? "Verb";
    const aspect = ASPECTS[part[2] ?? ""] ?? "";
    const participle = part[2] === "r" || part[2] === "s";
    const finite = Boolean(part[2]) && !"rsac".includes(part[2]);
    const who = participle ? nominalWho(part[3] ?? "", part[4] ?? "") : finite ? personGenderNumber(part[3] ?? "", part[4] ?? "", part[5] ?? "") : "";
    const state = participle ? stateOf(part[5] ?? "") : "";
    return [stem, aspect, who, state].filter(Boolean).join(" ");
  }
  if (kind === "N") {
    if (part[1] === "p") {
      const who = personGenderNumber("", part[2] ?? "", part[3] ?? "");
      return ["Proper name", who].filter(Boolean).join(" ");
    }
    const label = part[1] === "g" ? "Gentilic" : "Noun";
    const who = nominalWho(part[2] ?? "", part[3] ?? "");
    return [label, who, stateOf(part[4] ?? "")].filter(Boolean).join(" ");
  }
  if (kind === "A") {
    const labels: Record<string, string> = { a: "Adjective", c: "Cardinal", g: "Gentilic", o: "Ordinal" };
    const label = labels[part[1] ?? ""] ?? "Adjective";
    const who = nominalWho(part[2] ?? "", part[3] ?? "");
    return [label, who, stateOf(part[4] ?? "")].filter(Boolean).join(" ");
  }
  if (kind === "P") {
    const who = personGenderNumber(part[2] ?? "", part[3] ?? "", part[4] ?? "");
    if (part[1] === "p") return who ? `Pronoun ${who}` : "Pronoun";
    const labels: Record<string, string> = {
      d: "Demonstrative",
      f: "Indefinite pronoun",
      i: "Interrogative pronoun",
      r: "Relative pronoun",
    };
    return [labels[part[1] ?? ""] ?? "Pronoun", who].filter(Boolean).join(" ");
  }
  return part;
}

/** Open Scriptures morph code, without the language letter, in the Ruth popup style. */
export function describeMorph(morph: string): string {
  return morph.split("/").map(describePart).filter(Boolean).join(" + ");
}

function lookup(lemma: string, surface: string, morph: string): { lex: string; gloss: string } {
  const entries = LEXICON.get(lemma);
  if (!entries?.length) return { lex: surface, gloss: "" };
  const surfaceLetters = letters(surface);
  const score = (he: string) => {
    const lexLetters = letters(he);
    if (!lexLetters) return 0;
    if (surfaceLetters === lexLetters) return 100 + lexLetters.length;
    if (surfaceLetters.includes(lexLetters)) return 50 + lexLetters.length;
    if (lexLetters.includes(surfaceLetters) && surfaceLetters.length > 0) return 30 + surfaceLetters.length;
    return 0;
  };
  const ranked = [...entries].sort((a, b) => score(b.he) - score(a.he));
  const best = score(ranked[0].he);
  const verbal = morph.split("/").some((part) => part.startsWith("V"));
  const isVerbGloss = (gloss: string) => gloss.startsWith("to ");
  const verbalAll = entries.filter((entry) => isVerbGloss(entry.gloss));
  const nominalAll = entries.filter((entry) => entry.gloss && !isVerbGloss(entry.gloss));
  let pool = best > 0 ? ranked.filter((entry) => score(entry.he) === best) : entries;
  const verbalPool = pool.filter((entry) => isVerbGloss(entry.gloss));
  const nominalPool = pool.filter((entry) => entry.gloss && !isVerbGloss(entry.gloss));
  if (verbal && verbalPool.length > 0) pool = verbalPool;
  else if (verbal && verbalAll.length > 0) pool = verbalAll;
  else if (!verbal && nominalPool.length > 0) pool = nominalPool;
  else if (!verbal && nominalAll.length > 0) pool = nominalAll;
  return { lex: pool[0].he, gloss: pool[0].gloss };
}

function verseTokens(text: string): { text: string; maqaf: boolean }[] {
  const tokens: { text: string; maqaf: boolean }[] = [];
  for (const piece of text.replace(/׃/g, "").trim().split(/\s+/)) {
    if (!piece) continue;
    const bits = piece.split("־");
    bits.forEach((bit, index) => {
      if (!bit) return;
      tokens.push({ text: bit, maqaf: index < bits.length - 1 });
    });
  }
  return tokens;
}

function verbChapter(stem: string, vtype: string, isWeak: boolean): number | null {
  if (stem === "q") {
    if (vtype === "p") return isWeak ? 14 : 13;
    if (vtype === "i") return isWeak ? 16 : 15;
    if (vtype === "w" || vtype === "q") return 17;
    if (vtype === "v" || vtype === "h" || vtype === "j") return 18;
    if (vtype === "c") return 20;
    if (vtype === "a") return 21;
    if (vtype === "r" || vtype === "s") return 22;
    return null;
  }
  const stems: Record<string, [number, number]> = {
    N: [24, 25],
    p: [26, 27],
    P: [28, 29],
    h: [30, 31],
    H: [32, 33],
    t: [34, 35],
  };
  const pair = stems[stem];
  if (!pair) return null;
  return isWeak ? pair[1] : pair[0];
}

function nominalState(seg: string): string {
  if (seg.startsWith("Np")) return "";
  if ((seg.startsWith("N") || seg.startsWith("A")) && seg.length >= 5 && (seg[4] === "a" || seg[4] === "c")) {
    return seg[4];
  }
  return "";
}

/** Same rules as scripts/build-readings.py. Morph has no language letter. */
export function allows(morph: string, lemma: string, grammar: Set<number>, vocab: Set<string>, weak: Set<string>): boolean {
  if (!morph) return false;
  const parts = morph.split("/");
  if (parts.some((part) => !part)) return false;
  const hasVerb = parts.some((part) => part.startsWith("V"));
  const sequential = parts.some((part) => part.startsWith("V") && part.length >= 3 && (part[2] === "w" || part[2] === "q"));
  for (const part of parts) {
    if (part === "C") {
      if (!sequential && !grammar.has(5)) return false;
      continue;
    }
    if (part === "R") {
      if (!grammar.has(6)) return false;
      continue;
    }
    if (part === "Rd") {
      if (!grammar.has(6) || !grammar.has(5)) return false;
      continue;
    }
    if (part === "Td") {
      if (!grammar.has(5)) return false;
      continue;
    }
    if (part === "Ti" || part === "Tr") {
      if (!grammar.has(8)) return false;
      continue;
    }
    if (part.startsWith("S")) {
      if (!grammar.has(hasVerb ? 19 : 9)) return false;
      continue;
    }
    if (part.startsWith("V")) {
      if (part.length < 3) return false;
      const chapter = verbChapter(part[1], part[2], weak.has(lemma));
      if (chapter == null || !grammar.has(chapter)) return false;
      continue;
    }
    if (part.startsWith("N")) {
      if (!grammar.has(4)) return false;
      if (nominalState(part) === "c" && !grammar.has(10)) return false;
      continue;
    }
    if (part.startsWith("A")) {
      const kind = part[1] ?? "";
      if (kind === "c" || kind === "o") {
        if (!grammar.has(11)) return false;
      } else if (!grammar.has(7)) return false;
      if (nominalState(part) === "c" && !grammar.has(10)) return false;
      continue;
    }
    if (part.startsWith("P")) {
      if (!grammar.has(8)) return false;
      continue;
    }
    if (part === "D" || part.startsWith("T")) continue;
    return false;
  }
  return vocab.has(lemma);
}

function vocabLemmas(chapters: number[]): Set<string> {
  const wanted = new Set(chapters);
  const lemmas = new Set<string>();
  for (const chapter of VOCAB_CHAPTERS) {
    if (!wanted.has(chapter.chapter)) continue;
    for (const word of chapter.words) lemmas.add(word.lemma);
  }
  return lemmas;
}

function mix<T>(items: T[]) {
  const next = items.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

export function buildPassages(corpus: Corpus, vocabChapters: number[], grammarChapters: number[]): ReadingPassage[] {
  const vocab = vocabLemmas(vocabChapters);
  const grammar = new Set(grammarChapters);
  const weak = new Set(corpus.weak.map((index) => corpus.lemmas[index]));
  const runs: { book: number; chapter: number; verses: ReadingPassage["verses"] }[] = [];
  let current: { book: number; chapter: number; verses: ReadingPassage["verses"] } | null = null;

  for (const [book, chapter, verse, text, words] of corpus.verses) {
    const ok = words.every(([lemmaIndex, morphIndex]) =>
      allows(corpus.morphs[morphIndex], corpus.lemmas[lemmaIndex], grammar, vocab, weak),
    );
    if (!ok) {
      current = null;
      continue;
    }
    const follows =
      current &&
      current.book === book &&
      current.chapter === chapter &&
      current.verses[current.verses.length - 1].verse + 1 === verse &&
      current.verses.length < 15;
    if (!follows || !current) {
      current = { book, chapter, verses: [] };
      runs.push(current);
    }
    current.verses.push({
      verse,
      ref: `${corpus.books[book]}.${chapter}.${verse}`,
      words: verseTokens(text).map((token, index) => {
        const pair = words[index];
        if (!pair) return { ...token, lex: token.text, gloss: "", parse: "" };
        const lemma = corpus.lemmas[pair[0]] ?? "";
        const morph = corpus.morphs[pair[1]] ?? "";
        const found = lookup(lemma, token.text, morph);
        return { ...token, lex: found.lex, gloss: found.gloss, parse: describeMorph(morph) };
      }),
    });
  }

  const chosen = mix(runs);

  return chosen.map((run) => {
    const first = run.verses[0].verse;
    const last = run.verses[run.verses.length - 1].verse;
    const span = first === last ? `${first}` : `${first}–${last}`;
    return {
      label: `${corpus.bookNames[run.book]} ${run.chapter}:${span}`,
      verses: run.verses,
    };
  });
}
