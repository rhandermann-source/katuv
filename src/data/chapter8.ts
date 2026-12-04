import type { PhrasePart, VocabWord } from "@/data/chapter3";

function word(
  id: string,
  he: string,
  gloss: string,
  parts: PhrasePart[],
  phraseEn: string,
  phraseSay: string,
  ref: string,
): VocabWord {
  return {
    id: `ch8-${id}`,
    he,
    gloss,
    gender: "",
    image: `/vocab/watercolor/ch8-${id}.${new Set(["anachnu", "ani", "anokhi", "asher", "at", "attah", "attem", "ekh", "elleh", "gam", "ha", "hem", "hi", "hu", "ki", "mah", "mi", "zeh", "zot"]).has(id) ? "png" : "jpg"}`,
    phrase: parts,
    phraseEn,
    phraseSay,
    ref,
  };
}

const m = (text: string): PhrasePart => ({ text, mark: true });
const t = (text: string): PhrasePart => ({ text });

export const CHAPTER_8: VocabWord[] = [
  word("anachnu", "אֲנַחְנוּ", "we", [{ text: "אֲנָחְנוּ", mark: true }], "we", "אֲנָחְנוּ", "Gen 13:8"),
  word("ani", "אֲנִי", "I", [{ text: "אֲנִי", mark: true }, { text: " בִּנְךָ" }], "I am your son", "אֲנִי בִּנְךָ", "Gen 27:32"),
  word("anokhi", "אָנֹכִי", "I", [m("אָנֹכִי")], "I", "אָנֹכִי", "Gen 15:1"),
  word("attah", "אַתָּה", "you (ms)", [{ text: "אָתָּה", mark: true }], "you", "אָתָּה", "Gen 3:11"),
  word("at", "אַתְּ", "you (fs)", [{ text: "אָתְּ", mark: true }], "you", "אָתְּ", "Gen 12:11"),
  word("attem", "אַתֶּם", "you (mp). Feminine אַתֵּנָה", [m("אַתֶּם")], "you", "אַתֶּם", "Gen 42:9"),
  word("hu", "הוּא", "he, it, that", [m("הוּא")], "he", "הוּא", "Gen 2:11"),
  word("hi", "הִיא", "she, it, that. In the Pentateuch: הִוא", [{ text: "וְ" }, { text: "הִיא", mark: true }, { text: "־גַם" }], "and she also", "וְהִיא־גַם", "Gen 20:5"),
  word("hem", "הֵם", "they, those (mp). Also הֵמָּה. Feminine הֵן, הֵנָּה", [m("הֵם")], "they", "הֵם", "Gen 3:7"),
  word("elleh", "אֵלֶּה", "these", [m("אֵלֶּה")], "these", "אֵלֶּה", "Gen 2:4"),
  word("zot", "זֹאת", "this (fs)", [m("זֹאת")], "this", "זֹאת", "Gen 2:23"),
  word("zeh", "זֶה", "this (ms)", [m("זֶה")], "this", "זֶה", "Gen 5:1"),
  word("ha", "הֲ", "question", [m("הֲ"), t("שֹׁמֵר אָחִי")], "am I my brother's keeper?", "הֲשֹׁמֵר אָחִי", "Gen 4:9"),
  word("lamah", "לָמָּה", "why", [m("לָמָּה")], "why", "לָמָּה", "Gen 4:6"),
  word("mah", "מָה", "what", [m("מַה־"), t("זֹּאת")], "what is this", "מַה־זֹּאת", "Gen 3:13"),
  word("maddua", "מַדּוּעַ", "why", [m("מַדּוּעַ")], "why", "מַדּוּעַ", "Exod 2:18"),
  word("mi", "מִי", "who", [m("מִי")], "who", "מִי", "Gen 24:65"),
  word("acher", "אַחֵר", "other, another", [{ text: "לְאִישׁ " }, { text: "אַחֵר", mark: true }], "another man", "לְאִישׁ אַחֵר", "1 Sam 10:6"),
  word("asher", "אֲשֶׁר", "who, which, that", [t("הָעֵץ "), m("אֲשֶׁר")], "the tree which", "הָעֵץ אֲשֶׁר", "Gen 3:3"),
  word("ki", "כִּי", "that, because", [m("כִּי־"), t("טוֹב")], "that it was good", "כִּי־טוֹב", "Gen 1:4"),
];
