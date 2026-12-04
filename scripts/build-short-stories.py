"""Printable PDFs for the short stories. Hebrew is right-aligned; English follows."""

from fpdf import FPDF

FONT = "/usr/share/fonts/truetype/freefont/FreeSerif.ttf"
FONTB = "/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf"
OUT = "/workspace/public/readings"


class Story(FPDF):
    def footer(self):
        self.set_y(-14)
        self.set_font("heb", size=10)
        self.cell(0, 8, str(self.page_no()), align="C")


def build(path, title_he, title_en, blurb, words, note, paras, english):
    pdf = Story(format="A4")
    pdf.add_font("heb", "", FONT)
    pdf.add_font("heb", "B", FONTB)
    pdf.set_text_shaping(True)
    pdf.set_auto_page_break(True, margin=18)
    pdf.set_margins(18, 16, 18)
    pdf.add_page()
    pdf.set_x(pdf.l_margin)
    pdf.set_font("heb", "B", 26)
    pdf.multi_cell(0, 14, title_he, align="R")
    pdf.ln(1)
    pdf.set_font("heb", size=13)
    pdf.multi_cell(0, 7, title_en, align="L")
    pdf.ln(1)
    pdf.set_font("heb", size=11)
    pdf.multi_cell(0, 6, blurb, align="L")
    pdf.ln(3)
    pdf.set_font("heb", "B", 13)
    pdf.multi_cell(0, 8, "New words", align="L")
    pdf.set_font("heb", size=16)
    for he, gloss in words:
        pdf.set_x(pdf.l_margin)
        pdf.multi_cell(0, 9, he, align="R")
        pdf.set_x(pdf.l_margin)
        pdf.set_font("heb", size=11)
        pdf.multi_cell(0, 6, gloss, align="L")
        pdf.set_font("heb", size=16)
        pdf.ln(1)
    pdf.ln(1)
    pdf.set_x(pdf.l_margin)
    pdf.set_font("heb", size=11)
    pdf.multi_cell(0, 6, note, align="L")
    pdf.ln(4)
    pdf.set_font("heb", size=18)
    for para in paras:
        pdf.set_x(pdf.l_margin)
        pdf.multi_cell(0, 11, para, align="R")
        pdf.ln(3)
    pdf.ln(2)
    pdf.set_x(pdf.l_margin)
    pdf.set_font("heb", "B", 13)
    pdf.multi_cell(0, 8, "English", align="L")
    pdf.set_font("heb", size=12)
    for para in english:
        pdf.set_x(pdf.l_margin)
        pdf.multi_cell(0, 6, para, align="L")
        pdf.ln(2)
    pdf.output(path)


def count(paras):
    n = 0
    for para in paras:
        for word in para.replace("־", " ").split():
            word = word.strip(".,:;")
            if any("\u05d0" <= ch <= "\u05ea" for ch in word):
                n += 1
    return n


def main():
    import re
    from pathlib import Path

    src = Path("/workspace/src/data/short-stories.ts").read_text()
    blocks = re.findall(r"paragraphs: \[(.*?)\],", src, re.S)
    stories = [re.findall(r'"((?:[^"\\]|\\.)*)"', block) for block in blocks]
    bread, lion, ant, wolf, stone, donkey = stories
    print(
        "bread", count(bread),
        "lion", count(lion),
        "ant", count(ant),
        "wolf", count(wolf),
        "stone", count(stone),
        "donkey", count(donkey),
    )
    build(
        f"{OUT}/chapter-18.pdf",
        "הָאֵם וְהַלֶּחֶם",
        "The Mother and the Bread",
        "A short story for Basics of Biblical Hebrew, chapter 18. Five words are new. The same commands return: go, take, make, bake, then do not eat.",
        [
            ("חִטָּה", "wheat (f). הַחִטָּה"),
            ("קֶמַח", "flour (m). הַקֶּמַח"),
            ("אָפָה", "to bake. אֵפוּ, נֹאפֶה, וַתֹּאף, אָפִיתִי"),
            ("תַּנּוּר", "oven (m). בַּתַּנּוּר"),
            ("רָעֵב", "hungry. רְעֵבִים"),
        ],
        "אָפָה is a III-ה verb, like עָשָׂה. The plural command is אֵפוּ, not וַתֹּאף. וַתֹּאף is the wayyiqtol, 3fs, with the final ה dropped, as in וַתַּעַשׂ.",
        bread,
        [
            "There was a mother in the land, and she had three sons. The sons sat in the house, and they had no bread.",
            "In the morning the mother called her sons and said to them: Please go to the field. Please take the wheat from the field. The sons said to their mother: We will not go to the field. We will not take the wheat. They sat in the house and did not listen to their mother's voice. So the mother went to the field alone. She took the wheat and returned to the house.",
            "The mother said again to her sons: Please make flour. Please take the wheat and make flour. The sons said: We will not make flour. We will not take the wheat. They sat in the house and did not listen to their mother's voice. So the mother made the flour alone.",
            "The mother said again: Please bake bread. Please put the flour in the oven. The sons said: We will not bake bread. We will not put the flour in the oven. They sat in the house and did not listen to their mother's voice. So the mother put the flour in the oven alone, and she baked bread.",
            "At night the sons saw the bread, and they were hungry. They said to their mother: Please give us some of the bread, for we are hungry. The mother said to them: Do not eat the bread. For you did not go to the field, you did not take the wheat, you did not make flour, and you did not bake bread. I went, and I took the wheat. I made flour, and I baked bread. Today I shall eat the bread, and you shall not eat.",
            "The mother sat and ate the bread alone. The sons sat and did not eat. They heard their mother's word and knew that the thing was not good. Each said to his brother: We will go too. We will take, and we will make, and we will bake.",
        ],
    )
    build(
        f"{OUT}/chapter-19.pdf",
        "הָאַרְיֵה וְהָעַכְבָּר",
        "The Lion and the Mouse",
        "A short story for Basics of Biblical Hebrew, chapter 19. Three words are new. Three strong verbs return with a different suffix: kill, remember, keep.",
        [
            ("אַרְיֵה", "lion (m). הָאַרְיֵה"),
            ("עַכְבָּר", "mouse (m). הָעַכְבָּר"),
            ("רֶשֶׁת", "net (f). הָרֶשֶׁת, בָּרֶשֶׁת"),
        ],
        "The object sits on the verb. שְׁמָרַנִי he kept me. אֶשְׁמָרְךָ I will keep you. אֶשְׁמְרֵהוּ I will keep him. שָׁמְרֵנִי keep me! שְׁמָרוֹ he kept him. The same pattern is on הָרַג and on זָכַר. אֶהֶרְגְךָ is imperfect, 1cs, of הָרַג, plus you. אַל־תַּהַרְגֵנִי do not kill me. אַל־תַּהַרְגֻנִי do not kill me, said to many. אַל־תַּהַרְגֻהוּ do not kill him.",
        lion,
        [
            "There was a great lion in the field, and a little mouse was in the field too. The lion saw the mouse, took him, and said to him: I will kill you.",
            "The mouse said to the lion: Do not kill me. Remember me, and I will remember you. Do not kill me, for I am small. The lion said: I will not kill you. I will remember you. Go. And he sent him.",
            "The mouse came to his house and said: The lion did not kill me. He remembered me, and he sent me. I will remember him all day, for he did not kill me. He did not kill him, and he did not kill me.",
            "And that day men came to the field. They took the lion and put him in a net. They said: We will kill him. The lion said: Do not kill me. He called, and the mouse heard his voice.",
            "The mouse came to the men and said: Do not kill him. Remember him, and keep him. He said to the lion: I remembered you. You did not kill me, and I will keep you. I will keep him, and they will not kill him.",
            "The mouse cut the net, and the lion went out of the net, and the men left. The lion said: You kept me. I will remember you, for I did not kill you, and you kept me.",
            "They both sat in the field. The lion said again: You remembered me, and you kept me. And I will remember you, and I will keep you, and I will not kill you. The mouse said again: He remembered me, and he sent me, and he did not kill me. And I also remembered you, and I kept you.",
            "The mouse said: You sent me, and I kept you. I remembered him, and he remembered me. He did not kill me, and I did not kill you. The mouse kept him, and the lion kept him. Each said to his brother: He kept me, and I also kept him.",
        ],
    )
    build(
        f"{OUT}/chapter-20.pdf",
        "הַנְּמָלָה וְהֶחָגָב",
        "The Ant and the Grasshopper",
        "A short story for Basics of Biblical Hebrew, chapter 20. Four words are new. The same infinitives return: to go, to take, to keep, to eat.",
        [
            ("נְמָלָה", "ant (f). הַנְּמָלָה"),
            ("חָגָב", "grasshopper (m). הֶחָגָב"),
            ("קַיִץ", "summer (m). הַקַּיִץ, בַּקַּיִץ"),
            ("חֹרֶף", "winter (m). הַחֹרֶף, בַּחֹרֶף"),
        ],
        "לְ plus the infinitive is “to” or “in order to”: לִשְׁמֹר, לֶאֱכֹל, לָקַחַת, לָלֶכֶת, לָשֶׁבֶת. בְּ plus the infinitive is “when”: בְּלֶכְתָּהּ when she went, בְּקַחְתָּהּ when she took, בְּלֶכְתִּי when I went, בְּשִׁבְתְּךָ when you sat, בְּבֹא הַחֹרֶף when winter came. כְּ plus the infinitive is “as” or “when”: כִּשְׁמֹעַ, כִּרְאוֹת. לְבִלְתִּי plus the infinitive is “so as not to”: לְבִלְתִּי לֶכֶת, לְבִלְתִּי שְׁמֹר. A suffix on the infinitive tells who does it.",
        ant,
        [
            "There was an ant in the field, and a grasshopper was in the field too. When it was summer, there was bread in the field.",
            "The ant went to take bread, to keep it, to eat in the winter. When she went to the field, she took bread. She returned to the house to keep it there.",
            "The grasshopper saw the ant when she took the bread. He said to her: Go to eat, and do not go to take. Sit to eat today. It is good to sit to eat, and it is not good to go to take.",
            "The ant said: It is not good to sit so as not to keep. I will not sit so as not to go to the field. I will go to take bread, to keep it, to eat in the winter. Go with me.",
            "The grasshopper sat so as not to go to the field, and so as not to take bread, and so as not to keep it. He sat to eat, and not to keep. He did not go with her. When the ant heard his word, she said: Go to take. Go to keep.",
            "The grasshopper said: I will not go to take. I will not go to keep. When the ant saw that he did not go, she went again to take, and again to keep. In the morning she went again. And he sat again so as not to go.",
            "All the days in the summer the ant went to take and to keep, and the grasshopper sat so as not to go and so as not to take. When she went, she took, and when he sat, he did not take. When she saw the bread in the house, she knew that it was good to keep.",
            "When the winter came, the grasshopper had no bread. He came to the ant to eat. He said: Please give me something to eat. She said: When I went, I took, and when you sat, you did not take. I went to keep, and you sat so as not to keep. Today I shall eat, and you shall not eat.",
        ],
    )
    build(
        f"{OUT}/chapter-21.pdf",
        "הַנַּעַר וְהַזְּאֵב",
        "The Boy and the Wolf",
        "A short story for Basics of Biblical Hebrew, chapter 21. Three words are new. The infinitive absolute keeps returning: he surely cried, they surely heard, they surely went.",
        [
            ("זְאֵב", "wolf (m). הַזְּאֵב"),
            ("צָעַק", "to cry out. צָעֹק צָעַק he surely cried"),
            ("רָדַף", "to pursue. רָדוֹף רָדַף he surely pursued"),
        ],
        "The infinitive absolute before a verb of the same root means “surely” or “indeed.” שָׁמוֹעַ שָׁמְעוּ they surely heard. אָכֹל יֹאכַל he will surely eat. מוֹת יָמוּת it will surely die. הָלוֹךְ לֹא הָלְכוּ they surely did not go. זָכוֹר is the absolute used as a command: Remember.",
        wolf,
        [
            "There was a boy in the field, and a flock with him. There was no wolf in the field. The boy did keep the flock.",
            "On the first day the boy surely cried out to the men: A wolf has surely come to the field. It will surely eat the flock. The flock will surely die. The men surely heard. They surely went, they surely pursued, and they surely came to the field. And there was no wolf. It had not come. He did not speak the truth.",
            "On the second day the boy surely cried out again: The wolf has surely come. It will surely eat. The flock will surely die. The men surely heard again. They surely went, they surely pursued, and they surely came. And there was no wolf. He did not speak the truth.",
            "The men said, each to his brother: The boy did not speak the truth. We surely heard, we surely went, we surely pursued, and we surely came. And a wolf did not come. We will surely not go again. We will surely not pursue again. We will surely not come again.",
            "On the third day the wolf did come to the field. The boy surely cried out: It has surely come. It will surely eat the flock. The flock will surely die. The men surely heard, and they surely did not go, they surely did not pursue, and they surely did not come. They said: He did not speak the truth, as on the first day.",
            "The boy sat in the field and said: I surely cried out. I did keep the flock. And the men surely did not go, and they surely did not pursue.",
            "The wolf ate the flock. It did eat. And the flock died. It did die. Remember the thing. The boy surely cried out, and he did not speak the truth. And he surely cried out, and the wolf did come. On the first day he did not speak the truth, and on the third day he spoke the truth.",
        ],
    )
    build(
        f"{OUT}/chapter-22.pdf",
        "הָאִישׁ וְהָאֶבֶן",
        "The Man and the Stone",
        "A short story for Basics of Biblical Hebrew, chapter 22. Two verbs are new, and one noun. People are named by what they are doing.",
        [
            ("חוֹמָה", "wall (f). חוֹמַת הָעִיר"),
            ("נָגַשׁ", "to draw near. נֹגֵשׁ, נֹגֶשֶׁת, נֹגְשִׁים, נֹגְשׁוֹת"),
            ("שָׁפַךְ", "to pour. שֹׁפֵךְ, שֹׁפֶכֶת. Passive שְׁפוּכִים"),
        ],
        "The participle names the one who is doing it. To dwell, the story uses the old verb יָשַׁב: הַיֹּשֵׁב, הַיֹּשֶׁבֶת. To gather, it uses the old verb אָסַף: הָאֹסְפִים, הָאֹסְפוֹת. The two new verbs are נָגַשׁ and שָׁפַךְ. שְׁפוּכִים is passive: the water has been poured.",
        stone,
        [
            "A man came to the wall of the city. Men dwell in the city, and women dwell in the city. The man said to a man who dwells there: Give me bread. The one who dwells said: I will not give. He said to a woman who dwells there: Give me bread. The woman who dwells there said: I will not give.",
            "The man poured water, and he put the stone in the water. He said: I am the one who pours. The water has been poured, and the stone is in the water. Pour bread into the water, pour meat, and we will eat.",
            "He said again to the men who dwell there and to the women who dwell there: You dwell in the city, and you did not give bread. Draw near to the water. Pour, and gather, and we will eat.",
            "The man who dwells there drew near, and he is drawing near to the water. He poured bread into the water that has been poured. He is pouring bread. The woman who dwells there drew near, and she is drawing near. She poured meat into the water. She is pouring meat.",
            "The man who pours said: The man who dwells did not give, and the woman who dwells did not give. And now the man who dwells is drawing near, and the woman who dwells is drawing near. He is pouring, and she is pouring.",
            "More men and women drew near. The men are gathering, and the women are gathering. The men are drawing near, and the women are drawing near. They gathered at the water, and they poured bread and meat. The men are pouring, and the women are pouring.",
            "The men who dwell and the women who dwell sat, and the man who pours was with them. They ate the bread and the meat. They said: The thing is good. The water has been poured, and the stone is in the water, and we have eaten. The man who drew near ate, and the woman who drew near ate, and the men who gather and the women who gather ate.",
            "The man who pours said: I am the one who pours, and the men are the ones who gather, and the women are the ones who gather. The man who drew near gave bread, and the woman who drew near gave meat. The water has been poured, and the stone is in the water. And now the men who dwell are eating, and the women who dwell are eating.",
        ],
    )
    build(
        f"{OUT}/chapter-34.pdf",
        "הַחֲמוֹר וְעוֹר הָאַרְיֵה",
        "The Donkey and the Lion's Skin",
        "A short story for Basics of Biblical Hebrew, chapter 34. Three words are new. The donkey does each thing to himself.",
        [
            ("עֵז", "goat (f). הָעֵז"),
            ("שׁוֹר", "ox (m). הַשּׁוֹר"),
            ("כֶּלֶב", "dog (m). הַכֶּלֶב"),
        ],
        "Hithpael often means to do the thing to oneself. The donkey disguises himself, walks about, makes himself great, and then hides himself. The command is the same word: הִתְחַפֵּשׂ, הִתְהַלֵּךְ, הִתְגַּדֵּל, הִתְחַבֵּא. The one doing it now is מִתְחַפֵּשׂ, מִתְהַלֵּךְ, מִתְגַּדֵּל, מִתְחַבֵּא.",
        donkey,
        [
            "There was a donkey in the field, and a lion's skin in the field. The donkey saw the skin and said: The skin is good.",
            "The donkey said: I will disguise myself in the skin. I will walk about in the field. I will make myself great. And the men will say: He is a lion. And the goat will flee, and the ox will flee, and the dog will not flee.",
            "The donkey disguised himself in the lion's skin. He walked about in the field. He made himself great. He is disguising himself, and he is walking about, and he is making himself great.",
            "The men saw him and said: A lion is walking about in the field. A lion is making himself great. And the men fled from the field. The goat saw him and fled. The ox saw him and fled. The dog heard his voice and did not flee.",
            "On the second day the donkey said again: Disguise yourself. Walk about. Make yourself great. He disguised himself again, he walked about again, and he made himself great again. The men said: He is a lion. And they fled again.",
            "The goat saw him again and fled again. The ox saw him again and fled again. The dog did not flee. The donkey said: I am disguising myself. I am walking about. I am making myself great. And the goat fled, and the ox fled, and the dog did not flee.",
            "A man came to the field and heard the donkey's voice. He said: He is not a lion. He is a donkey. He disguised himself in the skin, and he walked about, and he made himself great, and he is a donkey.",
            "The man said to the donkey: Hide yourself. Do not walk about. Do not make yourself great. The donkey hid himself. He is hiding in the field, and he did not walk about, and he did not make himself great.",
            "The donkey said: I disguised myself, and I walked about, and I made myself great. And now I will hide myself. I will not walk about again. I will not make myself great again.",
            "On the third day the donkey went out, and he disguised himself, and he walked about, and he made himself great. The man heard his voice again and said: Hide yourself. He hid himself again. He did not walk about again. He did not make himself great again.",
            "Remember the thing. The donkey disguised himself, and he walked about, and he made himself great. The men said: He is a lion. And the goat fled, and the ox fled, and the dog did not flee. And he is not a lion. He is a donkey. And he hid himself.",
        ],
    )


if __name__ == "__main__":
    main()
