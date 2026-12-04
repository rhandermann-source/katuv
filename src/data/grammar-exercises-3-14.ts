import type { GrammarForm, GrammarSet } from "@/data/grammar13";
import { spokenHebrew } from "@/lib/speak";

function ex(
  id: string,
  who: string,
  he: string,
  gloss: string,
  before: string,
  marked: string,
  after: string,
  sentenceEn: string,
  ref: string,
): GrammarForm {
  const sentence = [
    ...(before ? [{ text: before }] : []),
    { text: marked, mark: true },
    ...(after ? [{ text: after }] : []),
  ];
  const sentenceSay = `${before}${marked}${after}`.replace(/\s+/g, " ").trim();
  return { id, who, he, gloss, say: spokenHebrew(he), sentence, sentenceEn, sentenceSay: spokenHebrew(sentenceSay), ref };
}

function pack(id: string, title: string, forms: GrammarForm[]): GrammarSet {
  return { id, title, forms };
}

export const GRAMMAR_3_EXERCISES = pack("grammar-3-examples", "Exercises | Syllables and sounds", [
  ex("g3x-1", "closed syllable", "יוֹם", "day", "וַיִּקְרָא אֱלֹהִים לָאוֹר ", "יוֹם", "", "And God called the light day.", "Gen 1:5"),
  ex("g3x-2", "vocal shewa", "בְּרֵאשִׁית", "in the beginning", "", "בְּרֵאשִׁית", " בָּרָא אֱלֹהִים", "In the beginning God created.", "Gen 1:1"),
  ex("g3x-3", "dagesh forte", "הַשָּׁמַיִם", "the heavens", "אֵת ", "הַשָּׁמַיִם", " וְאֵת הָאָרֶץ", "the heavens and the earth.", "Gen 1:1"),
  ex("g3x-4", "furtive patah", "רוּחַ", "spirit", "וְ", "רוּחַ", " אֱלֹהִים מְרַחֶפֶת", "and the spirit of God was hovering.", "Gen 1:2"),
  ex("g3x-5", "waw before the accent", "וָבֹהוּ", "and void", "תֹהוּ ", "וָבֹהוּ", "", "formless and void.", "Gen 1:2"),
  ex("g3x-6", "qamets hatuf", "בְּחָכְמָה", "in wisdom", "וָאֲמַלֵּא אֹתוֹ רוּחַ אֱלֹהִים ", "בְּחָכְמָה", "", "I have filled him with the spirit of God, in wisdom.", "Exod 31:3"),
  ex("g3x-7", "dagesh forte", "אִשָּׁה", "woman", "לְזֹאת יִקָּרֵא ", "אִשָּׁה", "", "She shall be called woman.", "Gen 2:23"),
]);

export const GRAMMAR_4_EXERCISES = pack("grammar-4-examples", "Exercises | Nouns", [
  ex("g4x-1", "masculine singular", "סוּס", "horse", "כָּל־", "סוּס", " רֶכֶב פַּרְעֹה", "all Pharaoh’s horses and chariotry.", "Exod 14:9"),
  ex("g4x-2", "masculine plural", "סוּסִים", "horses", "רַק לֹא־יַרְבֶּה־לּוֹ ", "סוּסִים", "", "Only he must not multiply horses for himself.", "Deut 17:16"),
  ex("g4x-3", "masculine plural definite", "הַסּוּסִים", "the horses", "וּמוֹצָא ", "הַסּוּסִים", " אֲשֶׁר לִשְׁלֹמֹה", "And the export of the horses which Solomon had.", "1 Kgs 10:28"),
  ex("g4x-4", "feminine singular", "אִשָּׁה", "woman", "לְזֹאת יִקָּרֵא ", "אִשָּׁה", "", "She shall be called woman.", "Gen 2:23"),
  ex("g4x-5", "feminine singular", "נְקֵבָה", "female", "זָכָר וּ", "נְקֵבָה", " בָּרָא אֹתָם", "male and female he created them.", "Gen 1:27"),
  ex("g4x-6", "masculine plural", "הַשָּׁמַיִם", "heavens", "אֵת ", "הַשָּׁמַיִם", " וְאֵת הָאָרֶץ", "the heavens and the earth.", "Gen 1:1"),
  ex("g4x-7", "masculine singular", "יוֹם", "day", "וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר ", "יוֹם", " אֶחָד", "And there was evening and there was morning, one day.", "Gen 1:5"),
]);

export const GRAMMAR_5_EXERCISES = pack("grammar-5-examples", "Exercises | The article and waw", [
  ex("g5x-1", "article", "הַשָּׁמַיִם", "the heavens", "אֵת ", "הַשָּׁמַיִם", "", "the heavens.", "Gen 1:1"),
  ex("g5x-2", "article before א", "הָאָרֶץ", "the earth", "וְאֵת ", "הָאָרֶץ", "", "and the earth.", "Gen 1:1"),
  ex("g5x-3", "article before א", "הָאוֹר", "the light", "וַיַּרְא אֱלֹהִים אֶת־", "הָאוֹר", " כִּי־טוֹב", "And God saw the light, that it was good.", "Gen 1:4"),
  ex("g5x-4", "article", "הַמָּיִם", "the waters", "עַל־פְּנֵי ", "הַמָּיִם", "", "on the face of the waters.", "Gen 1:2"),
  ex("g5x-5", "waw before ב", "וּבֵין", "and between", "בֵּין הָאוֹר ", "וּבֵין", " הַחֹשֶׁךְ", "between the light and between the darkness.", "Gen 1:4"),
  ex("g5x-6", "waw", "וְאֵת", "and", "הַשָּׁמַיִם ", "וְאֵת", " הָאָרֶץ", "the heavens and the earth.", "Gen 1:1"),
  ex("g5x-7", "waw plus article", "וְהָאָרֶץ", "and the earth", "", "וְהָאָרֶץ", " הָיְתָה תֹהוּ", "And the earth was formless.", "Gen 1:2"),
]);

export const GRAMMAR_6_EXERCISES = pack("grammar-6-examples", "Exercises | Prepositions", [
  ex("g6x-1", "ב", "בְּרֵאשִׁית", "in the beginning", "", "בְּרֵאשִׁית", " בָּרָא אֱלֹהִים", "In the beginning God created.", "Gen 1:1"),
  ex("g6x-2", "עַל", "עַל־", "on", "", "עַל־", "פְּנֵי הַמָּיִם", "on the face of the waters.", "Gen 1:2"),
  ex("g6x-3", "ל with article", "לָאוֹר", "to the light", "וַיִּקְרָא אֱלֹהִים ", "לָאוֹר", " יוֹם", "And God called the light day.", "Gen 1:5"),
  ex("g6x-4", "מִן", "מִן־", "from", "עָפָר ", "מִן־", "הָאֲדָמָה", "dust from the ground.", "Gen 2:7"),
  ex("g6x-5", "אֵת", "אֵת", "object marker", "בָּרָא אֱלֹהִים ", "אֵת", " הַשָּׁמַיִם", "God created the heavens.", "Gen 1:1"),
  ex("g6x-6", "בֵּין", "בֵּין", "between", "", "בֵּין", " הָאוֹר וּבֵין הַחֹשֶׁךְ", "between the light and the darkness.", "Gen 1:4"),
  ex("g6x-7", "כ", "כְּנֶגְדּוֹ", "like his opposite", "אֶעֱשֶׂהּ־לּוֹ עֵזֶר ", "כְּנֶגְדּוֹ", "", "I will make him a helper corresponding to him.", "Gen 2:18"),
]);

export const GRAMMAR_7_EXERCISES = pack("grammar-7-examples", "Exercises | Adjectives", [
  ex("g7x-1", "predicate", "טוֹב", "good", "אֶת־הָאוֹר כִּי־", "טוֹב", "", "the light, that it was good.", "Gen 1:4"),
  ex("g7x-2", "predicate", "טוֹב", "good", "לֹא־", "טוֹב", " הֱיוֹת הָאָדָם לְבַדּוֹ", "It is not good for the man to be alone.", "Gen 2:18"),
  ex("g7x-3", "predicate", "טוֹב", "good", "וְהִנֵּה־", "טוֹב", " מְאֹד", "and behold, it was very good.", "Gen 1:31"),
  ex("g7x-4", "attributive", "טוֹבָה", "good", "אֶל־אֶרֶץ ", "טוֹבָה", "", "to a good land.", "Deut 8:7"),
  ex("g7x-5", "definite attributive", "הַטּוֹבָה", "the good", "אֶל־הָאָרֶץ ", "הַטּוֹבָה", "", "into the good land.", "Deut 4:21"),
  ex("g7x-6", "attributive", "צַדִּיק", "righteous", "נֹחַ אִישׁ ", "צַדִּיק", "", "Noah was a righteous man.", "Gen 6:9"),
]);

export const GRAMMAR_8_EXERCISES = pack("grammar-8-examples", "Exercises | Pronouns", [
  ex("g8x-1", "3ms", "הוּא", "he", "", "הוּא", " יְשׁוּפְךָ רֹאשׁ", "he shall bruise your head.", "Gen 3:15"),
  ex("g8x-2", "2ms", "אַתָּה", "you", "וְ", "אַתָּה", " תְּשׁוּפֶנּוּ עָקֵב", "and you shall bruise his heel.", "Gen 3:15"),
  ex("g8x-3", "1cs long", "אָנֹכִי", "I", "הֲשֹׁמֵר אָחִי ", "אָנֹכִי", "", "Am I my brother’s keeper?", "Gen 4:9"),
  ex("g8x-4", "this fs", "זֹאת", "this", "וַיֹּאמֶר הָאָדָם ", "זֹאת", " הַפַּעַם", "And the man said, This one, this time.", "Gen 2:23"),
  ex("g8x-5", "1cp", "אֲנַחְנוּ", "we", "וְהִנֵּה ", "אֲנַחְנוּ", " מְאַלְּמִים אֲלֻמִּים", "and behold, we were binding sheaves.", "Gen 37:7"),
  ex("g8x-6", "these", "אֵלֶּה", "these", "", "אֵלֶּה", " תּוֹלְדֹת נֹחַ", "These are the generations of Noah.", "Gen 6:9"),
  ex("g8x-7", "1cs long", "אָנֹכִי", "I", "", "אָנֹכִי", " מָגֵן לָךְ", "I am a shield to you.", "Gen 15:1"),
]);

export const GRAMMAR_9_EXERCISES = pack("grammar-9-examples", "Exercises | Pronominal suffixes", [
  ex("g9x-1", "3ms", "אָבִיו", "his father", "יַעֲזָב־אִישׁ אֶת־", "אָבִיו", " וְאֶת־אִמּוֹ", "a man shall leave his father and his mother.", "Gen 2:24"),
  ex("g9x-2", "3ms", "אִשְׁתּוֹ", "his wife", "וְהָאָדָם יָדַע אֶת־חַוָּה ", "אִשְׁתּוֹ", "", "And the man knew Eve his wife.", "Gen 4:1"),
  ex("g9x-3", "2ms", "אָחִיךָ", "your brother", "אֵי הֶבֶל ", "אָחִיךָ", "", "Where is Abel your brother?", "Gen 4:9"),
  ex("g9x-4", "2fs", "אִישֵׁךְ", "your husband", "וְאֶל־", "אִישֵׁךְ", " תְּשׁוּקָתֵךְ", "and your desire shall be for your husband.", "Gen 3:16"),
  ex("g9x-5", "2ms", "בִּנְךָ", "your son", "קַח־נָא אֶת־", "בִּנְךָ", " אֶת־יְחִידְךָ", "Take your son, your only son.", "Gen 22:2"),
  ex("g9x-6", "1cs", "רֹעִי", "my shepherd", "יהוה ", "רֹעִי", " לֹא אֶחְסָר", "Yahweh is my shepherd; I shall not lack.", "Ps 23:1"),
  ex("g9x-7", "2fs", "עַמֵּךְ", "your people", "", "עַמֵּךְ", " עַמִּי וֵאלֹהַיִךְ אֱלֹהָי", "your people are my people, and your God is my God.", "Ruth 1:16"),
  ex("g9x-8", "2ms", "לְבָבְךָ", "your heart", "וְאָהַבְתָּ אֵת יהוה אֱלֹהֶיךָ בְּכָל־", "לְבָבְךָ", "", "You shall love Yahweh your God with all your heart.", "Deut 6:5"),
]);

export const GRAMMAR_10_EXERCISES = pack("grammar-10-examples", "Exercises | The construct chain", [
  ex("g10x-1", "construct", "דְבַר־", "the word of", "הָיָה ", "דְבַר־", "יהוה אֶל־אַבְרָם", "The word of Yahweh came to Abram.", "Gen 15:1"),
  ex("g10x-2", "construct", "פְּנֵי", "the face of", "עַל־", "פְּנֵי", " הַמָּיִם", "on the face of the waters.", "Gen 1:2"),
  ex("g10x-3", "construct", "רוּחַ", "the spirit of", "וְ", "רוּחַ", " אֱלֹהִים מְרַחֶפֶת", "and the spirit of God was hovering.", "Gen 1:2"),
  ex("g10x-4", "construct", "תוֹלְדוֹת", "the generations of", "אֵלֶּה ", "תוֹלְדוֹת", " הַשָּׁמַיִם וְהָאָרֶץ", "These are the generations of the heavens and the earth.", "Gen 2:4"),
  ex("g10x-5", "construct", "חָכְמַת", "the wisdom of", "כִּי־", "חָכְמַת", " אֱלֹהִים בְּקִרְבּוֹ", "that the wisdom of God was in him.", "1 Kgs 3:28"),
  ex("g10x-6", "chain", "בֵּית", "the house of", "נָחַנִי יהוה ", "בֵּית", " אֲחֵי אֲדֹנִי", "Yahweh has led me to the house of my master’s brothers.", "Gen 24:27"),
  ex("g10x-7", "definite chain", "הָאָרֶץ", "the land", "וּלְבִלְתִּי־בֹא אֶל־", "הָאָרֶץ", " הַטּוֹבָה", "and not to enter the good land.", "Deut 4:21"),
]);

export const GRAMMAR_11_EXERCISES = pack("grammar-11-examples", "Exercises | Numbers", [
  ex("g11x-1", "one", "אֶחָד", "one", "יוֹם ", "אֶחָד", "", "one day.", "Gen 1:5"),
  ex("g11x-2", "ordinal", "שֵׁנִי", "second", "יוֹם ", "שֵׁנִי", "", "a second day.", "Gen 1:8"),
  ex("g11x-3", "ordinal", "שְׁלִישִׁי", "third", "יוֹם ", "שְׁלִישִׁי", "", "a third day.", "Gen 1:13"),
  ex("g11x-4", "three", "שְׁלֹשָׁה", "three", "וַיּוֹלֶד נֹחַ ", "שְׁלֹשָׁה", " בָנִים", "And Noah fathered three sons.", "Gen 6:10"),
  ex("g11x-5", "two", "שְׁנַיִם", "two", "", "שְׁנַיִם", " אִישׁ וְאִשְׁתּוֹ", "two, a male and his mate.", "Gen 7:2"),
  ex("g11x-6", "six", "שֵׁשֶׁת", "six", "", "שֵׁשֶׁת", " יָמִים תַּעֲבֹד", "Six days you shall labor.", "Exod 20:9"),
  ex("g11x-7", "ordinal", "הַשְּׁבִיעִי", "the seventh", "וַיָּנַח בַּיּוֹם ", "הַשְּׁבִיעִי", "", "and he rested on the seventh day.", "Exod 20:11"),
  ex("g11x-8", "one", "אֶחָד", "one", "יהוה אֱלֹהֵינוּ יהוה ", "אֶחָד", "", "Yahweh our God, Yahweh is one.", "Deut 6:4"),
]);

export const GRAMMAR_12_EXERCISES = pack("grammar-12-examples", "Exercises | Verb forms", [
  ex("g12x-1", "Qal perfect", "בָּרָא", "he created", "", "בָּרָא", " אֱלֹהִים אֵת הַשָּׁמַיִם", "God created the heavens.", "Gen 1:1"),
  ex("g12x-2", "wayyiqtol", "וַיֹּאמֶר", "and he said", "", "וַיֹּאמֶר", " אֱלֹהִים יְהִי אוֹר", "And God said, Let there be light.", "Gen 1:3"),
  ex("g12x-3", "imperative", "לֶךְ־", "go", "", "לֶךְ־", "לְךָ מֵאַרְצְךָ", "Go from your land.", "Gen 12:1"),
  ex("g12x-4", "infinitive absolute", "אָכֹל", "eating", "מִכֹּל עֵץ־הַגָּן ", "אָכֹל", " תֹּאכֵל", "From every tree of the garden you may freely eat.", "Gen 2:16"),
  ex("g12x-5", "infinitive construct", "אֲכָלְךָ", "you eat", "כִּי בְּיוֹם ", "אֲכָלְךָ", " מִמֶּנּוּ", "for in the day you eat of it.", "Gen 2:17"),
  ex("g12x-6", "participle", "רֹעֵה", "shepherding", "וַיְהִי־הֶבֶל ", "רֹעֵה", " צֹאן", "And Abel was a keeper of sheep.", "Gen 4:2"),
  ex("g12x-7", "Niphal imperfect", "יִקָּרֵא", "it shall be called", "לְזֹאת ", "יִקָּרֵא", " אִשָּׁה", "She shall be called woman.", "Gen 2:23"),
]);

export const GRAMMAR_13_EXERCISES = pack("grammar-13-examples", "Exercises | Qal perfect, strong verbs", [
  ex("g13x-1", "3ms", "זָכַר", "he remembered", "וְלֹא־", "זָכַר", " שַׂר־הַמַּשְׁקִים אֶת־יוֹסֵף", "The chief cupbearer did not remember Joseph.", "Gen 40:23"),
  ex("g13x-2", "3ms", "שָׁמַר", "he kept", "וְאָבִיו ", "שָׁמַר", " אֶת־הַדָּבָר", "But his father kept the matter.", "Gen 37:11"),
  ex("g13x-3", "3ms", "כָּתַב", "he wrote", "אֲשֶׁר ", "כָּתַב", " לִפְנֵי בְּנֵי יִשְׂרָאֵל", "which he wrote before the sons of Israel.", "Josh 8:32"),
  ex("g13x-4", "3ms", "שָׁפַט", "he judged", "אֶת־הַמִּשְׁפָּט אֲשֶׁר ", "שָׁפַט", " הַמֶּלֶךְ", "the judgment which the king had rendered.", "1 Kgs 3:28"),
  ex("g13x-5", "1cp", "זָכַרְנוּ", "we remembered", "", "זָכַרְנוּ", " אֶת־הַדָּגָה", "We remembered the fish.", "Num 11:5"),
  ex("g13x-6", "3cp", "זָכְרוּ", "they remembered", "וְלֹא ", "זָכְרוּ", " בְּנֵי יִשְׂרָאֵל אֶת־יהוה", "And the sons of Israel did not remember Yahweh.", "Judg 8:34"),
]);

export const GRAMMAR_14_EXERCISES = pack("grammar-14-examples", "Exercises | Qal perfect, weak verbs", [
  ex("g14x-1", "III-א", "מָצָא", "he found", "וּלְאָדָם לֹא־", "מָצָא", " עֵזֶר כְּנֶגְדּוֹ", "but for the man he did not find a helper corresponding to him.", "Gen 2:20"),
  ex("g14x-2", "III-ה", "בָּנָה", "he built", "מִי־הָאִישׁ אֲשֶׁר ", "בָּנָה", " בַיִת־חָדָשׁ", "Who is the man that has built a new house?", "Deut 20:5"),
  ex("g14x-3", "I-guttural", "עָמַד", "he stood", "אֶל־הַמָּקוֹם אֲשֶׁר־", "עָמַד", " שָׁם", "to the place where he had stood.", "Gen 19:27"),
  ex("g14x-4", "II-guttural", "בָּחַר", "he chose", "בְּךָ ", "בָּחַר", " יהוה אֱלֹהֶיךָ", "Yahweh your God has chosen you.", "Deut 7:6"),
  ex("g14x-5", "III-guttural", "שָׁלַח", "he sent", "לֹא־", "שָׁלַח", " יַעֲקֹב אֶת־אֶחָיו", "Jacob did not send his brother.", "Gen 42:4"),
  ex("g14x-6", "I-נ", "נָפְלוּ", "they fell", "וְלָמָּה ", "נָפְלוּ", " פָנֶיךָ", "and why has your face fallen?", "Gen 4:6"),
  ex("g14x-7", "I-י", "יָשַׁב", "he settled", "אַבְרָם ", "יָשַׁב", " בְּאֶרֶץ־כְּנָעַן", "Abram settled in the land of Canaan.", "Gen 13:12"),
  ex("g14x-8", "hollow", "קָמָה", "it arose", "וְהִנֵּה ", "קָמָה", " אֲלֻמָּתִי", "and behold, my sheaf arose.", "Gen 37:7"),
  ex("g14x-9", "geminate", "סָבְבוּ", "they surrounded", "רַק בַּיּוֹם הַהוּא ", "סָבְבוּ", " אֶת־הָעִיר", "only on that day they surrounded the city.", "Josh 6:15"),
]);
