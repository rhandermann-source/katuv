import type { GrammarForm, GrammarSet } from "@/data/grammar13";
import { spokenHebrew } from "@/lib/speak";
import {
  GRAMMAR_20_EXERCISES,
  GRAMMAR_21_EXERCISES,
  GRAMMAR_22_EXERCISES,
  GRAMMAR_23_EXERCISES,
  GRAMMAR_26_EXERCISES,
  GRAMMAR_27_EXERCISES,
  GRAMMAR_28_EXERCISES,
  GRAMMAR_29_EXERCISES,
  GRAMMAR_30_EXERCISES,
} from "@/data/grammar-exercises";

function form(id: string, who: string, he: string, gloss: string): GrammarForm {
  return {
    id,
    who,
    he,
    gloss,
    say: spokenHebrew(he),
    sentence: [{ text: he, mark: true }],
    sentenceEn: gloss,
    sentenceSay: spokenHebrew(he),
  };
}

function forms(prefix: string, label: string, rows: [string, string, string][]): GrammarForm[] {
  return rows.map(([who, he, gloss]) => form(`${prefix}-${who.replace(/\s+/g, "-")}`, label ? `${label} ${who}` : who, he, gloss));
}

function chart(id: string, title: string, label: string, items: GrammarForm[]): GrammarSet {
  return { id, title, label, forms: items };
}

const PERFECT: [string, string][] = [
  ["3ms", "he"],
  ["3fs", "she"],
  ["2ms", "you"],
  ["2fs", "you"],
  ["1cs", "I"],
  ["3cp", "they"],
  ["2mp", "you"],
  ["2fp", "you"],
  ["1cp", "we"],
];

const IMPERFECT: [string, string][] = [
  ["3ms", "he will"],
  ["3fs", "she will"],
  ["2ms", "you will"],
  ["2fs", "you will"],
  ["1cs", "I will"],
  ["3mp", "they will"],
  ["3fp", "they will"],
  ["2mp", "you will"],
  ["2fp", "you will"],
  ["1cp", "we will"],
];

function en(kind: "perfect" | "imperfect", stem: string, voice: "active" | "passive") {
  const people =
    kind === "perfect"
      ? voice === "active"
        ? ["he", "she", "you", "you", "I", "they", "you", "you", "we"]
        : ["he was", "she was", "you were", "you were", "I was", "they were", "you were", "you were", "we were"]
      : voice === "active"
        ? ["he will", "she will", "you will", "you will", "I will", "they will", "they will", "you will", "you will", "we will"]
        : ["he will be", "she will be", "you will be", "you will be", "I will be", "they will be", "they will be", "you will be", "you will be", "we will be"];
  return people.map((person) => `${person} ${stem}`);
}

function verbal(
  prefix: string,
  label: string,
  stem: string,
  hebrew: string[],
  kind: "perfect" | "imperfect",
  voice: "active" | "passive" = "active",
) {
  const glosses = en(kind, stem, voice);
  const people = kind === "perfect" ? PERFECT : IMPERFECT;
  return forms(
    prefix,
    label,
    people.map(([who], index) => [who, hebrew[index], glosses[index]]),
  );
}

export const GRAMMAR_20 = chart(
  "grammar-20",
  "Chapter 20 | Qal Infinitive Construct",
  "Qal infinitive construct",
  [
    ...forms("g20", "", [
      ["strong", "קְטֹל", "to kill"],
      ["ל", "לִקְטֹל", "to kill"],
      ["ב", "בִּקְטֹל", "when killing"],
      ["כ", "כִּקְטֹל", "as he killed"],
      ["מן", "מִקְּטֹל", "from killing"],
    ]),
    ...forms("g20s", "suffix", [
      ["3ms", "קָטְלוֹ", "to kill him"],
      ["3fs", "קָטְלָהּ", "to kill her"],
      ["2ms", "קָטְלְךָ", "to kill you"],
      ["2fs", "קָטְלֵךְ", "to kill you"],
      ["1cs", "קָטְלִי", "to kill me"],
      ["3mp", "קָטְלָם", "to kill them"],
      ["3fp", "קָטְלָן", "to kill them"],
      ["2mp", "קָטְלְכֶם", "to kill you"],
      ["2fp", "קָטְלְכֶן", "to kill you"],
      ["1cp", "קָטְלֵנוּ", "to kill us"],
    ]),
  ],
);

export const GRAMMAR_21 = chart(
  "grammar-21",
  "Chapter 21 | Qal Infinitive Absolute",
  "Qal infinitive absolute",
  forms("g21", "", [
    ["absolute", "קָטוֹל", "killing"],
    ["perfect", "קָטוֹל קָטַל", "he did kill"],
    ["imperfect", "קָטוֹל יִקְטֹל", "he will surely kill"],
    ["imperative", "זָכוֹר", "remember"],
  ]),
);

export const GRAMMAR_22 = chart(
  "grammar-22",
  "Chapter 22 | Qal Participle",
  "Qal participle",
  forms("g22", "", [
    ["active ms", "קֹטֵל", "killing"],
    ["active fs", "קֹטֶלֶת", "killing"],
    ["active mp", "קֹטְלִים", "killing"],
    ["active fp", "קֹטְלוֹת", "killing"],
    ["passive ms", "קָטוּל", "killed"],
    ["passive fs", "קְטוּלָה", "killed"],
    ["passive mp", "קְטוּלִים", "killed"],
    ["passive fp", "קְטוּלוֹת", "killed"],
  ]),
);

export const GRAMMAR_23 = chart(
  "grammar-23",
  "Chapter 23 | Sentence Syntax",
  "Sentence syntax",
  forms("g23", "", [
    ["verb first", "וַיֹּאמֶר אֱלֹהִים", "and God said"],
    ["subject first", "וְהָאָדָם יָדַע", "and the man knew"],
    ["object first", "וְלַחֹשֶׁךְ קָרָא", "and the darkness he called"],
    ["verbless", "מְרַגְּלִים אַתֶּם", "you are spies"],
    ["not", "לֹא תֹאכַל", "you shall not eat"],
    ["do not", "אַל־תִּירָא", "do not fear"],
    ["question", "הֲשֹׁמֵר אָחִי", "am I a keeper of my brother?"],
    ["there is", "יֶשׁ־לָנוּ אָב", "we have a father"],
    ["there is not", "אֵין לָהּ וָלָד", "she had no child"],
  ]),
);

export const GRAMMAR_26_PERFECT = chart(
  "grammar-26-perfect",
  "Chapter 26 | Piel Perfect | Strong Verb",
  "Piel perfect",
  verbal("g26p", "", "slaughtered", ["קִטֵּל", "קִטְּלָה", "קִטַּלְתָּ", "קִטַּלְתְּ", "קִטַּלְתִּי", "קִטְּלוּ", "קִטַּלְתֶּם", "קִטַּלְתֶּן", "קִטַּלְנוּ"], "perfect"),
);

export const GRAMMAR_26_IMPERFECT = chart(
  "grammar-26-imperfect",
  "Chapter 26 | Piel Imperfect | Strong Verb",
  "Piel imperfect",
  verbal("g26i", "", "slaughter", ["יְקַטֵּל", "תְּקַטֵּל", "תְּקַטֵּל", "תְּקַטְּלִי", "אֲקַטֵּל", "יְקַטְּלוּ", "תְּקַטֵּלְנָה", "תְּקַטְּלוּ", "תְּקַטֵּלְנָה", "נְקַטֵּל"], "imperfect"),
);

export const GRAMMAR_27_PERFECT = chart(
  "grammar-27-perfect",
  "Chapter 27 | Piel Perfect | Weak Verb",
  "Piel perfect",
  [
    ...verbal("g27p-he", "III-ה", "built", ["בִּנָּה", "בִּנְּתָה", "בִּנִּיתָ", "בִּנִּית", "בִּנִּיתִי", "בִּנּוּ", "בִּנִּיתֶם", "בִּנִּיתֶן", "בִּנִּינוּ"], "perfect"),
    ...verbal("g27p-gut", "II-guttural", "blessed", ["בֵּרַךְ", "בֵּרְכָה", "בֵּרַכְתָּ", "בֵּרַכְתְּ", "בֵּרַכְתִּי", "בֵּרְכוּ", "בֵּרַכְתֶּם", "בֵּרַכְתֶּן", "בֵּרַכְנוּ"], "perfect"),
  ],
);

export const GRAMMAR_27_IMPERFECT = chart(
  "grammar-27-imperfect",
  "Chapter 27 | Piel Imperfect | Weak Verb",
  "Piel imperfect",
  [
    ...verbal("g27i-he", "III-ה", "build", ["יְבַנֶּה", "תְּבַנֶּה", "תְּבַנֶּה", "תְּבַנִּי", "אֲבַנֶּה", "יְבַנּוּ", "תְּבַנֶּינָה", "תְּבַנּוּ", "תְּבַנֶּינָה", "נְבַנֶּה"], "imperfect"),
    ...verbal("g27i-gut", "II-guttural", "bless", ["יְבָרֵךְ", "תְּבָרֵךְ", "תְּבָרֵךְ", "תְּבָרְכִי", "אֲבָרֵךְ", "יְבָרְכוּ", "תְּבָרֵכְנָה", "תְּבָרְכוּ", "תְּבָרֵכְנָה", "נְבָרֵךְ"], "imperfect"),
  ],
);

export const GRAMMAR_28_PERFECT = chart(
  "grammar-28-perfect",
  "Chapter 28 | Pual Perfect | Strong Verb",
  "Pual perfect",
  verbal("g28p", "", "slaughtered", ["קֻטַּל", "קֻטְּלָה", "קֻטַּלְתָּ", "קֻטַּלְתְּ", "קֻטַּלְתִּי", "קֻטְּלוּ", "קֻטַּלְתֶּם", "קֻטַּלְתֶּן", "קֻטַּלְנוּ"], "perfect", "passive"),
);

export const GRAMMAR_28_IMPERFECT = chart(
  "grammar-28-imperfect",
  "Chapter 28 | Pual Imperfect | Strong Verb",
  "Pual imperfect",
  verbal("g28i", "", "slaughtered", ["יְקֻטַּל", "תְּקֻטַּל", "תְּקֻטַּל", "תְּקֻטְּלִי", "אֲקֻטַּל", "יְקֻטְּלוּ", "תְּקֻטַּלְנָה", "תְּקֻטְּלוּ", "תְּקֻטַּלְנָה", "נְקֻטַּל"], "imperfect", "passive"),
);

export const GRAMMAR_29_PERFECT = chart(
  "grammar-29-perfect",
  "Chapter 29 | Pual Perfect | Weak Verb",
  "Pual perfect",
  [
    ...verbal("g29p-he", "III-ה", "exiled", ["גֻּלָּה", "גֻּלְּתָה", "גֻּלֵּיתָ", "גֻּלֵּית", "גֻּלֵּיתִי", "גֻּלּוּ", "גֻּלֵּיתֶם", "גֻּלֵּיתֶן", "גֻּלֵּינוּ"], "perfect", "passive"),
    ...verbal("g29p-gut", "II-guttural", "blessed", ["בֹּרַךְ", "בֹּרְכָה", "בֹּרַכְתָּ", "בֹּרַכְתְּ", "בֹּרַכְתִּי", "בֹּרְכוּ", "בֹּרַכְתֶּם", "בֹּרַכְתֶּן", "בֹּרַכְנוּ"], "perfect", "passive"),
  ],
);

export const GRAMMAR_29_IMPERFECT = chart(
  "grammar-29-imperfect",
  "Chapter 29 | Pual Imperfect | Weak Verb",
  "Pual imperfect",
  [
    ...verbal("g29i-he", "III-ה", "exiled", ["יְגֻלֶּה", "תְּגֻלֶּה", "תְּגֻלֶּה", "תְּגֻלִּי", "אֲגֻלֶּה", "יְגֻלּוּ", "תְּגֻלֶּינָה", "תְּגֻלּוּ", "תְּגֻלֶּינָה", "נְגֻלֶּה"], "imperfect", "passive"),
    ...verbal("g29i-gut", "II-guttural", "blessed", ["יְבֹרַךְ", "תְּבֹרַךְ", "תְּבֹרַךְ", "תְּבֹרְכִי", "אֲבֹרַךְ", "יְבֹרְכוּ", "תְּבֹרַכְנָה", "תְּבֹרְכוּ", "תְּבֹרַכְנָה", "נְבֹרַךְ"], "imperfect", "passive"),
  ],
);

export const GRAMMAR_30_PERFECT = chart(
  "grammar-30-perfect",
  "Chapter 30 | Hiphil Perfect | Strong Verb",
  "Hiphil perfect",
  verbal("g30p", "", "caused to kill", ["הִקְטִיל", "הִקְטִילָה", "הִקְטַלְתָּ", "הִקְטַלְתְּ", "הִקְטַלְתִּי", "הִקְטִילוּ", "הִקְטַלְתֶּם", "הִקְטַלְתֶּן", "הִקְטַלְנוּ"], "perfect"),
);

export const GRAMMAR_30_IMPERFECT = chart(
  "grammar-30-imperfect",
  "Chapter 30 | Hiphil Imperfect | Strong Verb",
  "Hiphil imperfect",
  verbal("g30i", "", "cause to kill", ["יַקְטִיל", "תַּקְטִיל", "תַּקְטִיל", "תַּקְטִילִי", "אַקְטִיל", "יַקְטִילוּ", "תַּקְטֵלְנָה", "תַּקְטִילוּ", "תַּקְטֵלְנָה", "נַקְטִיל"], "imperfect"),
);

export const GRAMMAR_BEFORE_NIPHAL: { heading: string; sets: GrammarSet[]; exercises: GrammarSet }[] = [
  { heading: "Chapter 20 | Qal Infinitive Construct", sets: [GRAMMAR_20], exercises: GRAMMAR_20_EXERCISES },
  { heading: "Chapter 21 | Qal Infinitive Absolute", sets: [GRAMMAR_21], exercises: GRAMMAR_21_EXERCISES },
  { heading: "Chapter 22 | Qal Participle", sets: [GRAMMAR_22], exercises: GRAMMAR_22_EXERCISES },
  { heading: "Chapter 23 | Sentence Syntax", sets: [GRAMMAR_23], exercises: GRAMMAR_23_EXERCISES },
];

export const GRAMMAR_AFTER_NIPHAL: { heading: string; sets: GrammarSet[]; exercises: GrammarSet }[] = [
  { heading: "Chapter 26 | Piel | Strong Verb", sets: [GRAMMAR_26_PERFECT, GRAMMAR_26_IMPERFECT], exercises: GRAMMAR_26_EXERCISES },
  { heading: "Chapter 27 | Piel | Weak Verb", sets: [GRAMMAR_27_PERFECT, GRAMMAR_27_IMPERFECT], exercises: GRAMMAR_27_EXERCISES },
  { heading: "Chapter 28 | Pual | Strong Verb", sets: [GRAMMAR_28_PERFECT, GRAMMAR_28_IMPERFECT], exercises: GRAMMAR_28_EXERCISES },
  { heading: "Chapter 29 | Pual | Weak Verb", sets: [GRAMMAR_29_PERFECT, GRAMMAR_29_IMPERFECT], exercises: GRAMMAR_29_EXERCISES },
  { heading: "Chapter 30 | Hiphil | Strong Verb", sets: [GRAMMAR_30_PERFECT, GRAMMAR_30_IMPERFECT], exercises: GRAMMAR_30_EXERCISES },
];
