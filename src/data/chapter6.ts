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
    id: `ch6-${id}`,
    he,
    gloss,
    gender: "",
    image: `/vocab/watercolor/ch6-${id}.${new Set(["ad", "lemaan"]).has(id) ? "png" : "jpg"}`,
    phrase: parts,
    phraseEn,
    phraseSay,
    ref,
  };
}

const m = (text: string): PhrasePart => ({ text, mark: true });
const t = (text: string): PhrasePart => ({ text });

export const CHAPTER_6: VocabWord[] = [
  word("acharei", "אַחֲרֵי", "after, behind. Also אַחַר", [{ text: "אַחֲרֵי", mark: true }, { text: " מוֹת" }], "after the death", "אַחֲרֵי מוֹת", "Josh 1:1"),
  word("el", "אֶל־", "to, toward, into", [{ text: "אֶל־", mark: true }, { text: "הָאָרֶץ" }], "to the land", "אֶל־הָאָרֶץ", "Gen 12:1"),
  word("et", "אֵת", "with, beside. With a suffix: אִתּוֹ", [{ text: "אִתּוֹ", mark: true }], "with him", "אִתּוֹ", "Gen 39:3"),
  word("be", "בְּ", "in, at, with, by", [{ text: "בַּבַּיִת", mark: true }], "in the house", "בַּבַּיִת", "Gen 39:5"),
  word("bein", "בֵּין", "between", [{ text: "בֵּין", mark: true }, { text: " הַמַּיִם" }], "between the waters", "בֵּין הַמַּיִם", "Gen 1:7"),
  word("betokh", "בְּתוֹךְ", "in the midst of", [{ text: "בְּתוֹךְ", mark: true }, { text: " הַגָּן" }], "in the midst of the garden", "בְּתוֹךְ הַגָּן", "Gen 2:9"),
  word("ke", "כְּ", "as, like, according to", [{ text: "כְּ", mark: true }, { text: "אִישׁ מִלְחָמוֹת" }], "like a man of wars", "כְּאִישׁ מִלְחָמוֹת", "Isa 42:13"),
  word("le", "לְ", "to, toward, for", [{ text: "לְ", mark: true }, { text: "אָבִיךָ" }], "for your father", "לְאָבִיךָ", "Gen 27:9"),
  word("lemaan", "לְמַעַן", "for the sake of, on account of, so that", [{ text: "לְמַעַן", mark: true }, { text: " שְׁמוֹ" }], "for the sake of his name", "לְמַעַן שְׁמוֹ", "Ps 23:3"),
  word("lifnei", "לִפְנֵי", "before, in front of", [{ text: "לִפְנֵי", mark: true }, { text: " יְהוהָ" }], "before the LORD", "לִפְנֵי יְהוהָ", "Gen 18:22"),
  word("min", "מִן", "from, out of. Also מֵ־ and מִ־", [{ text: "מִן־", mark: true }, { text: "הָאָרֶץ" }], "from the land", "מִן־הָאָרֶץ", "Gen 2:6"),
  word("meal", "מַעַל", "above, on top of", [{ text: "מֵעַל", mark: true }, { text: " הָאָרֶץ" }], "above the earth", "מֵעַל הָאָרֶץ", "Gen 7:17"),
  word("ever", "עֵבֶר", "other side, bank", [{ text: "בְּ" }, { text: "עֵבֶר", mark: true }, { text: " הַיַּרְדֵּן" }], "beyond the Jordan", "בְּעֵבֶר הַיַּרְדֵּן", "Deut 1:1"),
  word("ad", "עַד", "until, as far as", [{ text: "עַד־", mark: true }, { text: "הַיּוֹם" }], "until this day", "עַד־הַיּוֹם", "Gen 19:38"),
  word("al", "עַל", "on, upon, over, against", [{ text: "עַל־", mark: true }, { text: "הַמִּזְבֵּחַ" }], "on the altar", "עַל־הַמִּזְבֵּחַ", "Gen 22:9"),
  word("im", "עִם", "with, together with", [{ text: "עִמּוֹ", mark: true }], "with him", "עִמּוֹ", "Gen 13:1"),
  word("tachat", "תַּחַת", "under, instead of", [{ text: "תַּחַת", mark: true }, { text: " הָעֵץ" }], "under the tree", "תַּחַת הָעֵץ", "Gen 18:4"),
  word("kol", "כֹּל", "all, each, every. Construct כָּל", [{ text: "כָל־", mark: true }, { text: "הָאָרֶץ" }], "all the earth", "כָל־הָאָרֶץ", "Gen 9:19"),
  word("tavekh", "תָּוֶךְ", "middle, center", [{ text: "בְּ" }, { text: "תוֹךְ", mark: true }, { text: " הַיָּם" }], "in the midst of the sea", "בְּתוֹךְ הַיָּם", "Exod 14:22"),
];
