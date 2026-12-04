import { GRAMMAR_SET_13, type GrammarForm, type GrammarSet } from "@/data/grammar13";
import {
  GRAMMAR_10_EXERCISES,
  GRAMMAR_11_EXERCISES,
  GRAMMAR_12_EXERCISES,
  GRAMMAR_13_EXERCISES,
  GRAMMAR_14_EXERCISES,
  GRAMMAR_3_EXERCISES,
  GRAMMAR_4_EXERCISES,
  GRAMMAR_5_EXERCISES,
  GRAMMAR_6_EXERCISES,
  GRAMMAR_7_EXERCISES,
  GRAMMAR_8_EXERCISES,
  GRAMMAR_9_EXERCISES,
} from "@/data/grammar-exercises-3-14";

function form(id: string, who: string, he: string, gloss: string): GrammarForm {
  return { id, who, he, gloss, say: he, sentence: [{ text: he, mark: true }], sentenceEn: gloss, sentenceSay: he };
}

function forms(prefix: string, label: string, rows: [string, string, string][]): GrammarForm[] {
  return rows.map(([who, he, gloss]) => form(`${prefix}-${who.replace(/\s+/g, "-")}`, label ? `${label} ${who}` : who, he, gloss));
}

function chart(id: string, title: string, label: string, items: GrammarForm[]): GrammarSet {
  return { id, title, label, forms: items };
}

const PERFECT = ["3ms", "3fs", "2ms", "2fs", "1cs", "3cp", "2mp", "2fp", "1cp"] as const;

function weak(prefix: string, heading: string, stem: string, hebrew: string[]) {
  const people = ["he", "she", "you", "you", "I", "they", "you", "you", "we"];
  return forms(
    prefix,
    heading,
    PERFECT.map((who, index) => [who, hebrew[index], `${people[index]} ${stem}`]),
  );
}

const SUFFIX = ["3ms", "3fs", "2ms", "2fs", "1cs", "3mp", "3fp", "2mp", "2fp", "1cp"] as const;

function suffixes(prefix: string, heading: string, glosses: string[], hebrew: string[]) {
  return forms(
    prefix,
    heading,
    SUFFIX.map((who, index) => [who, hebrew[index], glosses[index]]),
  );
}

export const GRAMMAR_3 = chart("grammar-3", "Chapter 3 | Syllabification and Pronunciation", "Syllable", [
  ...forms("g3", "", [
    ["closed", "סוּס", "one closed syllable"],
    ["open", "דָּבָר", "דָּ is open, בָר is closed"],
    ["two closed", "מִדְבָּר", "מִדְ closed, בָּר closed"],
    ["vocal shewa", "בְּרָכָה", "the shewa begins a syllable"],
    ["silent shewa", "מַלְכָּה", "the shewa ends a syllable"],
    ["dagesh lene", "בַּיִת", "בגדכפת at the start of a syllable"],
    ["dagesh forte", "הַמֶּלֶךְ", "the consonant is doubled"],
    ["guttural", "אָב", "א ה ח ע and ר take no dagesh forte"],
    ["qamets hatuf", "חָכְמָה", "short o in a closed, unaccented syllable"],
    ["furtive patah", "רוּחַ", "the patah is not its own syllable"],
  ]),
]);

export const GRAMMAR_4 = chart("grammar-4", "Chapter 4 | Hebrew Nouns", "Noun", [
  ...forms("g4", "", [
    ["masculine singular", "סוּס", "horse"],
    ["masculine plural", "סוּסִים", "horses"],
    ["feminine singular", "סוּסָה", "mare"],
    ["feminine plural", "סוּסוֹת", "mares"],
    ["masculine construct", "סוּס", "horse of"],
    ["masculine plural construct", "סוּסֵי", "horses of"],
    ["feminine construct", "סוּסַת", "mare of"],
    ["feminine plural construct", "סוּסוֹת", "mares of"],
    ["dual", "יָדַיִם", "two hands"],
    ["dual construct", "יְדֵי", "hands of"],
  ]),
]);

export const GRAMMAR_5 = chart("grammar-5", "Chapter 5 | Article and Conjunction", "Article or waw", [
  ...forms("g5", "", [
    ["regular", "הַמֶּלֶךְ", "the king"],
    ["before א", "הָאָב", "the father"],
    ["before ע", "הָעֶבֶד", "the servant"],
    ["before ר", "הָרֹאשׁ", "the head"],
    ["before ה", "הַהֵיכָל", "the palace"],
    ["before ח", "הַחֹדֶשׁ", "the month"],
    ["before qamets", "הֶהָרִים", "the mountains"],
    ["waw", "וְסוּס", "and a horse"],
    ["before ב מ פ", "וּבַיִת", "and a house"],
    ["before shewa", "וּדְבַר", "and the word of"],
    ["before hateph", "וַאֲנִי", "and I"],
    ["before the accent", "וָבֹהוּ", "and void"],
  ]),
]);

export const GRAMMAR_6 = chart("grammar-6", "Chapter 6 | Hebrew Prepositions", "Preposition", [
  ...forms("g6", "", [
    ["ב", "בְּסוּס", "in a horse"],
    ["ב with article", "בַּסּוּס", "in the horse"],
    ["ב before א", "בָּאָרֶץ", "in the land"],
    ["כ", "כְּסוּס", "like a horse"],
    ["כ with article", "כַּסּוּס", "like the horse"],
    ["ל", "לְסוּס", "to a horse"],
    ["ל with article", "לַסּוּס", "to the horse"],
    ["ל before א", "לָאָרֶץ", "to the land"],
    ["before shewa", "לִדְבַר", "to the word of"],
    ["before hateph", "בֶּאֱמֶת", "in truth"],
    ["מן", "מִסּוּס", "from a horse"],
    ["מן before a guttural", "מֵאִישׁ", "from a man"],
    ["מן with article", "מִן־הַסּוּס", "from the horse"],
  ]),
]);

export const GRAMMAR_7 = chart("grammar-7", "Chapter 7 | Hebrew Adjectives", "Adjective", [
  ...forms("g7", "", [
    ["masculine singular", "טוֹב", "good"],
    ["feminine singular", "טוֹבָה", "good"],
    ["masculine plural", "טוֹבִים", "good"],
    ["feminine plural", "טוֹבוֹת", "good"],
    ["attributive", "אִישׁ טוֹב", "a good man"],
    ["definite", "הָאִישׁ הַטּוֹב", "the good man"],
    ["predicate", "טוֹב הָאִישׁ", "the man is good"],
    ["substantive", "הַטּוֹב", "the good one"],
  ]),
]);

export const GRAMMAR_8 = chart(
  "grammar-8",
  "Chapter 8 | Personal pronouns",
  "Pronoun",
  forms("g8", "", [
    ["3ms", "הוּא", "he"],
    ["3fs", "הִיא", "she"],
    ["2ms", "אַתָּה", "you"],
    ["2fs", "אַתְּ", "you"],
    ["1cs", "אֲנִי", "I"],
    ["3mp", "הֵם", "they"],
    ["3fp", "הֵן", "they"],
    ["2mp", "אַתֶּם", "you"],
    ["2fp", "אַתֵּן", "you"],
    ["1cp", "אֲנַחְנוּ", "we"],
  ]),
);

export const GRAMMAR_8_MORE = chart("grammar-8-more", "Chapter 8 | Other pronouns", "Pronoun", [
  ...forms("g8b", "", [
    ["I long", "אָנֹכִי", "I"],
    ["they masculine", "הֵמָּה", "they"],
    ["they feminine", "הֵנָּה", "they"],
    ["this", "זֶה", "this"],
    ["this feminine", "זֹאת", "this"],
    ["these", "אֵלֶּה", "these"],
    ["that", "הַהוּא", "that"],
    ["that feminine", "הַהִיא", "that"],
  ]),
]);

const HIS = ["his", "her", "your", "your", "my", "their", "their", "your", "your", "our"];

export const GRAMMAR_9 = chart("grammar-9", "Chapter 9 | Pronominal Suffixes", "Suffix", [
  ...suffixes(
    "g9s",
    "singular",
    HIS.map((who) => `${who} horse`),
    ["סוּסוֹ", "סוּסָהּ", "סוּסְךָ", "סוּסֵךְ", "סוּסִי", "סוּסָם", "סוּסָן", "סוּסְכֶם", "סוּסְכֶן", "סוּסֵנוּ"],
  ),
  ...suffixes(
    "g9p",
    "plural",
    HIS.map((who) => `${who} horses`),
    ["סוּסָיו", "סוּסֶיהָ", "סוּסֶיךָ", "סוּסַיִךְ", "סוּסַי", "סוּסֵיהֶם", "סוּסֵיהֶן", "סוּסֵיכֶם", "סוּסֵיכֶן", "סוּסֵינוּ"],
  ),
  ...suffixes(
    "g9l",
    "ל",
    HIS.map((who) => `to ${who === "his" ? "him" : who === "her" ? "her" : who === "my" ? "me" : who === "their" ? "them" : who === "our" ? "us" : "you"}`),
    ["לוֹ", "לָהּ", "לְךָ", "לָךְ", "לִי", "לָהֶם", "לָהֶן", "לָכֶם", "לָכֶן", "לָנוּ"],
  ),
]);

export const GRAMMAR_10 = chart("grammar-10", "Chapter 10 | Construct Chain", "Construct", [
  ...forms("g10", "", [
    ["indefinite", "סוּס מֶלֶךְ", "a horse of a king"],
    ["definite", "סוּס הַמֶּלֶךְ", "the horse of the king"],
    ["plural", "סוּסֵי הַמֶּלֶךְ", "the horses of the king"],
    ["chain", "דְּבַר עֶבֶד הַמֶּלֶךְ", "the word of the servant of the king"],
    ["adjective", "סוּס הַמֶּלֶךְ הַטּוֹב", "the good horse of the king"],
    ["feminine", "תּוֹרַת מֹשֶׁה", "the law of Moses"],
    ["segholate", "מַלְכֵי הָאָרֶץ", "the kings of the land"],
  ]),
]);

export const GRAMMAR_11_MASC = chart(
  "grammar-11-masc",
  "Chapter 11 | Numbers with a masculine noun",
  "Number",
  forms("g11m", "", [
    ["1", "אֶחָד", "one"],
    ["2", "שְׁנַיִם", "two"],
    ["2c", "שְׁנֵי", "two of"],
    ["3", "שְׁלֹשָׁה", "three"],
    ["4", "אַרְבָּעָה", "four"],
    ["5", "חֲמִשָּׁה", "five"],
    ["6", "שִׁשָּׁה", "six"],
    ["7", "שִׁבְעָה", "seven"],
    ["8", "שְׁמֹנָה", "eight"],
    ["9", "תִּשְׁעָה", "nine"],
    ["10", "עֲשָׂרָה", "ten"],
  ]),
);

export const GRAMMAR_11_FEM = chart(
  "grammar-11-fem",
  "Chapter 11 | Numbers with a feminine noun",
  "Number",
  forms("g11f", "", [
    ["1", "אַחַת", "one"],
    ["2", "שְׁתַּיִם", "two"],
    ["2c", "שְׁתֵּי", "two of"],
    ["3", "שָׁלֹשׁ", "three"],
    ["4", "אַרְבַּע", "four"],
    ["5", "חָמֵשׁ", "five"],
    ["6", "שֵׁשׁ", "six"],
    ["7", "שֶׁבַע", "seven"],
    ["8", "שְׁמֹנֶה", "eight"],
    ["9", "תֵּשַׁע", "nine"],
    ["10", "עֶשֶׂר", "ten"],
  ]),
);

export const GRAMMAR_11_ORD = chart(
  "grammar-11-ord",
  "Chapter 11 | Ordinal numbers",
  "Ordinal",
  forms("g11o", "", [
    ["1", "רִאשׁוֹן", "first"],
    ["2", "שֵׁנִי", "second"],
    ["3", "שְׁלִישִׁי", "third"],
    ["4", "רְבִיעִי", "fourth"],
    ["5", "חֲמִישִׁי", "fifth"],
    ["6", "שִׁשִּׁי", "sixth"],
    ["7", "שְׁבִיעִי", "seventh"],
    ["8", "שְׁמִינִי", "eighth"],
    ["9", "תְּשִׁיעִי", "ninth"],
    ["10", "עֲשִׂירִי", "tenth"],
  ]),
);

export const GRAMMAR_12_STEMS = chart("grammar-12-stems", "Chapter 12 | The seven stems", "Stem", [
  ...forms("g12s", "", [
    ["Qal", "קָטַל", "he killed"],
    ["Niphal", "נִקְטַל", "he was killed"],
    ["Piel", "קִטֵּל", "he slaughtered"],
    ["Pual", "קֻטַּל", "he was slaughtered"],
    ["Hiphil", "הִקְטִיל", "he caused to kill"],
    ["Hophal", "הָקְטַל", "he was made to kill"],
    ["Hithpael", "הִתְקַטֵּל", "he killed himself"],
  ]),
]);

export const GRAMMAR_12_QAL = chart("grammar-12-qal", "Chapter 12 | Qal conjugations", "Qal", [
  ...forms("g12q", "", [
    ["perfect", "קָטַל", "he killed"],
    ["imperfect", "יִקְטֹל", "he will kill"],
    ["imperative", "קְטֹל", "kill"],
    ["infinitive construct", "קְטֹל", "to kill"],
    ["infinitive absolute", "קָטוֹל", "killing"],
    ["participle", "קֹטֵל", "killing"],
  ]),
]);

export const GRAMMAR_14 = chart("grammar-14", "Chapter 14 | Qal Perfect | Weak Verb", "Qal perfect", [
  ...weak("g14a", "III-א", "found", ["מָצָא", "מָצְאָה", "מָצָאתָ", "מָצָאתְ", "מָצָאתִי", "מָצְאוּ", "מְצָאתֶם", "מְצָאתֶן", "מָצָאנוּ"]),
  ...weak("g14h", "III-ה", "built", ["בָּנָה", "בָּנְתָה", "בָּנִיתָ", "בָּנִיתְ", "בָּנִיתִי", "בָּנוּ", "בְּנִיתֶם", "בְּנִיתֶן", "בָּנִינוּ"]),
  ...weak("g14g", "I-guttural", "stood", ["עָמַד", "עָמְדָה", "עָמַדְתָּ", "עָמַדְתְּ", "עָמַדְתִּי", "עָמְדוּ", "עֲמַדְתֶּם", "עֲמַדְתֶּן", "עָמַדְנוּ"]),
  ...weak("g14b", "II-guttural", "chose", ["בָּחַר", "בָּחֲרָה", "בָּחַרְתָּ", "בָּחַרְתְּ", "בָּחַרְתִּי", "בָּחֲרוּ", "בְּחַרְתֶּם", "בְּחַרְתֶּן", "בָּחַרְנוּ"]),
  ...weak("g14c", "III-guttural", "sent", ["שָׁלַח", "שָׁלְחָה", "שָׁלַחְתָּ", "שָׁלַחְתְּ", "שָׁלַחְתִּי", "שָׁלְחוּ", "שְׁלַחְתֶּם", "שְׁלַחְתֶּן", "שָׁלַחְנוּ"]),
  ...weak("g14n", "I-נ", "fell", ["נָפַל", "נָפְלָה", "נָפַלְתָּ", "נָפַלְתְּ", "נָפַלְתִּי", "נָפְלוּ", "נְפַלְתֶּם", "נְפַלְתֶּן", "נָפַלְנוּ"]),
  ...weak("g14y", "I-י", "sat", ["יָשַׁב", "יָשְׁבָה", "יָשַׁבְתָּ", "יָשַׁבְתְּ", "יָשַׁבְתִּי", "יָשְׁבוּ", "יְשַׁבְתֶּם", "יְשַׁבְתֶּן", "יָשַׁבְנוּ"]),
  ...weak("g14w", "hollow", "arose", ["קָם", "קָמָה", "קַמְתָּ", "קַמְתְּ", "קַמְתִּי", "קָמוּ", "קַמְתֶּם", "קַמְתֶּן", "קַמְנוּ"]),
  ...weak("g14d", "geminate", "surrounded", ["סָבַב", "סָבְבָה", "סַבּוֹתָ", "סַבּוֹתְ", "סַבּוֹתִי", "סָבְבוּ", "סַבּוֹתֶם", "סַבּוֹתֶן", "סַבּוֹנוּ"]),
]);

export const GRAMMAR_3_TO_14: { heading: string; sets: GrammarSet[]; exercises: GrammarSet }[] = [
  { heading: "Chapter 3 | Syllabification and Pronunciation", sets: [GRAMMAR_3], exercises: GRAMMAR_3_EXERCISES },
  { heading: "Chapter 4 | Hebrew Nouns", sets: [GRAMMAR_4], exercises: GRAMMAR_4_EXERCISES },
  { heading: "Chapter 5 | Article and Conjunction", sets: [GRAMMAR_5], exercises: GRAMMAR_5_EXERCISES },
  { heading: "Chapter 6 | Hebrew Prepositions", sets: [GRAMMAR_6], exercises: GRAMMAR_6_EXERCISES },
  { heading: "Chapter 7 | Hebrew Adjectives", sets: [GRAMMAR_7], exercises: GRAMMAR_7_EXERCISES },
  { heading: "Chapter 8 | Hebrew Pronouns", sets: [GRAMMAR_8, GRAMMAR_8_MORE], exercises: GRAMMAR_8_EXERCISES },
  { heading: "Chapter 9 | Pronominal Suffixes", sets: [GRAMMAR_9], exercises: GRAMMAR_9_EXERCISES },
  { heading: "Chapter 10 | Construct Chain", sets: [GRAMMAR_10], exercises: GRAMMAR_10_EXERCISES },
  { heading: "Chapter 11 | Hebrew Numbers", sets: [GRAMMAR_11_MASC, GRAMMAR_11_FEM, GRAMMAR_11_ORD], exercises: GRAMMAR_11_EXERCISES },
  { heading: "Chapter 12 | Introduction to Verbs", sets: [GRAMMAR_12_STEMS, GRAMMAR_12_QAL], exercises: GRAMMAR_12_EXERCISES },
  { heading: "Chapter 13 | Qal Perfect | Strong Verb", sets: [GRAMMAR_SET_13], exercises: GRAMMAR_13_EXERCISES },
  { heading: "Chapter 14 | Qal Perfect | Weak Verb", sets: [GRAMMAR_14], exercises: GRAMMAR_14_EXERCISES },
];
