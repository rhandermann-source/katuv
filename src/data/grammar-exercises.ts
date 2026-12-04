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
  return {
    id,
    who,
    he,
    gloss,
    say: spokenHebrew(he),
    sentence,
    sentenceEn,
    sentenceSay: spokenHebrew(sentenceSay),
    ref,
  };
}

function pack(id: string, title: string, forms: GrammarForm[]): GrammarSet {
  return { id, title, forms };
}

export const GRAMMAR_20_EXERCISES = pack("grammar-20-examples", "Exercises | Biblical Examples of the Infinitive Construct", [
  ex("g20x-1", "inf. construct", "לִבְנֹת", "to build", "וַיַּחְדְּלוּ ", "לִבְנֹת", " הָעִיר", "And they stopped building the city.", "Gen 11:8"),
  ex("g20x-2", "inf. construct + suffix", "לְעָבְדָהּ", "to work it", "וַיַּנִּחֵהוּ בְגַן־עֵדֶן ", "לְעָבְדָהּ", " וּלְשָׁמְרָהּ", "He put him in the garden of Eden to work it and to keep it.", "Gen 2:15"),
  ex("g20x-3", "inf. construct + suffix", "וּלְשָׁמְרָהּ", "and to keep it", "לְעָבְדָהּ ", "וּלְשָׁמְרָהּ", "", "to work it and to keep it.", "Gen 2:15"),
  ex("g20x-4", "ב + inf. construct", "בְּדִישׁוֹ", "when it treads", "לֹא־תַחְסֹם שׁוֹר ", "בְּדִישׁוֹ", "", "You shall not muzzle an ox when it treads.", "Deut 25:4"),
  ex("g20x-5", "ב + inf. construct", "בִּהְיוֹתָם", "when they were", "וַיְהִי ", "בִּהְיוֹתָם", " בַּשָּׂדֶה", "And when they were in the field.", "Gen 4:8"),
  ex("g20x-6", "inf. construct", "לִרְאוֹת", "to see", "הַמַּשְׁפִּילִי ", "לִרְאוֹת", " בַּשָּׁמַיִם וּבָאָרֶץ", "who looks down to see, in heaven and on earth.", "Ps 113:6"),
  ex("g20x-7", "inf. construct", "לַעֲשׂוֹת", "to make", "אֲשֶׁר־בָּרָא אֱלֹהִים ", "לַעֲשׂוֹת", "", "which God created by making.", "Gen 2:3"),
  ex("g20x-8", "inf. construct + suffix", "בֹּאוֹ", "he comes", "כִּי לֹא־נָסֹב עַד־", "בֹּאוֹ", " פֹה", "For we will not sit down until he comes here.", "1 Sam 16:11"),
]);

export const GRAMMAR_21_EXERCISES = pack("grammar-21-examples", "Exercises | Biblical Examples of the Infinitive Absolute", [
  ex("g21x-1", "with imperfect", "אָכֹל", "eating", "", "אָכֹל", " תֹּאכֵל", "You may freely eat.", "Gen 2:16"),
  ex("g21x-2", "with imperfect", "מוֹת", "dying", "כִּי בְּיוֹם אֲכָלְךָ מִמֶּנּוּ ", "מוֹת", " תָּמוּת", "for in the day you eat of it you shall surely die.", "Gen 2:17"),
  ex("g21x-3", "as a command", "זָכוֹר", "remember", "", "זָכוֹר", " אֶת־יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ", "Remember the sabbath day, to keep it holy.", "Exod 20:8"),
  ex("g21x-4", "with imperfect", "מוֹת", "dying", "מַכֵּה אִישׁ וָמֵת ", "מוֹת", " יוּמָת", "Whoever strikes a man so that he dies shall surely be put to death.", "Exod 21:12"),
  ex("g21x-5", "with imperfect", "זָכוֹר", "remembering", "", "זָכוֹר", " תִּזְכּוֹר", "You will surely remember.", "Lam 3:20"),
  ex("g21x-6", "paired absolutes", "רָצוֹא", "running", "וְהַחַיּוֹת ", "רָצוֹא", " וָשׁוֹב", "And the living creatures ran and returned.", "Ezek 1:14"),
  ex("g21x-7", "with imperfect", "זָכֹר", "remembering", "", "זָכֹר", " תִּזְכֹּר אֵת אֲשֶׁר־עָשָׂה יהוה", "You shall surely remember what Yahweh did.", "Deut 7:18"),
]);

export const GRAMMAR_22_EXERCISES = pack("grammar-22-examples", "Exercises | Biblical Examples of the Qal Participle", [
  ex("g22x-1", "active mp", "הַזֹּרְעִים", "those who sow", "", "הַזֹּרְעִים", " בְּדִמְעָה בְּרִנָּה יִקְצֹרוּ", "Those who sow in tears shall reap with joy.", "Ps 126:5"),
  ex("g22x-2", "active ms", "עֹשֶׂה", "showing", "וְ", "עֹשֶׂה", " חֶסֶד לַאֲלָפִים", "and showing kindness to thousands.", "Deut 5:10"),
  ex("g22x-3", "active mp", "יֹצְאִים", "going out", "הַיּוֹם אַתֶּם ", "יֹצְאִים", " בְּחֹדֶשׁ הָאָבִיב", "Today you are going out, in the month of Aviv.", "Exod 13:4"),
  ex("g22x-4", "active mp", "הָרֹעִים", "shepherds", "לָכֵן ", "הָרֹעִים", " שִׁמְעוּ דְּבַר־יהוה", "Therefore, shepherds, hear the word of Yahweh.", "Ezek 34:9"),
  ex("g22x-5", "passive ms", "בָּרוּךְ", "blessed", "", "בָּרוּךְ", " טַנְאֲךָ וּמִשְׁאַרְתֶּךָ", "Blessed shall be your basket and your kneading bowl.", "Deut 28:5"),
  ex("g22x-6", "passive ms", "אָרוּר", "cursed", "", "אָרוּר", " טַנְאֲךָ וּמִשְׁאַרְתֶּךָ", "Cursed shall be your basket and your kneading bowl.", "Deut 28:17"),
  ex("g22x-7", "passive ms", "צָרוּר", "bound up", "", "צָרוּר", " עֲוֺן אֶפְרָיִם", "The iniquity of Ephraim is bound up.", "Hos 13:12"),
  ex("g22x-8", "passive fs", "צְפוּנָה", "stored up", "", "צְפוּנָה", " חַטָּאתוֹ", "His sin is stored up.", "Hos 13:12"),
  ex("g22x-9", "passive fs", "הַבְּנוּיָה", "built", "יְרוּשָׁלִַם ", "הַבְּנוּיָה", " כְּעִיר", "Jerusalem is built as a city.", "Ps 122:3"),
]);

export const GRAMMAR_23_EXERCISES = pack("grammar-23-examples", "Exercises | Biblical Examples of Sentence Syntax", [
  ex("g23x-1", "verb first", "וַיֹּאמֶר", "and he said", "", "וַיֹּאמֶר", " אֱלֹהִים יְהִי אוֹר", "And God said, Let there be light.", "Gen 1:3"),
  ex("g23x-2", "verb first", "וַיִּיצֶר", "and he formed", "", "וַיִּיצֶר", " יהוה אֱלֹהִים אֶת־הָאָדָם", "And the LORD God formed the man.", "Gen 2:7"),
  ex("g23x-3", "verb first", "וַיִּשְׁלַח", "and he stretched out", "", "וַיִּשְׁלַח", " אַבְרָהָם אֶת־יָדוֹ", "And Abraham stretched out his hand.", "Gen 22:10"),
  ex("g23x-4", "verb first", "וַיֹּאמֶר", "and he said", "", "וַיֹּאמֶר", " יהוה אֶל־אַבְרָם", "And the LORD said to Abram.", "Gen 12:1"),
  ex("g23x-5", "verb first", "וַיָּקָם", "and he rose", "", "וַיָּקָם", " קַיִן אֶל־הֶבֶל אָחִיו", "And Cain rose up against Abel his brother.", "Gen 4:8"),
  ex("g23x-6", "subject first", "וְהָאָדָם", "and the man", "", "וְהָאָדָם", " יָדַע אֶת־חַוָּה אִשְׁתּוֹ", "And the man knew Eve his wife.", "Gen 4:1"),
  ex("g23x-7", "object first", "וְלַחֹשֶׁךְ", "and the darkness", "", "וְלַחֹשֶׁךְ", " קָרָא לָיְלָה", "And the darkness he called night.", "Gen 1:5"),
  ex("g23x-8", "subject first", "הַנָּחָשׁ", "the serpent", "", "הַנָּחָשׁ", " הִשִּׁיאַנִי וָאֹכֵל", "The serpent deceived me, and I ate.", "Gen 3:13"),
  ex("g23x-9", "subject first", "וְקַיִן", "and Cain", "", "וְקַיִן", " הָיָה עֹבֵד אֲדָמָה", "And Cain was a worker of the ground.", "Gen 4:2"),
  ex("g23x-10", "subject first", "וְהָאֱלֹהִים", "and God", "", "וְהָאֱלֹהִים", " נִסָּה אֶת־אַבְרָהָם", "And God tested Abraham.", "Gen 22:1"),
  ex("g23x-11", "verbless", "אָתָּה", "you are", "אַךְ עַצְמִי וּבְשָׂרִי ", "אָתָּה", "", "Surely you are my bone and my flesh.", "Gen 29:14"),
  ex("g23x-12", "verbless", "מְרַגְּלִים", "spies", "", "מְרַגְּלִים", " אַתֶּם", "You are spies.", "Gen 42:9"),
  ex("g23x-13", "verbless", "אֶחָד", "one", "יהוה אֱלֹהֵינוּ יהוה ", "אֶחָד", "", "The LORD our God, the LORD is one.", "Deut 6:4"),
  ex("g23x-14", "verbless", "רֹעִי", "my shepherd", "יהוה ", "רֹעִי", " לֹא אֶחְסָר", "The LORD is my shepherd; I shall not lack.", "Ps 23:1"),
  ex("g23x-15", "verbless", "אַתָּה", "you", "", "אַתָּה", " זֶה בְּנִי עֵשָׂו", "Are you really my son Esau?", "Gen 27:24"),
  ex("g23x-16", "לֹא", "לֹא", "not", "", "לֹא", " תֹאכַל מִמֶּנּוּ", "You shall not eat from it.", "Gen 2:17"),
  ex("g23x-17", "לֹא", "לֹא", "not", "", "לֹא", " תֹאכְלוּ מִכֹּל עֵץ הַגָּן", "You shall not eat of any tree of the garden.", "Gen 3:1"),
  ex("g23x-18", "אַל", "אַל־", "do not", "", "אַל־", "תִּשְׁלַח יָדְךָ אֶל־הַנַּעַר", "Do not stretch out your hand against the boy.", "Gen 22:12"),
  ex("g23x-19", "אַל", "אַל־", "do not", "", "אַל־", "תִּירָא אַבְרָם", "Do not fear, Abram.", "Gen 15:1"),
  ex("g23x-20", "לֹא", "לֹא", "not", "", "לֹא", " צָחָקְתִּי", "I did not laugh.", "Gen 18:15"),
  ex("g23x-21", "question", "הֲשֹׁמֵר", "keeper?", "", "הֲשֹׁמֵר", " אָחִי אָנֹכִי", "Am I my brother's keeper?", "Gen 4:9"),
  ex("g23x-22", "question", "הֲשֹׁפֵט", "judge?", "", "הֲשֹׁפֵט", " כָּל־הָאָרֶץ לֹא יַעֲשֶׂה מִשְׁפָּט", "Shall not the Judge of all the earth do justice?", "Gen 18:25"),
  ex("g23x-23", "question", "הֲמִן־", "from?", "", "הֲמִן־", "הָעֵץ אָכָלְתָּ", "Have you eaten from the tree?", "Gen 3:11"),
  ex("g23x-24", "question", "הַאַף", "indeed?", "", "הַאַף", " אֻמְנָם אֵלֵד", "Shall I indeed bear a child?", "Gen 18:13"),
  ex("g23x-25", "question", "הֲיִפָּלֵא", "too hard?", "", "הֲיִפָּלֵא", " מֵי־יהוה דָּבָר", "Is anything too hard for the LORD?", "Gen 18:14"),
  ex("g23x-26", "יֵשׁ", "יֵשׁ", "there is", "אָכֵן ", "יֵשׁ", " יהוה בַּמָּקוֹם הַזֶּה", "Surely the LORD is in this place.", "Gen 28:16"),
  ex("g23x-27", "יֵשׁ", "יֶשׁ־", "there is", "", "יֶשׁ־", "לָנוּ אָב זָקֵן", "We have an old father.", "Gen 44:20"),
  ex("g23x-28", "אֵין", "אֵין", "there is not", "", "אֵין", " לָהּ וָלָד", "She had no child.", "Gen 11:30"),
  ex("g23x-29", "אֵין", "אֵינֶנּוּ", "there is not", "", "אֵינֶנּוּ", " גָדוֹל בַּבַּיִת הַזֶּה מִמֶּנִּי", "There is no one greater in this house than I.", "Gen 39:9"),
  ex("g23x-30", "יֵשׁ", "הֲיֵשׁ", "is there?", "", "הֲיֵשׁ", " יהוה בְּקִרְבֵּנוּ אִם־אָיִן", "Is the LORD among us, or not?", "Exod 17:7"),
]);

export const GRAMMAR_26_EXERCISES = pack("grammar-26-examples", "Exercises | Biblical Examples of the Piel", [
  ex("g26x-1", "wayyiqtol 3ms", "וַיְדַבֵּר", "and he spoke", "", "וַיְדַבֵּר", " אֱלֹהִים אֶל־מֹשֶׁה", "And God spoke to Moses.", "Exod 6:2"),
  ex("g26x-2", "perfect 3cp", "דִּבְּרוּ", "they spoke", "פִּימוֹ ", "דִּבְּרוּ", " בְגֵאוּת", "With their mouth they speak proudly.", "Ps 17:10"),
  ex("g26x-3", "perfect 3ms", "שִׁבַּר", "he broke", "", "שִׁבַּר", " עַצְמוֹתָי", "He has broken my bones.", "Lam 3:4"),
  ex("g26x-4", "perfect 3ms", "קִצַּר", "he shortened", "", "קִצַּר", " יָמָי", "He has shortened my days.", "Ps 102:24"),
  ex("g26x-5", "perfect 2ms", "וְדִבַּרְתָּ", "and you shall speak", "", "וְדִבַּרְתָּ", " בָּם", "and you shall speak of them.", "Deut 6:7"),
  ex("g26x-6", "imperfect 3mp", "יְשַׂמְּחוּ־", "they make glad", "בְּרָעָתָם ", "יְשַׂמְּחוּ־", "מֶלֶךְ", "With their evil they make a king glad.", "Hos 7:3"),
  ex("g26x-7", "imperfect 3ms", "יְסַלֵּף", "he subverts", "וְאֵתָנִים ", "יְסַלֵּף", "", "and he subverts the mighty.", "Job 12:19"),
  ex("g26x-8", "wayyiqtol 3ms", "וַיְקַדֵּשׁ", "and he set apart", "", "וַיְקַדֵּשׁ", " אֹתוֹ", "and he set it apart.", "Gen 2:3"),
]);

export const GRAMMAR_27_EXERCISES = pack("grammar-27-examples", "Exercises | Biblical Examples of the Weak Piel", [
  ex("g27x-1", "II-guttural imperfect", "יְבָרֶכְךָ", "he will bless you", "", "יְבָרֶכְךָ", " יהוה וְיִשְׁמְרֶךָ", "Yahweh bless you and keep you.", "Num 6:24"),
  ex("g27x-2", "II-guttural imperfect", "וַאֲבָרֶכְךָ", "and I will bless you", "", "וַאֲבָרֶכְךָ", "", "and I will bless you.", "Gen 12:2"),
  ex("g27x-3", "II-guttural perfect", "וּבֵרַכְתָּ", "and you shall bless", "", "וּבֵרַכְתָּ", " אֶת־יהוה אֱלֹהֶיךָ", "and you shall bless Yahweh your God.", "Deut 8:10"),
  ex("g27x-4", "II-guttural wayyiqtol", "וַיְבָרֶךְ", "and he blessed", "", "וַיְבָרֶךְ", " אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי", "And God blessed the seventh day.", "Gen 2:3"),
  ex("g27x-5", "III-ה wayyiqtol", "וַיְצַו", "and he commanded", "", "וַיְצַו", " יהוה אֱלֹהִים עַל־הָאָדָם", "And Yahweh God commanded the man.", "Gen 2:16"),
  ex("g27x-6", "III-ה perfect", "צִוִּיתִיךָ", "I commanded you", "אֲשֶׁר ", "צִוִּיתִיךָ", " לֵאמֹר", "which I commanded you, saying.", "Gen 3:17"),
]);

export const GRAMMAR_28_EXERCISES = pack("grammar-28-examples", "Exercises | Biblical Examples of the Pual", [
  ex("g28x-1", "perfect 3fs", "לֻקֳחָה־", "she was taken", "כִּי מֵאִישׁ ", "לֻקֳחָה־", "זֹּאת", "for she was taken from man.", "Gen 2:23"),
  ex("g28x-2", "perfect 3ms", "לֻקַּח", "he was taken", "אֲשֶׁר ", "לֻקַּח", " מִשָּׁם", "from which he was taken.", "Gen 3:23"),
  ex("g28x-3", "perfect 3cp", "שֻׁלְּחוּ", "they were sent", "וְהָאֲנָשִׁים ", "שֻׁלְּחוּ", "", "And the men were sent away.", "Gen 44:3"),
  ex("g28x-4", "perfect 3ms", "שֻׁדַּד", "it is destroyed", "כִּי ", "שֻׁדַּד", " מָעֻזְּכֶן", "for your stronghold is destroyed.", "Isa 23:14"),
  ex("g28x-5", "perfect 3ms", "גֻּלָּח", "he was shaved", "כַּאֲשֶׁר ", "גֻּלָּח", "", "after he had been shaved.", "Judg 16:22"),
  ex("g28x-6", "perfect 3ms", "רֻחָץ", "it is washed", "וּמִצֹּאָתוֹ לֹא ", "רֻחָץ", "", "and his filth is not washed.", "Prov 30:12"),
  ex("g28x-7", "imperfect 3ms", "יְסֻפַּר", "it will be told", "", "יְסֻפַּר", " לַאדֹנָי לַדּוֹר", "It shall be told of the Lord to the next generation.", "Ps 22:31"),
]);

export const GRAMMAR_29_EXERCISES = pack("grammar-29-examples", "Exercises | Biblical Examples of the Weak Pual", [
  ex("g29x-1", "II-guttural perfect", "רֻחָמָה", "she is pitied", "אִמְרוּ לַאֲחֵיכֶם עַמִּי וְלַאֲחוֹתֵיכֶם ", "רֻחָמָה", "", "Say to your brothers, My people, and to your sisters, Pitied.", "Hos 2:3"),
  ex("g29x-2", "II-guttural imperfect", "תְבֹרָךְ", "it will be blessed", "וְאַחֲרִיתָהּ לֹא ", "תְבֹרָךְ", "", "and its end will not be blessed.", "Prov 20:21"),
  ex("g29x-3", "I-י perfect", "יֻלַּד־", "a son was born", "וּלְשֵׁת גַּם־הוּא ", "יֻלַּד־", "בֵּן", "And to Seth also a son was born.", "Gen 4:26"),
]);

export const GRAMMAR_30_EXERCISES = pack("grammar-30-examples", "Exercises | Biblical Examples of the Hiphil", [
  ex("g30x-1", "wayyiqtol 3ms", "וַיַּבְדֵּל", "and he divided", "", "וַיַּבְדֵּל", " אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ", "And God divided the light from the darkness.", "Gen 1:4"),
  ex("g30x-2", "perfect 3ms", "הִגִּיד", "he told", "מִי ", "הִגִּיד", " לְךָ", "Who told you?", "Gen 3:11"),
  ex("g30x-3", "perfect 3ms", "וְהֶאֱמִן", "and he believed", "", "וְהֶאֱמִן", " בַּיהוה", "And he believed Yahweh.", "Gen 15:6"),
  ex("g30x-4", "imperfect 2ms", "תַּצְלִיחַ", "you will prosper", "כִּי־אָז ", "תַּצְלִיחַ", " אֶת־דְּרָכֶךָ", "for then you will make your way prosperous.", "Josh 1:8"),
  ex("g30x-5", "perfect 3ms", "הֵבִיא", "he drove in", "", "הֵבִיא", " בְּכִלְיוֹתָי בְּנֵי אַשְׁפָּתוֹ", "He drove the sons of his quiver into my kidneys.", "Lam 3:13"),
]);
