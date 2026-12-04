/** Gloss beside each verb is the STEP Bible brief lexicon (TBESH, CC BY 4.0): the head gloss, then that stem's sense. */
export type StemSentence = {
  id: string;
  parts: { text: string; mark?: boolean }[];
  en: string;
  ref: string;
  lex: { he: string; gloss: string }[];
};

/** Hiphil lines with a little of the verse around them. English is the King James wording. */
export const HIPHIL_SENTENCES: StemSentence[] = [
  {
    id: "hi-1",
    ref: "Gen 1:4",
    en: "And God saw the light, that it was good: and God divided the light from the darkness.",
    lex: [{ he: "בָּדַל", gloss: "to separate; Hi. to divide, separate" }],
    parts: [
      { text: "וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב " },
      { text: "וַיַּבְדֵּל", mark: true },
      { text: " אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ" },
    ],
  },
  {
    id: "hi-2",
    ref: "Gen 2:19",
    en: "and brought them unto Adam to see what he would call them.",
    lex: [{ he: "בּוֹא", gloss: "to come (in); Hi. to lead in" }],
    parts: [
      { text: "וַיָּבֵא", mark: true },
      { text: " אֶל־הָאָדָם לִרְאוֹת מַה־יִּקְרָא־לוֹ" },
    ],
  },
  {
    id: "hi-3",
    ref: "Gen 2:22",
    en: "And the rib, which the LORD God had taken from man, made he a woman, and brought her unto the man.",
    lex: [{ he: "בּוֹא", gloss: "to come (in); Hi. to lead in" }],
    parts: [
      { text: "וַיִּבֶן יהוה אֱלֹהִים אֶת־הַצֵּלָע אֲשֶׁר־לָקַח מִן־הָאָדָם לְאִשָּׁה " },
      { text: "וַיְבִאֶהָ", mark: true },
      { text: " אֶל־הָאָדָם" },
    ],
  },
  {
    id: "hi-4",
    ref: "Gen 3:11",
    en: "Who told thee that thou wast naked?",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "מִי " },
      { text: "הִגִּיד", mark: true },
      { text: " לְךָ כִּי עֵירֹם אָתָּה" },
    ],
  },
  {
    id: "hi-5",
    ref: "Gen 15:6",
    en: "And he believed in the LORD; and he counted it to him for righteousness.",
    lex: [{ he: "אָמַן", gloss: "be faithful; Hi. to stand firm" }],
    parts: [
      { text: "וְהֶאֱמִן", mark: true },
      { text: " בַּיהוה וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה" },
    ],
  },
  {
    id: "hi-6",
    ref: "Gen 29:12",
    en: "And Jacob told Rachel that he was her father's brother, and that he was Rebekah's son.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "וַיַּגֵּד", mark: true },
      { text: " יַעֲקֹב לְרָחֵל כִּי אֲחִי אָבִיהָ הוּא וְכִי בֶן־רִבְקָה הוּא" },
    ],
  },
  {
    id: "hi-7",
    ref: "Gen 29:35",
    en: "and she said, Now will I praise the LORD: therefore she called his name Judah.",
    lex: [{ he: "יָדָה", gloss: "to give thanks; Hi. to give thanks, laud" }],
    parts: [
      { text: "וַתֹּאמֶר הַפַּעַם " },
      { text: "אוֹדֶה", mark: true },
      { text: " אֶת־יהוה עַל־כֵּן קָרְאָה שְׁמוֹ יְהוּדָה" },
    ],
  },
  {
    id: "hi-8",
    ref: "Gen 37:5",
    en: "And Joseph dreamed a dream, and he told it his brethren.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "וַיַּחֲלֹם יוֹסֵף חֲלוֹם " },
      { text: "וַיַּגֵּד", mark: true },
      { text: " לְאֶחָיו" },
    ],
  },
  {
    id: "hi-9",
    ref: "Exod 14:21",
    en: "and the LORD caused the sea to go back by a strong east wind.",
    lex: [{ he: "הָלַךְ", gloss: "to go; Hi. to lead, bring" }],
    parts: [
      { text: "וַיּוֹלֶךְ", mark: true },
      { text: " יהוה אֶת־הַיָּם בְּרוּחַ קָדִים עַזָּה" },
    ],
  },
  {
    id: "hi-10",
    ref: "Ps 118:1",
    en: "O give thanks unto the LORD; for he is good: because his mercy endureth for ever.",
    lex: [{ he: "יָדָה", gloss: "to give thanks; Hi. to give thanks, laud" }],
    parts: [
      { text: "הוֹדוּ", mark: true },
      { text: " לַיהוה כִּי טוֹב כִּי לְעוֹלָם חַסְדּוֹ" },
    ],
  },
  {
    id: "hi-11",
    ref: "Exod 14:31",
    en: "and the people feared the LORD, and believed the LORD, and his servant Moses.",
    lex: [{ he: "אָמַן", gloss: "be faithful; Hi. to stand firm" }],
    parts: [
      { text: "וַיִּירְאוּ הָעָם אֶת־יהוה " },
      { text: "וַיַּאֲמִינוּ", mark: true },
      { text: " בַּיהוה וּבְמֹשֶׁה עַבְדּוֹ" },
    ],
  },
  {
    id: "hi-12",
    ref: "Gen 39:3",
    en: "And his master saw that the LORD was with him, and that the LORD made all that he did to prosper in his hand.",
    lex: [{ he: "צָלַח", gloss: "to prosper; Hi. to make prosperous" }],
    parts: [
      { text: "וַיַּרְא אֲדֹנָיו כִּי יהוה אִתּוֹ וְכֹל אֲשֶׁר־הוּא עֹשֶׂה יהוה " },
      { text: "מַצְלִיחַ", mark: true },
      { text: " בְּיָדוֹ" },
    ],
  },
  {
    id: "hi-13",
    ref: "Gen 45:26",
    en: "And told him, saying, Joseph is yet alive.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "וַיַּגִּדוּ", mark: true },
      { text: " לוֹ לֵאמֹר עוֹד יוֹסֵף חַי" },
    ],
  },
  {
    id: "hi-14",
    ref: "Gen 47:1",
    en: "Then Joseph came and told Pharaoh.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "וַיָּבֹא יוֹסֵף " },
      { text: "וַיַּגֵּד", mark: true },
      { text: " לְפַרְעֹה" },
    ],
  },
  {
    id: "hi-15",
    ref: "Gen 24:28",
    en: "And the damsel ran, and told them of her mother's house these things.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "וַתָּרָץ הַנַּעֲרָ " },
      { text: "וַתַּגֵּד", mark: true },
      { text: " לְבֵית אִמָּהּ כַּדְּבָרִים הָאֵלֶּה" },
    ],
  },
  {
    id: "hi-16",
    ref: "Gen 48:11",
    en: "and, lo, God hath shewed me also thy seed.",
    lex: [{ he: "רָאָה", gloss: "to see; Hi. to show" }],
    parts: [
      { text: "וְהִנֵּה " },
      { text: "הֶרְאָה", mark: true },
      { text: " אֹתִי אֱלֹהִים גַּם אֶת־זַרְעֶךָ" },
    ],
  },
  {
    id: "hi-17",
    ref: "Exod 4:1",
    en: "But, behold, they will not believe me, nor hearken unto my voice.",
    lex: [{ he: "אָמַן", gloss: "be faithful; Hi. to stand firm" }],
    parts: [
      { text: "וְהֵן לֹא־" },
      { text: "יַאֲמִינוּ", mark: true },
      { text: " לִי וְלֹא יִשְׁמְעוּ בְּקֹלִי" },
    ],
  },
  {
    id: "hi-18",
    ref: "Exod 4:5",
    en: "That they may believe that the LORD God of their fathers hath appeared unto thee.",
    lex: [{ he: "אָמַן", gloss: "be faithful; Hi. to stand firm" }],
    parts: [
      { text: "לְמַעַן " },
      { text: "יַאֲמִינוּ", mark: true },
      { text: " כִּי נִרְאָה אֵלֶיךָ יהוה אֱלֹהֵי אֲבֹתָם" },
    ],
  },
  {
    id: "hi-19",
    ref: "Josh 1:8",
    en: "for then thou shalt make thy way prosperous, and then thou shalt have good success.",
    lex: [
      { he: "צָלַח", gloss: "to prosper; Hi. to make prosperous" },
      { he: "שָׂכַל", gloss: "be prudent; Hi. to look at or upon, have insight" },
    ],
    parts: [
      { text: "כִּי אָז " },
      { text: "תַּצְלִיחַ", mark: true },
      { text: " אֶת־דְּרָכֶךָ וְאָז " },
      { text: "תַּשְׂכִּיל", mark: true },
    ],
  },
  {
    id: "hi-20",
    ref: "Gen 41:25",
    en: "What God is about to do he sheweth unto Pharaoh.",
    lex: [{ he: "נָגַד", gloss: "to tell; Hi. to tell, declare" }],
    parts: [
      { text: "אֵת אֲשֶׁר הָאֱלֹהִים עֹשֶׂה " },
      { text: "הִגִּיד", mark: true },
      { text: " לְפַרְעֹה" },
    ],
  },
  {
    id: "hi-21",
    ref: "Gen 1:17",
    en: "to give light upon the earth.",
    lex: [{ he: "אוֹר", gloss: "to light; Hi. to give light, shine" }],
    parts: [
      { text: "לְהָאִיר", mark: true },
      { text: " עַל־הָאָרֶץ" },
    ],
  },
  {
    id: "hi-22",
    ref: "Gen 2:5",
    en: "the LORD God had not caused it to rain upon the earth.",
    lex: [{ he: "מָטַר", gloss: "to rain; Hi. to rain, send rain" }],
    parts: [
      { text: "לֹא " },
      { text: "הִמְטִיר", mark: true },
      { text: " יהוה אֱלֹהִים עַל־הָאָרֶץ" },
    ],
  },
  {
    id: "hi-23",
    ref: "Gen 2:6",
    en: "and watered the whole face of the ground.",
    lex: [{ he: "שָׁקָה", gloss: "to water; Hi. to water, irrigate" }],
    parts: [
      { text: "וְהִשְׁקָה", mark: true },
      { text: " אֶת־כָּל־פְּנֵי־הָאֲדָמָה" },
    ],
  },
  {
    id: "hi-24",
    ref: "Gen 2:9",
    en: "And out of the ground made the LORD God to grow.",
    lex: [{ he: "צָמַח", gloss: "to spring; Hi. to cause to grow" }],
    parts: [
      { text: "וַיַּצְמַח", mark: true },
      { text: " יהוה אֱלֹהִים מִן־הָאֲדָמָה" },
    ],
  },
  {
    id: "hi-25",
    ref: "Gen 2:15",
    en: "and put him into the garden of Eden.",
    lex: [{ he: "נוּחַ", gloss: "to rest; Hi. to cause to rest" }],
    parts: [
      { text: "וַיַּנִּחֵהוּ", mark: true },
      { text: " בְגַן־עֵדֶן" },
    ],
  },
  {
    id: "hi-26",
    ref: "Gen 2:21",
    en: "And the LORD God caused a deep sleep to fall upon Adam.",
    lex: [{ he: "נָפַל", gloss: "to fall; Hi. to cause to fall" }],
    parts: [
      { text: "וַיַּפֵּל", mark: true },
      { text: " יהוה אֱלֹהִים תַּרְדֵּמָה עַל־הָאָדָם" },
    ],
  },
  {
    id: "hi-27",
    ref: "Gen 3:13",
    en: "The serpent beguiled me, and I did eat.",
    lex: [{ he: "נָשָׁא", gloss: "to deceive; Hi. to beguile, deceive" }],
    parts: [
      { text: "הַנָּחָשׁ " },
      { text: "הִשִּׁיאַנִי", mark: true },
      { text: " וָאֹכֵל" },
    ],
  },
  {
    id: "hi-28",
    ref: "Gen 3:21",
    en: "coats of skins, and clothed them.",
    lex: [{ he: "לָבַשׁ", gloss: "to clothe; Hi. to clothe, array with" }],
    parts: [
      { text: "כָּתְנוֹת עוֹר " },
      { text: "וַיַּלְבִּשֵׁם", mark: true },
    ],
  },
  {
    id: "hi-29",
    ref: "Gen 3:24",
    en: "and he placed at the east of the garden of Eden Cherubims.",
    lex: [{ he: "שָׁכַן", gloss: "to dwell; Hi. to lay, place" }],
    parts: [
      { text: "וַיַּשְׁכֵּן", mark: true },
      { text: " מִקֶּדֶם לְגַן־עֵדֶן אֶת־הַכְּרֻבִים" },
    ],
  },
  {
    id: "hi-30",
    ref: "Gen 8:1",
    en: "and God made a wind to pass over the earth.",
    lex: [{ he: "עָבַר", gloss: "to pass; Hi. to cause to pass over" }],
    parts: [
      { text: "וַיַּעֲבֵר", mark: true },
      { text: " אֱלֹהִים רוּחַ עַל־הָאָרֶץ" },
    ],
  },
];
