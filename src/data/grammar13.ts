export type GrammarForm = {
  id: string;
  who: string;
  he: string;
  gloss: string;
  say: string;
  sentence: { text: string; mark?: boolean }[];
  sentenceEn: string;
  sentenceSay: string;
  ref?: string;
};

export type GrammarSet = {
  id: string;
  title: string;
  label?: string;
  forms: GrammarForm[];
};

export const GRAMMAR_13: GrammarForm[] = [
  {
    id: "g13-3ms",
    who: "3ms",
    he: "קָטַל",
    gloss: "he killed",
    say: "קָטַל",
    sentence: [{ text: "הַמֶּלֶךְ " }, { text: "קָטַל", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "The king killed the enemy.",
    sentenceSay: "הַמֶּלֶךְ קָטַל אֶת־הָאֹיֵב",
  },
  {
    id: "g13-3fs",
    who: "3fs",
    he: "קָֽטְלָה",
    gloss: "she killed",
    say: "קָטְלָה",
    sentence: [{ text: "הָאִשָּׁה " }, { text: "קָֽטְלָה", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "The woman killed the enemy.",
    sentenceSay: "הָאִשָּׁה קָטְלָה אֶת־הָאֹיֵב",
  },
  {
    id: "g13-2ms",
    who: "2ms",
    he: "קָטַ֫לְתָּ",
    gloss: "you killed",
    say: "קָטַלתָּ",
    sentence: [{ text: "אַתָּה " }, { text: "קָטַ֫לְתָּ", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "You killed the enemy.",
    sentenceSay: "אַתָּה קָטַלתָּ אֶת־הָאֹיֵב",
  },
  {
    id: "g13-2fs",
    who: "2fs",
    he: "קָטַלְתְּ",
    gloss: "you killed",
    say: "קָטַלתּ",
    sentence: [{ text: "אַתְּ " }, { text: "קָטַלְתְּ", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "You killed the enemy.",
    sentenceSay: "אַתּ קָטַלתּ אֶת־הָאֹיֵב",
  },
  {
    id: "g13-1cs",
    who: "1cs",
    he: "קָטַ֫לְתִּי",
    gloss: "I killed",
    say: "קָטַלתִּי",
    sentence: [{ text: "אֲנִי " }, { text: "קָטַ֫לְתִּי", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "I killed the enemy.",
    sentenceSay: "אֲנִי קָטַלתִּי אֶת־הָאֹיֵב",
  },
  {
    id: "g13-3cp",
    who: "3cp",
    he: "קָֽטְלוּ",
    gloss: "they killed",
    say: "קָטְלוּ",
    sentence: [{ text: "הָאֲנָשִׁים " }, { text: "קָֽטְלוּ", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "The men killed the enemy.",
    sentenceSay: "הָאֲנָשִׁים קָטְלוּ אֶת־הָאֹיֵב",
  },
  {
    id: "g13-2mp",
    who: "2mp",
    he: "קְטַלְתֶּם",
    gloss: "you killed",
    say: "קְטַלתֶּם",
    sentence: [{ text: "אַתֶּם " }, { text: "קְטַלְתֶּם", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "You killed the enemy.",
    sentenceSay: "אַתֶּם קְטַלתֶּם אֶת־הָאֹיֵב",
  },
  {
    id: "g13-2fp",
    who: "2fp",
    he: "קְטַלְתֶּן",
    gloss: "you killed",
    say: "קְטַלתֶּן",
    sentence: [{ text: "אַתֵּן " }, { text: "קְטַלְתֶּן", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "You killed the enemy.",
    sentenceSay: "אַתֵּן קְטַלתֶּן אֶת־הָאֹיֵב",
  },
  {
    id: "g13-1cp",
    who: "1cp",
    he: "קָטַ֫לְנוּ",
    gloss: "we killed",
    say: "קָטַלנוּ",
    sentence: [{ text: "אֲנַחְנוּ " }, { text: "קָטַ֫לְנוּ", mark: true }, { text: " אֶת־הָאֹיֵב" }],
    sentenceEn: "We killed the enemy.",
    sentenceSay: "אֲנַחנוּ קָטַלנוּ אֶת־הָאֹיֵב",
  },
];

export const GRAMMAR_SET_13: GrammarSet = {
  id: "grammar-13",
  title: "Chapter 13 | Qal Perfect | Strong Verb",
  forms: GRAMMAR_13,
};
