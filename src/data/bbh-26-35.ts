import type { VocabWord } from "@/data/chapter3";

function word(id: string, he: string, gloss: string, phrase: VocabWord["phrase"], phraseEn: string, phraseSay: string, ref: string, gender = "", lex = ""): VocabWord {
  return { id, he, gloss, gender, image: "", phrase, phraseEn, phraseSay, ref, lex: lex || undefined };
}

export const CHAPTER_26: VocabWord[] = [
  word("ch26-baqash", "בִּקֵּשׁ", "he sought (Pi); search for, demand", [{ text: "וַיְבַקְשֵׁהוּ", mark: true }], "and he sought him", "וַיְבַקְשֵׁהוּ", "1 Sam 23:14", "", "בָּקַשׁ"),
  word("ch26-davar", "דָּבַר", "he spoke (Q); (Pi) speak, speak to", [{ text: "וַיְדַבֵּר", mark: true }, { text: " יְהוָה" }], "and the LORD spoke", "וַיְדַבֵּר יְהוָה", "Gen 8:15", "", ""),
  word("ch26-halal", "הָלַל", "he praised (Pi); sing hallelujah; (Hith) boast", [{ text: "הַלְלוּ", mark: true }, { text: " יָהּ" }], "praise the LORD", "הַלְלוּ יָהּ", "Ps 113:1", "", ""),
  word("ch26-kasah", "כָּסָה", "he covered (Q); (Pi) conceal, hide", [{ text: "וַיְכַס", mark: true }, { text: " הֶעָנָן" }], "and the cloud covered", "וַיְכַס הֶעָנָן", "Exod 40:34", "", ""),
  word("ch26-mahar", "מִהַר", "he hastened (Pi); hurry, go or come quickly", [{ text: "וַיְמַהֵר", mark: true }, { text: " אַבְרָהָם" }], "and Abraham hurried", "וַיְמַהֵר אַבְרָהָם", "Gen 18:6", "", "מָהַר"),
  word("ch26-nava", "נִבָּא", "he prophesied (Ni); (Hith) behave as a prophet", [{ text: "וַיִּנָּבְאוּ", mark: true }], "and they prophesied", "וַיִּנָּבְאוּ", "Jer 2:8", "", "נָבָא"),
  word("ch26-sagar", "סָגַר", "he shut (Q); close; (Hi) deliver up, surrender", [{ text: "וַיִּסְגֹּר", mark: true }, { text: " יְהוָה" }], "and the LORD shut", "וַיִּסְגֹּר יְהוָה", "Gen 7:16", "", ""),
  word("ch26-tsavah", "צִוָּה", "he commanded (Pi); give an order", [{ text: "וַיְצַו", mark: true }, { text: " יְהוָה אֱלֹהִים" }], "and the LORD God commanded", "וַיְצַו יְהוָה אֱלֹהִים", "Gen 2:16", "", "צָוָה"),
  word("ch26-qatar", "הִקְטִיר", "he sent an offering up in smoke (Hi)", [{ text: "וַיַּקְטֵר", mark: true }], "and he offered incense", "וַיַּקְטֵר", "1 Kgs 12:33", "", "קָטַר"),
  word("ch26-shir", "שִׁיר", "he sang (Q); singer", [{ text: "שִׁירוּ", mark: true }, { text: " לַיהוָה" }], "sing to the LORD", "שִׁירוּ לַיהוָה", "Ps 96:1", "", ""),
  word("ch26-sharat", "שֵׁרֵת", "he ministered (Pi); serve", [{ text: "וּשְׁמוּאֵל " }, { text: "מְשָׁרֵת", mark: true }], "and Samuel was ministering", "וּשְׁמוּאֵל מְשָׁרֵת", "1 Sam 2:18", "", "שָׁרַת"),
  word("ch26-mitzvah", "מִצְוָה", "commandment (f)", [{ text: "מִצְוֹת", mark: true }, { text: " יְהוָה" }], "the commandments of the LORD", "מִצְוֹת יְהוָה", "Lev 4:2", "f", ""),
  word("ch26-tahor", "טָהוֹר", "clean, pure", [{ text: "טָהוֹר", mark: true }, { text: " הוּא" }], "he is clean", "טָהוֹר הוּא", "Lev 13:13", "", ""),
  word("ch26-ani", "עָנִי", "poor, humble, afflicted", [{ text: "עָנִי", mark: true }, { text: " וְאֶבְיוֹן" }], "poor and needy", "עָנִי וְאֶבְיוֹן", "Ps 40:18", "", ""),
  word("ch26-tame", "טָמֵא", "unclean", [{ text: "טָמֵא", mark: true }, { text: " הוּא" }], "he is unclean", "טָמֵא הוּא", "Lev 13:11", "", ""),
];

export const CHAPTER_27: VocabWord[] = [
  word("ch27-kanaph", "כָּנָף", "wing, corner, edge (f)", [{ text: "כַּנְפֵי", mark: true }, { text: " הַיּוֹנָה" }], "the wings of the dove", "כַּנְפֵי הַיּוֹנָה", "Ps 68:14", "f", ""),
  word("ch27-ammud", "עַמּוּד", "pillar, column (m)", [{ text: "עַמּוּד", mark: true }, { text: " הֶעָנָן" }], "the pillar of cloud", "עַמּוּד הֶעָנָן", "Exod 13:22", "m", ""),
  word("ch27-sheqer", "שֶׁקֶר", "lie, falsehood, deception (m)", [{ text: "עֵד", mark: true }, { text: " שֶׁקֶר" }], "a false witness", "עֵד שֶׁקֶר", "Exod 20:16", "m", ""),
  word("ch27-gur", "גּוּר", "he sojourned (Q); dwell as a foreigner", [{ text: "וַיָּגָר", mark: true }, { text: " אַבְרָהָם" }], "and Abraham sojourned", "וַיָּגָר אַבְרָהָם", "Gen 21:34", "", ""),
  word("ch27-yaats", "יָעַץ", "he advised (Q); counsel; (Ni) consult together", [{ text: "וַיִּוָּעַץ", mark: true }], "and he took counsel", "וַיִּוָּעַץ", "2 Chr 20:21", "", ""),
  word("ch27-lamad", "לָמַד", "he learned (Q); (Pi) teach", [{ text: "לִמְּדוּ", mark: true }, { text: " אֶת־בְּנֵיכֶם" }], "teach your children", "לִמְּדוּ אֶת־בְּנֵיכֶם", "Deut 11:19", "", ""),
  word("ch27-makhar", "מָכַר", "he sold (Q)", [{ text: "וַיִּמְכְּרֵהוּ", mark: true }], "and they sold him", "וַיִּמְכְּרֵהוּ", "Gen 37:28", "", ""),
  word("ch27-mashal", "מָשַׁל", "he ruled (Q); govern", [{ text: "וְיִמְשֹׁל", mark: true }], "and he shall rule", "וְיִמְשֹׁל", "Gen 3:16", "", ""),
  word("ch27-azar", "עָזַר", "he helped (Q); assist", [{ text: "עָזְרֵנִי", mark: true }], "help me", "עָזְרֵנִי", "Ps 109:26", "", ""),
  word("ch27-qalal", "קָלַל", "he was swift (Q); be small; (Pi) curse", [{ text: "קַלְּלֵנִי", mark: true }], "curse me", "קַלְּלֵנִי", "2 Sam 16:10", "", ""),
  word("ch27-qanah", "קָנָה", "he acquired (Q); buy", [{ text: "קָנִיתִי", mark: true }], "I have acquired", "קָנִיתִי", "Gen 4:1", "", ""),
  word("ch27-shachat", "שָׁחַט", "he slaughtered (Q)", [{ text: "וַיִּשְׁחָטוּ", mark: true }], "and they slaughtered", "וַיִּשְׁחָטוּ", "Exod 12:21", "", ""),
];

export const CHAPTER_28: VocabWord[] = [
  word("ch28-mareh", "מַרְאֶה", "sight, appearance (m)", [{ text: "מַרְאֵה", mark: true }, { text: " כְבוֹד יְהוָה" }], "the appearance of the glory of the LORD", "מַרְאֵה כְבוֹד יְהוָה", "Exod 24:17", "m", ""),
  word("ch28-afar", "עָפָר", "dry earth, dust (m)", [{ text: "עָפָר", mark: true }, { text: " מִן־הָאֲדָמָה" }], "dust from the ground", "עָפָר מִן־הָאֲדָמָה", "Gen 2:7", "m", ""),
  word("ch28-paam", "פַּעַם", "foot, step, time, occurrence (f)", [{ text: "פַּעַם", mark: true }, { text: " אַחַת" }], "one time", "פַּעַם אַחַת", "Gen 18:32", "f", ""),
  word("ch28-yamin", "יָמִין", "right hand, right side, south (f)", [{ text: "יְמִינְךָ", mark: true }], "your right hand", "יְמִינְךָ", "Exod 15:6", "f", ""),
  word("ch28-asar", "אָסַר", "he bound (Q); tie, imprison", [{ text: "וַיַּאַסְרֵהוּ", mark: true }], "and he bound him", "וַיַּאַסְרֵהוּ", "Gen 42:24", "", ""),
  word("ch28-chanan", "חָנַן", "he was gracious (Q); show favor", [{ text: "חָנֵּנִי", mark: true }], "be gracious to me", "חָנֵּנִי", "Ps 51:3", "", ""),
  word("ch28-zaaq", "זָעַק", "he cried out (Q); call for help", [{ text: "וַיִּזְעַק", mark: true }], "and he cried out", "וַיִּזְעַק", "Exod 5:8", "", ""),
  word("ch28-chalah", "חָלָה", "he became weak (Q); be ill", [{ text: "וַיָּחֶל", mark: true }, { text: " חִזְקִיָּהוּ" }], "and Hezekiah became ill", "וַיָּחֶל חִזְקִיָּהוּ", "2 Kgs 20:1", "", ""),
  word("ch28-maas", "מָאַס", "he rejected (Q); refuse, despise", [{ text: "מָאַסְתָּ", mark: true }], "you have rejected", "מָאַסְתָּ", "1 Sam 15:23", "", ""),
  word("ch28-ur", "עוּר", "he awoke (Q); rouse oneself; (Hi) arouse", [{ text: "עוּרָה", mark: true }], "awake", "עוּרָה", "Judg 5:12", "", ""),
  word("ch28-arakh", "עָרַךְ", "he arranged (Q); set in order", [{ text: "וַיַּעֲרֹךְ", mark: true }], "and he arranged", "וַיַּעֲרֹךְ", "Gen 22:9", "", ""),
  word("ch28-rachats", "רָחַץ", "he washed (Q); bathe", [{ text: "וַיִּרְחֲצוּ", mark: true }, { text: " רַגְלֵיהֶם" }], "and they washed their feet", "וַיִּרְחֲצוּ רַגְלֵיהֶם", "Gen 18:4", "", ""),
  word("ch28-negev", "נֶגֶב", "Negev, south, dry country (m)", [{ text: "הַנֶּגֶב", mark: true }], "the Negev", "הַנֶּגֶב", "Gen 12:9", "m", ""),
  word("ch28-chazah", "חָזָה", "he saw (Q); perceive", [{ text: "חָזָה", mark: true }], "he saw", "חָזָה", "Isa 1:1", "", ""),
  word("ch28-sakhal", "שָׂכַל", "he prospered (Hi); have insight, understand", [{ text: "וְהִשְׂכִּיל", mark: true }], "and he will have success", "וְהִשְׂכִּיל", "Isa 52:13", "", ""),
];

export const CHAPTER_29: VocabWord[] = [
  word("ch29-ger", "גֵּר", "sojourner, alien (m)", [{ text: "הַגֵּר", mark: true }], "the sojourner", "הַגֵּר", "Exod 12:49", "m", ""),
  word("ch29-chayah", "חַיָּה", "wild animal, animal (f)", [{ text: "חַיַּת", mark: true }, { text: " הָאָרֶץ" }], "the animals of the earth", "חַיַּת הָאָרֶץ", "Gen 1:25", "f", ""),
  word("ch29-chamor", "חֲמוֹר", "male donkey (m)", [{ text: "חֲמֹרוֹ", mark: true }], "his donkey", "חֲמֹרוֹ", "Gen 22:3", "m", ""),
  word("ch29-yeter", "יֶתֶר", "remainder, remnant (m)", [{ text: "יֶתֶר", mark: true }, { text: " הָעָם" }], "the rest of the people", "יֶתֶר הָעָם", "Judg 7:6", "m", ""),
  word("ch29-or", "עוֹר", "skin, leather (m)", [{ text: "עוֹר", mark: true }], "skin", "עוֹר", "Gen 3:21", "m", ""),
  word("ch29-oz", "עֹז", "strength, power, might (m)", [{ text: "עֻזִּי", mark: true }], "my strength", "עֻזִּי", "Exod 15:2", "m", ""),
  word("ch29-pesha", "פֶּשַׁע", "rebellion, revolt, transgression (m)", [{ text: "פִּשְׁעִי", mark: true }], "my transgression", "פִּשְׁעִי", "Gen 50:17", "m", ""),
  word("ch29-qatseh", "קָצֶה", "end, border, extremity (m)", [{ text: "מִקְצֵה", mark: true }, { text: " הָאָרֶץ" }], "from the end of the earth", "מִקְצֵה הָאָרֶץ", "Deut 28:49", "m", ""),
  word("ch29-simchah", "שִׂמְחָה", "joy, rejoicing (f)", [{ text: "שִׂמְחָה", mark: true }], "joy", "שִׂמְחָה", "Neh 8:17", "f", ""),
  word("ch29-chelev", "חֵלֶב", "fat (m)", [{ text: "חֵלֶב", mark: true }], "fat", "חֵלֶב", "Lev 3:16", "m", ""),
  word("ch29-tamim", "תָּמִים", "whole, complete, blameless", [{ text: "תָּמִים", mark: true }, { text: " הָיָה" }], "he was blameless", "תָּמִים הָיָה", "Gen 6:9", "", ""),
  word("ch29-nachal", "נַחַל", "stream, brook, wadi (m)", [{ text: "נַחַל", mark: true }], "a stream", "נַחַל", "1 Kgs 17:3", "m", ""),
  word("ch29-mashiach", "מָשִׁיחַ", "anointed one (m)", [{ text: "מְשִׁיחַ", mark: true }, { text: " יְהוָה" }], "the anointed of the LORD", "מְשִׁיחַ יְהוָה", "1 Sam 24:7", "m", ""),
  word("ch29-natsar", "נָצַר", "he watched (Q); guard, keep", [{ text: "נְצֹר", mark: true }], "keep", "נְצֹר", "Prov 3:1", "", ""),
];

export const CHAPTER_30: VocabWord[] = [
  word("ch30-delet", "דֶּלֶת", "door (f)", [{ text: "הַדֶּלֶת", mark: true }], "the door", "הַדֶּלֶת", "Gen 19:9", "f", ""),
  word("ch30-daat", "דַּעַת", "knowledge (f)", [{ text: "דַּעַת", mark: true }], "knowledge", "דַּעַת", "Prov 1:7", "f", ""),
  word("ch30-hamon", "הָמוֹן", "tumult, turmoil, multitude (m)", [{ text: "הֲמוֹן", mark: true }], "a multitude", "הֲמוֹן", "Gen 17:4", "m", ""),
  word("ch30-zeroa", "זְרוֹעַ", "arm, forearm (f)", [{ text: "בִּזְרוֹעַ", mark: true }], "with an arm", "בִּזְרוֹעַ", "Exod 6:6", "f", ""),
  word("ch30-keruv", "כְּרוּב", "cherub (m)", [{ text: "הַכְּרֻבִים", mark: true }], "the cherubim", "הַכְּרֻבִים", "Gen 3:24", "m", ""),
  word("ch30-kerem", "כֶּרֶם", "vineyard (m)", [{ text: "כֶּרֶם", mark: true }], "a vineyard", "כֶּרֶם", "Gen 9:20", "m", ""),
  word("ch30-malkhut", "מַלְכוּת", "kingdom, dominion, reign (f)", [{ text: "מַלְכוּתוֹ", mark: true }], "his kingdom", "מַלְכוּתוֹ", "1 Chr 17:14", "f", ""),
  word("ch30-etsah", "עֵצָה", "advice, counsel (f)", [{ text: "עֵצָה", mark: true }], "counsel", "עֵצָה", "2 Sam 15:31", "f", ""),
  word("ch30-chalal", "חָלַל", "he was defiled (Ni); (Pi) profane; (Hi) begin", [{ text: "וַיָּחֶל", mark: true }], "and he began", "וַיָּחֶל", "Gen 9:20", "", ""),
  word("ch30-nagad", "הִגִּיד", "he told (Hi); report, make known", [{ text: "מִי " }, { text: "הִגִּיד", mark: true }, { text: " לְךָ" }], "who told you?", "מִי הִגִּיד לְךָ", "Gen 3:11", "", "נָגַד"),
  word("ch30-shava", "שָׁבַע", "he swore (Ni); take an oath; (Hi) make swear, plead with", [{ text: "וַיִּשָּׁבַע", mark: true }], "and he swore", "וַיִּשָּׁבַע", "Gen 21:31", "", ""),
  word("ch30-shalakh", "הִשְׁלִיךְ", "he threw (Hi); cast", [{ text: "וַיַּשְׁלֵךְ", mark: true }], "and he threw it down", "וַיַּשְׁלֵךְ", "Exod 4:3", "", "שָׁלַךְ"),
];

export const CHAPTER_31: VocabWord[] = [
  word("ch31-aven", "אָוֶן", "wickedness, iniquity (m)", [{ text: "אָוֶן", mark: true }], "wickedness", "אָוֶן", "Isa 1:13", "m", ""),
  word("ch31-otsar", "אוֹצָר", "supply, storehouse, treasure (m)", [{ text: "אוֹצָר", mark: true }], "a storehouse", "אוֹצָר", "Deut 28:12", "m", ""),
  word("ch31-ot", "אוֹת", "sign (f)", [{ text: "הָאוֹת", mark: true }], "the sign", "הָאוֹת", "Exod 4:8", "f", ""),
  word("ch31-goral", "גּוֹרָל", "lot, allotment (m)", [{ text: "גּוֹרָל", mark: true }], "a lot", "גּוֹרָל", "Lev 16:8", "m", ""),
  word("ch31-yeshuah", "יְשׁוּעָה", "deliverance, salvation (f)", [{ text: "יְשׁוּעָה", mark: true }], "salvation", "יְשׁוּעָה", "Exod 15:2", "f", ""),
  word("ch31-miqneh", "מִקְנֶה", "livestock, cattle, possessions (m)", [{ text: "מִקְנֵה", mark: true }], "livestock", "מִקְנֵה", "Gen 13:2", "m", ""),
  word("ch31-mishmeret", "מִשְׁמֶרֶת", "guard, watch, obligation, service (f)", [{ text: "מִשְׁמֶרֶת", mark: true }], "a charge", "מִשְׁמֶרֶת", "Gen 26:5", "f", ""),
  word("ch31-nega", "נֶגַע", "blow, assault, plague (m)", [{ text: "נֶגַע", mark: true }], "a plague", "נֶגַע", "Lev 13:2", "m", ""),
  word("ch31-tsar", "צַר", "adversary, foe (m)", [{ text: "צָרַי", mark: true }], "my foes", "צָרַי", "Ps 3:2", "m", ""),
  word("ch31-shekel", "שֶׁקֶל", "shekel, unit of weight (m)", [{ text: "שֶׁקֶל", mark: true }], "a shekel", "שֶׁקֶל", "Gen 23:15", "m", ""),
  word("ch31-chomah", "חוֹמָה", "city wall (f)", [{ text: "הַחוֹמָה", mark: true }], "the wall", "הַחוֹמָה", "Josh 6:5", "f", ""),
  word("ch31-qorban", "קָרְבָּן", "offering, gift (m)", [{ text: "קָרְבָּן", mark: true }], "an offering", "קָרְבָּן", "Lev 1:2", "m", ""),
  word("ch31-qedem", "קֶדֶם", "east, ancient times (m)", [{ text: "קֶדֶם", mark: true }], "the east", "קֶדֶם", "Gen 2:8", "m", ""),
];

export const CHAPTER_32: VocabWord[] = [
  word("ch32-erez", "אֶרֶז", "cedar (m)", [{ text: "אֲרָזִים", mark: true }], "cedars", "אֲרָזִים", "1 Kgs 5:13", "m", ""),
  word("ch32-tsur", "צוּר", "rock, boulder (m)", [{ text: "הַצּוּר", mark: true }], "the rock", "הַצּוּר", "Exod 17:6", "m", ""),
  word("ch32-qeren", "קֶרֶן", "horn (f)", [{ text: "קֶרֶן", mark: true }], "a horn", "קֶרֶן", "1 Sam 16:1", "f", ""),
  word("ch32-qeshet", "קֶשֶׁת", "bow, rainbow (f)", [{ text: "הַקֶּשֶׁת", mark: true }], "the bow", "הַקֶּשֶׁת", "Gen 9:13", "f", ""),
  word("ch32-peah", "פֵּאָה", "corner, side, edge (f)", [{ text: "פֵּאָה", mark: true }], "a corner", "פֵּאָה", "Lev 19:9", "f", ""),
  word("ch32-shalal", "שָׁלָל", "plunder, spoil (m)", [{ text: "שָׁלָל", mark: true }], "plunder", "שָׁלָל", "Gen 49:27", "m", ""),
  word("ch32-shelem", "שֶׁלֶם", "peace offering (m)", [{ text: "שְׁלָמִים", mark: true }], "peace offerings", "שְׁלָמִים", "Exod 24:5", "m", ""),
  word("ch32-riv", "רִיב", "he strove (Q); contend, quarrel, dispute", [{ text: "וַיָּרֶב", mark: true }], "and he contended", "וַיָּרֶב", "Gen 26:20", "", ""),
  word("ch32-yadah", "הוֹדָה", "he gave thanks (Hi); praise, confess; (Pi) throw, cast", [{ text: "הוֹדוּ", mark: true }, { text: " לַיהוָה" }], "give thanks to the LORD", "הוֹדוּ לַיהוָה", "Ps 136:1", "", "יָדָה"),
  word("ch32-nabat", "הִבִּיט", "he looked (Hi); gaze, regard", [{ text: "וַתַּבֵּט", mark: true }, { text: " אַחֲרָיו" }], "and she looked behind him", "וַתַּבֵּט אַחֲרָיו", "Gen 19:26", "", "נָבַט"),
  word("ch32-shit", "שִׁית", "he set (Q); put, place", [{ text: "שִׁית", mark: true }], "set", "שִׁית", "Gen 3:15", "", ""),
  word("ch32-pala", "נִפְלָא", "he was wonderful (Ni); extraordinary", [{ text: "נִפְלֵאתִי", mark: true }], "I am fearfully made", "נִפְלֵאתִי", "Ps 139:14", "", "פָּלָא"),
];

export const CHAPTER_33: VocabWord[] = [
  word("ch33-beten", "בֶּטֶן", "belly, womb (f)", [{ text: "בִּטְנִי", mark: true }], "my womb", "בִּטְנִי", "Gen 25:23", "f", ""),
  word("ch33-hevel", "הֶבֶל", "breath, vanity, idol (m)", [{ text: "הֶבֶל", mark: true }], "vanity", "הֶבֶל", "Eccl 1:2", "m", ""),
  word("ch33-cherpah", "חֶרְפָּה", "reproach, disgrace, shame (f)", [{ text: "חֶרְפָּה", mark: true }], "a reproach", "חֶרְפָּה", "Gen 34:14", "f", ""),
  word("ch33-mizrach", "מִזְרָח", "sunrise, east (m)", [{ text: "מִזְרָח", mark: true }], "the east", "מִזְרָח", "Josh 4:19", "m", ""),
  word("ch33-givah", "גִּבְעָה", "hill (f)", [{ text: "הַגִּבְעָה", mark: true }], "the hill", "הַגִּבְעָה", "1 Sam 10:5", "f", ""),
  word("ch33-selah", "סֶלָה", "selah, a term in the Psalms", [{ text: "סֶלָה", mark: true }], "selah", "סֶלָה", "Ps 3:3", "", ""),
  word("ch33-shabbat", "שַׁבָּת", "Sabbath, day or period of rest (f)", [{ text: "הַשַּׁבָּת", mark: true }], "the Sabbath", "הַשַּׁבָּת", "Exod 20:8", "f", ""),
  word("ch33-anah", "עָנָה", "he was afflicted (Q); be humbled; (Pi) afflict, oppress", [{ text: "וַיְעַנּוּ", mark: true }], "and they oppressed", "וַיְעַנּוּ", "Exod 1:11", "", ""),
  word("ch33-rakhav", "רָכַב", "he rode (Q); mount and ride", [{ text: "וַיִּרְכַּב", mark: true }], "and he rode", "וַיִּרְכַּב", "Gen 24:61", "", ""),
  word("ch33-mashach", "מָשַׁח", "he anointed (Q); smear", [{ text: "וַיִּמְשָׁח", mark: true }], "and he anointed", "וַיִּמְשָׁח", "1 Sam 16:13", "", ""),
  word("ch33-lin", "לִין", "he lodged (Q); spend the night, stay", [{ text: "וַיָּלֶן", mark: true }], "and he spent the night", "וַיָּלֶן", "Gen 28:11", "", ""),
];

export const CHAPTER_34: VocabWord[] = [
  word("ch34-miqdash", "מִקְדָּשׁ", "sanctuary (m)", [{ text: "מִקְדָּשׁ", mark: true }], "a sanctuary", "מִקְדָּשׁ", "Exod 25:8", "m", ""),
  word("ch34-of", "עוֹף", "flying creatures, birds, insects (m)", [{ text: "עוֹף", mark: true }], "birds", "עוֹף", "Gen 1:20", "m", ""),
  word("ch34-ez", "עֵז", "goat (f)", [{ text: "עֵז", mark: true }], "a goat", "עֵז", "Gen 15:9", "f", ""),
  word("ch34-qir", "קִיר", "wall (m)", [{ text: "הַקִּיר", mark: true }], "the wall", "הַקִּיר", "1 Sam 18:11", "m", ""),
  word("ch34-shofar", "שׁוֹפָר", "ram's horn, trumpet (m)", [{ text: "הַשּׁוֹפָר", mark: true }], "the trumpet", "הַשּׁוֹפָר", "Exod 19:16", "m", ""),
  word("ch34-or", "אוֹר", "light, daylight (m)", [{ text: "אוֹר", mark: true }], "light", "אוֹר", "Gen 1:3", "m", ""),
  word("ch34-lashon", "לָשׁוֹן", "tongue, language (f)", [{ text: "לָשׁוֹן", mark: true }], "a tongue", "לָשׁוֹן", "Gen 10:5", "f", ""),
  word("ch34-peri", "פְּרִי", "fruit, offspring (m)", [{ text: "פְּרִי", mark: true }], "fruit", "פְּרִי", "Gen 1:11", "m", ""),
  word("ch34-rekhev", "רֶכֶב", "chariot, chariotry (m)", [{ text: "רֶכֶב", mark: true }], "a chariot", "רֶכֶב", "Gen 41:43", "m", ""),
  word("ch34-toevah", "תּוֹעֵבָה", "abomination, offensive thing (f)", [{ text: "תּוֹעֵבָה", mark: true }], "an abomination", "תּוֹעֵבָה", "Gen 43:32", "f", ""),
  word("ch34-palal", "הִתְפַּלֵּל", "he prayed (Hith); intercede", [{ text: "וַיִּתְפַּלֵּל", mark: true }], "and he prayed", "וַיִּתְפַּלֵּל", "Gen 20:17", "", "פָּלַל"),
  word("ch34-taqa", "תָּקַע", "he blew a trumpet (Q)", [{ text: "וַיִּתְקַע", mark: true }, { text: " בַּשּׁוֹפָר" }], "and he blew the trumpet", "וַיִּתְקַע בַּשּׁוֹפָר", "Judg 3:27", "", ""),
  word("ch34-taqa-tent", "תָּקַע", "he pitched a tent (Q); drive a peg", [{ text: "וַיִּתְקַע", mark: true }, { text: " אָהֳלוֹ" }], "and he pitched his tent", "וַיִּתְקַע אָהֳלוֹ", "Gen 31:25", "", ""),
];

export const CHAPTER_35: VocabWord[] = [
  word("ch35-barzel", "בַּרְזֶל", "iron (m)", [{ text: "בַּרְזֶל", mark: true }], "iron", "בַּרְזֶל", "Gen 4:22", "m", ""),
  word("ch35-tsarah", "צָרָה", "distress, trouble (f)", [{ text: "צָרָה", mark: true }], "distress", "צָרָה", "Gen 35:3", "f", ""),
  word("ch35-shor", "שׁוֹר", "bull, ox (m)", [{ text: "שׁוֹר", mark: true }], "an ox", "שׁוֹר", "Exod 21:28", "m", ""),
  word("ch35-shulchan", "שֻׁלְחָן", "table (m)", [{ text: "הַשֻּׁלְחָן", mark: true }], "the table", "הַשֻּׁלְחָן", "Exod 25:23", "m", ""),
  word("ch35-tefillah", "תְּפִלָּה", "prayer (f)", [{ text: "תְּפִלָּה", mark: true }], "a prayer", "תְּפִלָּה", "2 Sam 7:27", "f", ""),
  word("ch35-emeq", "עֵמֶק", "valley, plain (m)", [{ text: "הָעֵמֶק", mark: true }], "the valley", "הָעֵמֶק", "Gen 14:17", "m", ""),
  word("ch35-terumah", "תְּרוּמָה", "offering, contribution, tribute (f)", [{ text: "תְּרוּמָה", mark: true }], "a contribution", "תְּרוּמָה", "Exod 25:2", "f", ""),
  word("ch35-bamah", "בָּמָה", "high place (f)", [{ text: "הַבָּמָה", mark: true }], "the high place", "הַבָּמָה", "1 Sam 9:13", "f", ""),
  word("ch35-raav", "רָעָב", "famine, hunger (m)", [{ text: "רָעָב", mark: true }], "a famine", "רָעָב", "Gen 12:10", "m", ""),
  word("ch35-keves", "כֶּבֶשׂ", "lamb, sheep (m)", [{ text: "כֶּבֶשׂ", mark: true }], "a lamb", "כֶּבֶשׂ", "Exod 12:5", "m", ""),
  word("ch35-chalal", "חָלָל", "pierced, slain, defiled", [{ text: "חָלָל", mark: true }], "the slain", "חָלָל", "Num 19:16", "", ""),
  word("ch35-chavah", "הִשְׁתַּחֲוָה", "he bowed down (Hishtaphel); worship", [{ text: "וַיִּשְׁתַּחוּ", mark: true }], "and he bowed down", "וַיִּשְׁתַּחוּ", "Gen 18:2", "", "חָוָה"),
  word("ch35-ed", "עֵד", "witness (m)", [{ text: "עֵד", mark: true }], "a witness", "עֵד", "Gen 31:44", "m", ""),
];

export const CHAPTERS_26_35 = [
  { number: 26, title: "Piel", words: CHAPTER_26 },
  { number: 27, title: "Piel, Weak", words: CHAPTER_27 },
  { number: 28, title: "Pual", words: CHAPTER_28 },
  { number: 29, title: "Pual, Weak", words: CHAPTER_29 },
  { number: 30, title: "Hiphil", words: CHAPTER_30 },
  { number: 31, title: "Hiphil, Weak", words: CHAPTER_31 },
  { number: 32, title: "Hophal", words: CHAPTER_32 },
  { number: 33, title: "Hophal, Weak", words: CHAPTER_33 },
  { number: 34, title: "Hithpael", words: CHAPTER_34 },
  { number: 35, title: "Hithpael, Weak", words: CHAPTER_35 },
] as const;
