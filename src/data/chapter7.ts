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
    id: `ch7-${id}`,
    he,
    gloss,
    gender: "",
    image: id === "qodesh" || id === "hay" ? `/vocab/cards/ch7-${id}.jpg` : id === "raah" || id === "zar" ? `/vocab/ch7-${id}.jpg` : `/vocab/watercolor/ch7-${id}.jpg`,
    phrase: parts,
    phraseEn,
    phraseSay,
    ref,
  };
}

const m = (text: string): PhrasePart => ({ text, mark: true });
const t = (text: string): PhrasePart => ({ text });

export const CHAPTER_7: VocabWord[] = [
  word("qodesh", "קֹדֶשׁ", "holiness, holy thing (m)", [{ text: "אַדְמַת־" }, { text: "קֹדֶשׁ", mark: true }, { text: " הוּא" }], "it is holy ground", "אַדְמַת־קֹדֶשׁ הוּא", "Exod 3:5"),
  word("raah", "רָעָה", "evil, disaster (f)", [{ text: "רָעָה", mark: true }, { text: " גְדוֹלָה" }], "a great disaster", "רָעָה גְדוֹלָה", "Jonah 4:1"),
  word("gadol", "גָּדוֹל", "great, large", [t("אִישׁ "), m("גָּדוֹל")], "a great man", "אִישׁ גָּדוֹל", "2 Kgs 5:1"),
  word("zaqen", "זָקֵן", "old; an elder", [{ text: "וַאדֹנִי " }, { text: "זָקֵן", mark: true }], "and my lord is old", "וַאדֹנִי זָקֵן", "Gen 18:12"),
  word("zar", "זָר", "foreign, strange", [{ text: "יְהַלֶּלְךָ " }, { text: "זָר", mark: true }], "a stranger will praise you", "יְהַלֶּלְךָ זָר", "Prov 27:2"),
  word("hay", "חַי", "living, alive. Feminine חַיָּה. Plural חַיִּים", [t("נֶפֶשׁ "), m("חַיָּה")], "a living creature", "נֶפֶשׁ חַיָּה", "Gen 1:20"),
  word("chakham", "חָכָם", "wise", [{ text: "אִישׁ נָבוֹן וְ" }, { text: "חָכָם", mark: true }], "a discerning and wise man", "אִישׁ נָבוֹן וְחָכָם", "Gen 41:33"),
  word("tov", "טוֹב", "good", [t("כִּי־"), m("טוֹב")], "that it was good", "כִּי־טוֹב", "Gen 1:4"),
  word("yashar", "יָשָׁר", "upright, straight", [{ text: "תָּם וְ" }, { text: "יָשָׁר", mark: true }], "blameless and upright", "תָּם וְיָשָׁר", "Job 1:1"),
  word("meat", "מְעַט", "little, few", [{ text: "מְעַט", mark: true }, { text: "־מַיִם" }], "a little water", "מְעַט־מַיִם", "Gen 18:4"),
  word("tzaddiq", "צַדִּיק", "righteous", [{ text: "צַדִּיק", mark: true }, { text: " עִם־רָשָׁע" }], "a righteous one with the wicked", "צַדִּיק עִם־רָשָׁע", "Gen 18:23"),
  word("qadosh", "קָדוֹשׁ", "holy", [{ text: "קָדוֹשׁ", mark: true }, { text: " אָנִי" }], "I am holy", "קָדוֹשׁ אָנִי", "Lev 11:44"),
  word("qaton", "קָטֹן", "small, young. Also קָטָן", [t("הַ"), m("קָּטֹן")], "the younger", "הַקָּטֹן", "Gen 42:13"),
  word("qarov", "קָרוֹב", "near", [{ text: "כִּי־" }, { text: "קָרוֹב", mark: true }], "for it is near", "כִּי־קָרוֹב", "Deut 30:14"),
  word("rav", "רַב", "many, great. Feminine רַבָּה", [{ text: "רַב", mark: true }, { text: " וְעָצוּם" }], "numerous and mighty", "רַב וְעָצוּם", "Exod 1:9"),
  word("rachoq", "רָחוֹק", "far", [{ text: "מֵ" }, { text: "רָחוֹק", mark: true }], "from afar", "מֵרָחוֹק", "Deut 28:49"),
  word("ra", "רַע", "bad, evil. Feminine רָעָה", [{ text: "הַדָּבָר " }, { text: "הָרָע", mark: true }], "the evil thing", "הַדָּבָר הָרָע", "Deut 17:5"),
  word("rasha", "רָשָׁע", "wicked", [{ text: "הָרְשָׁעִים", mark: true }], "the wicked", "הָרְשָׁעִים", "Ps 1:4"),
  word("meod", "מְאֹד", "very", [t("טוֹב "), m("מְאֹד")], "very good", "טוֹב מְאֹד", "Gen 1:31"),
];
