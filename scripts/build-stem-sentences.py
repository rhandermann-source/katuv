#!/usr/bin/env python3
"""Pick short Leningrad clauses for the derived-stem sentence reviews.

A clause must contain the stem. Other words should be BBH vocabulary.
The stem verb may be outside that vocabulary, and so may a noun.
The whole verse is kept only when the clause cannot be cut.
"""

import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path("/workspace")
WLC = ROOT / "vendor/oshb/morphhb-v.2.2/wlc"
CATALOG = ROOT / "src/data/reading-catalog.ts"
TBESH = ROOT / "data/stepbible/TBESH.txt"
KJV = Path("/tmp/en_kjv.json")
OUT = ROOT / "public/readings/stem-sentences.json"
MAP = ROOT / "vendor/oshb/morphhb-v.2.2/wlc/VerseMap.xml"
NS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"
CANTILLATION = re.compile(r"[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]")
MAJOR = set("\u0591\u0592\u0593")
MINOR = set("\u0594\u0595\u0596\u0597\u0598\u059b\u059f")

BOOKS = [
    ("Gen", "gn", "Genesis"), ("Exod", "ex", "Exodus"), ("Lev", "lv", "Leviticus"),
    ("Num", "nm", "Numbers"), ("Deut", "dt", "Deuteronomy"), ("Josh", "js", "Joshua"),
    ("Judg", "jz", "Judges"), ("Ruth", "rt", "Ruth"), ("1Sam", "1sm", "1 Samuel"),
    ("2Sam", "2sm", "2 Samuel"), ("1Kgs", "1rs", "1 Kings"), ("2Kgs", "2rs", "2 Kings"),
    ("1Chr", "1cr", "1 Chronicles"), ("2Chr", "2cr", "2 Chronicles"), ("Ezra", "ed", "Ezra"),
    ("Neh", "ne", "Nehemiah"), ("Esth", "et", "Esther"), ("Job", "jó", "Job"),
    ("Ps", "sl", "Psalm"), ("Prov", "pv", "Proverbs"), ("Eccl", "ec", "Ecclesiastes"),
    ("Song", "ct", "Song of Songs"), ("Isa", "is", "Isaiah"), ("Jer", "jr", "Jeremiah"),
    ("Lam", "lm", "Lamentations"), ("Ezek", "ez", "Ezekiel"), ("Dan", "dn", "Daniel"),
    ("Hos", "os", "Hosea"), ("Joel", "jl", "Joel"), ("Amos", "am", "Amos"),
    ("Obad", "ob", "Obadiah"), ("Jonah", "jn", "Jonah"), ("Mic", "mq", "Micah"),
    ("Nah", "na", "Nahum"), ("Hab", "hc", "Habakkuk"), ("Zeph", "sf", "Zephaniah"),
    ("Hag", "ag", "Haggai"), ("Zech", "zc", "Zechariah"), ("Mal", "ml", "Malachi"),
]

STEMS = {
    "niphal": "N",
    "piel": "p",
    "pual": "P",
    "hiphil": "h",
    "hophal": "H",
    "hithpael": "t",
}


def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def norm_lemma(lemma: str) -> str:
    lemma = lemma.split("/")[-1].replace(" ", "")
    match = re.match(r"0*(\d+)([A-Za-z]*)$", lemma)
    if not match:
        return lemma
    return match.group(1) + match.group(2).lower()


def bare_morph(morph: str) -> str:
    parts = []
    for part in morph.split("/"):
        if part.startswith("H") and len(part) > 1:
            part = part[1:]
        parts.append(part)
    return "/".join(parts)


def is_studied_verb(chapter: int, gloss: str) -> bool:
    text = gloss.strip()
    if re.search(r"(^|[|/ ])(Ni|Pi|Pu|Hi|Ho|Hith|Q)($|[|/ ])", text):
        return True
    if re.search(r"\bto\b", text) or text in {"pray", "be faithful"}:
        return True
    return chapter >= 12 and text == ""


def load_studied_verbs() -> set[str]:
    text = CATALOG.read_text(encoding="utf-8")
    verbs: set[str] = set()
    for block in re.finditer(r'chapter: (\d+), title: "[^"]+", words: \[(.*?)\] \}', text):
        chapter = int(block.group(1))
        if chapter < 12:
            continue
        for lemma, gloss in re.findall(r'lemma: "([^"]+)", he: "[^"]+", gloss: "([^"]*)"', block.group(2)):
            if not is_studied_verb(chapter, gloss):
                continue
            key = norm_lemma(lemma)
            verbs.add(key)
            verbs.add(re.sub(r"[a-z]+$", "", key))
    return verbs


def load_vocab() -> dict[str, list[dict[str, str]]]:
    text = CATALOG.read_text(encoding="utf-8")
    found = re.findall(r'lemma: "([^"]+)", he: "([^"]+)", gloss: "([^"]*)"', text)
    vocab: dict[str, list[dict[str, str]]] = {}
    for lemma, he, gloss in found:
        vocab.setdefault(norm_lemma(lemma), []).append({"he": he, "gloss": gloss})
    return vocab


def load_tbesh() -> dict[str, dict[str, str]]:
    glosses: dict[str, dict[str, str]] = {}
    for line in TBESH.read_text(encoding="utf-8").splitlines():
        if not line.startswith("H"):
            continue
        parts = line.split("\t")
        if len(parts) < 7:
            continue
        key = norm_lemma(parts[0][1:])
        if key in glosses:
            continue
        head = re.sub(r"\s+", " ", parts[6].split(":")[0]).strip()
        meaning = parts[7] if len(parts) > 7 else ""
        glosses[key] = {"he": parts[3], "gloss": head, "meaning": meaning}
    return glosses


STEM_LABEL = {"q": "Qal", "N": "Niphal", "p": "Piel", "P": "Pual", "h": "Hiphil", "H": "Hophal", "t": "Hithpael"}
SUBJECT = {"1cs": "I", "1cp": "we", "2ms": "you", "2fs": "you", "2mp": "you", "2fp": "you", "2cp": "you", "3ms": "he", "3fs": "she", "3mp": "they", "3fp": "they", "3cp": "they"}
WAS = {"1cs": "was", "1cp": "were", "2ms": "were", "2fs": "were", "2mp": "were", "2fp": "were", "2cp": "were", "3ms": "was", "3fs": "was", "3mp": "were", "3fp": "were", "3cp": "were"}
OBJ = {"1cs": "me", "1cp": "us", "2ms": "you", "2fs": "you", "2mp": "you", "2fp": "you", "2cp": "you", "3ms": "him", "3fs": "her", "3mp": "them", "3fp": "them", "3cp": "them"}
LET = {"1cs": "me", "1cp": "us", "2ms": "you", "2fs": "you", "2mp": "you", "2fp": "you", "2cp": "you", "3ms": "him", "3fs": "her", "3mp": "them", "3fp": "them", "3cp": "them"}
REFLEX = {"1cs": "myself", "1cp": "ourselves", "2ms": "yourself", "2fs": "yourself", "2mp": "yourselves", "2fp": "yourselves", "2cp": "yourselves", "3ms": "himself", "3fs": "herself", "3mp": "themselves", "3fp": "themselves", "3cp": "themselves"}
PAST = {
    "see": "saw", "come": "came", "go": "went", "give": "gave", "take": "took", "make": "made", "know": "knew",
    "stand": "stood", "send": "sent", "write": "wrote", "speak": "spoke", "eat": "ate", "drink": "drank",
    "sit": "sat", "rise": "rose", "fall": "fell", "run": "ran", "begin": "began", "bring": "brought",
    "build": "built", "hear": "heard", "leave": "left", "seek": "sought", "teach": "taught", "tell": "told",
    "say": "said", "find": "found", "fight": "fought", "bear": "bore", "break": "broke", "choose": "chose",
    "hide": "hid", "keep": "kept", "meet": "met", "put": "put", "set": "set", "cut": "cut", "let": "let",
    "shut": "shut", "read": "read", "become": "became", "be": "was", "do": "did", "die": "died", "flee": "fled",
    "draw": "drew", "drive": "drove", "hold": "held", "lead": "led", "lose": "lost", "sell": "sold",
    "swear": "swore", "forget": "forgot", "arise": "arose", "sing": "sang", "show": "showed", "get": "got",
    "have": "had", "lie": "lay", "lay": "laid",
}


def stem_phrase(meaning: str, label: str) -> str:
    if not meaning or not label:
        return ""
    text = re.sub(r"<br\s*/?>", "\n", meaning, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    found = re.search(rf"\({re.escape(label)}\)(.*)", text, re.S)
    if not found:
        return ""
    chunk = re.split(r"\((?:Qal|Niphal|Piel|Pual|Hiphil|Hophal|Hithpael|Polel|Hithpolel|Pilpel)\)", found.group(1))[0]
    chunk = re.sub(r"\s+", " ", chunk)
    chunk = re.sub(r"^(?:\s*[0-9]+[a-z0-9]*\)\s*)+", "", chunk).strip(" :;-")
    pieces = [piece.strip(" ;,.") for piece in re.split(r"\s+[0-9]+[a-z0-9]*\)\s*", chunk) if piece.strip(" ;,.")]
    phrase = pieces[0] if pieces else ""
    if len(phrase) > 90:
        phrase = phrase[:87].rsplit(" ", 1)[0]
    return phrase


def bare_phrase(text: str) -> str:
    phrase = re.sub(r"^to\s+", "", text.strip())
    phrase = re.split(r"[,;/]", phrase)[0].strip()
    if " to " in phrase:
        phrase = phrase.rsplit(" to ", 1)[-1].strip()
    phrase = re.split(r"\s+or\s+", phrase)[0].strip()
    return phrase


def reflex(phrase: str, png: str) -> str:
    if "oneself" in phrase:
        return phrase.replace("oneself", REFLEX.get(png, "oneself"))
    return phrase


def past_phrase(phrase: str, png: str) -> str:
    phrase = reflex(phrase, png)
    if phrase.startswith("be "):
        return f"{WAS.get(png, 'was')} {phrase[3:]}"
    head, _, rest = phrase.partition(" ")
    if head in PAST:
        done = PAST[head]
    elif head.endswith("e") and not head.endswith("ee"):
        done = head + "d"
    elif len(head) > 2 and head.endswith("y") and head[-2] not in "aeiou":
        done = head[:-1] + "ied"
    else:
        done = head + "ed"
    return f"{done} {rest}".strip()


def will_phrase(phrase: str, png: str) -> str:
    return "will " + reflex(phrase, png)


def gerund(phrase: str, png: str) -> str:
    if phrase.startswith("be "):
        return phrase[3:]
    phrase = reflex(phrase, png)
    head, _, rest = phrase.partition(" ")
    if head == "be":
        ing = "being"
    elif head.endswith("ie"):
        ing = head[:-2] + "ying"
    elif head.endswith("e") and not head.endswith("ee"):
        ing = head[:-1] + "ing"
    else:
        ing = head + "ing"
    return f"{ing} {rest}".strip()


def person_of(rest: str) -> str:
    if len(rest) >= 3 and rest[0] in "123":
        return rest[:3]
    gender = rest[0] if rest else "m"
    number = rest[1] if len(rest) > 1 else "s"
    if number == "p":
        return "3fp" if gender == "f" else "3mp"
    return "3fs" if gender == "f" else "3ms"


def suffix_png(morph: str) -> str:
    for part in morph.split("/"):
        if part.startswith("S") and len(part) >= 4:
            return part[-3:]
    return ""


def place_object(phrase: str, obj: str) -> str:
    if not obj:
        return phrase
    parts = phrase.split()
    if len(parts) > 1 and parts[-1] in {"off", "away", "out", "forth", "up", "down", "back", "in"}:
        return " ".join([*parts[:-1], obj.strip(), parts[-1]])
    return f"{phrase}{obj}"


def leading_prep(text: str) -> str:
    letters = re.sub(r"[^\u05D0-\u05EA]", "", text).replace("ך", "כ").replace("ם", "מ").replace("ן", "נ").replace("ף", "פ").replace("ץ", "צ")
    if letters.startswith("ו"):
        letters = letters[1:]
    return {"ל": "to", "ב": "in", "כ": "as", "מ": "from"}.get(letters[:1], "to")


def form_english(morph: str, text: str, phrase: str) -> str:
    part = next((piece for piece in morph.split("/") if piece.startswith("V") and len(piece) > 2), "")
    if not part:
        return phrase
    aspect = part[2]
    rest = part[3:]
    png = person_of(rest)
    suffix = suffix_png(morph)
    obj = f" {OBJ[suffix]}" if suffix in OBJ else ""
    conj = any(piece == "C" for piece in morph.split("/"))
    article = any(piece.startswith("Td") for piece in morph.split("/"))
    if aspect in {"a", "c"}:
        prep = leading_prep(text) if aspect == "c" else ""
        if phrase.startswith("be "):
            line = f"to be {phrase[3:]}" if prep in {"", "to"} else f"{prep} being {phrase[3:]}"
        elif prep in {"", "to"}:
            line = "to " + reflex(phrase, png)
        else:
            line = f"{prep} {gerund(phrase, png)}"
    elif aspect in {"r", "s"}:
        word = gerund(phrase, png)
        if suffix and phrase.startswith("be "):
            line = f"{phrase[3:]} to {OBJ.get(suffix, '')}".strip()
        elif suffix:
            line = f"{word}{obj}"
        elif article:
            line = f"the one who is {phrase[3:]}" if phrase.startswith("be ") else f"the one {word}"
        else:
            line = word
    elif aspect == "v":
        bare = reflex(phrase, png)
        line = f"be {bare[3:]}{obj}" if bare.startswith("be ") else place_object(bare, obj)
    elif aspect in {"h", "j"}:
        bare = reflex(phrase, png)
        line = f"let {LET.get(png, 'him')} {bare}{obj}"
    elif aspect == "w":
        line = "and " + place_object(f"{SUBJECT.get(png, 'he')} {past_phrase(phrase, png)}", obj)
        conj = False
    elif aspect == "q":
        line = "and " + place_object(f"{SUBJECT.get(png, 'he')} {will_phrase(phrase, png)}", obj)
        conj = False
    elif aspect == "i":
        line = place_object(f"{SUBJECT.get(png, 'he')} {will_phrase(phrase, png)}", obj)
    else:
        line = place_object(f"{SUBJECT.get(png, 'he')} {past_phrase(phrase, png)}", obj)
    if conj and not line.startswith("and "):
        line = "and " + line
    return re.sub(r"\s+", " ", line).strip()


def step_for(lemma: str, stem: str, tbesh: dict[str, dict[str, str]], fallback_lex: str, fallback_gloss: str) -> tuple[str, str, str]:
    entry = tbesh.get(lemma) or tbesh.get(re.sub(r"[a-z]+$", "", lemma)) or {}
    label = STEM_LABEL.get(stem, "")
    extra = stem_phrase(entry.get("meaning", ""), label)
    head = entry.get("gloss") or fallback_gloss
    lex = entry.get("he") or fallback_lex
    if extra:
        shown = extra if extra.startswith("to ") else f"to {extra}"
        phrase = bare_phrase(shown)
        stem_gloss = phrase if phrase.startswith("to ") else f"to {phrase}"
        gloss = head if stem_gloss == head else f"{head}; {label}: {stem_gloss}"
    else:
        gloss = head
        phrase = bare_phrase(head)
    return lex, gloss, phrase or "do"


def load_kjv() -> dict[str, list[list[str]]]:
    return {item["abbrev"]: item["chapters"] for item in json.loads(KJV.read_text(encoding="utf-8"))}


def load_verse_map() -> dict[str, list[str]]:
    mapped: dict[str, list[str]] = {}
    tree = ET.parse(MAP)
    for node in tree.iter():
        if local(node.tag) != "verse":
            continue
        wlc = node.get("wlc") or ""
        kjv = node.get("kjv") or ""
        if wlc and kjv:
            mapped.setdefault(wlc, []).append(kjv)
    return mapped


def walk(node: ET.Element, out: list[ET.Element]) -> None:
    for child in list(node):
        name = local(child.tag)
        if name == "w":
            if child.get("type") == "x-ketiv":
                continue
            out.append(child)
        elif name == "note":
            for rdg in list(child):
                if local(rdg.tag) == "rdg" and rdg.get("type") == "x-qere":
                    walk(rdg, out)
        elif name == "seg":
            out.append(child)
        else:
            walk(child, out)


def verse_words(verse: ET.Element) -> list[dict]:
    nodes: list[ET.Element] = []
    walk(verse, nodes)
    words: list[dict] = []
    glue = False
    for node in nodes:
        if local(node.tag) == "seg":
            if node.get("type") == "x-maqqef":
                glue = True
            continue
        morph = node.get("morph") or ""
        if morph.startswith("A"):
            return []
        lemma = norm_lemma(node.get("lemma") or "")
        raw = "".join(node.itertext()).strip()
        if not raw or not lemma or not morph:
            continue
        bare = bare_morph(morph)
        shown = CANTILLATION.sub("", raw.replace("/", "")).strip()
        if not shown:
            continue
        nominal = any(part.startswith("N") or part.startswith("A") for part in bare.split("/"))
        words.append({"text": shown, "raw": raw, "maqaf": False, "lemma": lemma, "morph": bare, "nominal": nominal})
        if glue and len(words) >= 2:
            words[-2]["maqaf"] = True
        glue = False
    return words


def accented(word: dict, marks: set[str]) -> bool:
    return any(ch in marks for ch in word["raw"])


def finite(morph: str) -> bool:
    return any(part.startswith("V") and len(part) > 2 and part[2] not in "rsac" for part in morph.split("/"))


def sequential(morph: str) -> bool:
    return any(part.startswith("V") and len(part) > 2 and part[2] in "wq" for part in morph.split("/"))


def stem_hit(morph: str, stem: str) -> bool:
    return any(part.startswith("V") and len(part) > 1 and part[1] == stem for part in morph.split("/"))


def split_on(words: list[dict], marks: set[str], sequential_break: bool) -> list[list[dict]]:
    chunks: list[list[dict]] = []
    current: list[dict] = []
    for word in words:
        if sequential_break and current and sequential(word["morph"]) and any(finite(item["morph"]) for item in current):
            chunks.append(current)
            current = []
        current.append(word)
        if accented(word, marks):
            chunks.append(current)
            current = []
    if current:
        chunks.append(current)
    return [chunk for chunk in chunks if chunk]


def kind_of(word: dict, stem: str, vocab: set[str]) -> str:
    if stem_hit(word["morph"], stem):
        return "target"
    if word["lemma"] in vocab:
        return "known"
    if word["nominal"]:
        return "noun"
    return "other"


def cost(span: list[dict], stem: str, vocab: set[str]) -> tuple[int, int, float, int]:
    known = noun = other = 0
    for word in span:
        kind = kind_of(word, stem, vocab)
        if kind == "known":
            known += 1
        elif kind == "noun":
            noun += 1
        elif kind == "other":
            other += 1
    return (other, noun, -known, len(span))


def trim_edges(span: list[dict], stem: str, vocab: set[str]) -> list[dict]:
    while len(span) > 1 and kind_of(span[0], stem, vocab) == "other":
        span = span[1:]
    while len(span) > 1 and kind_of(span[-1], stem, vocab) == "other":
        span = span[:-1]
    return span


def shrink(clause: list[dict], stem: str, vocab: set[str]) -> list[dict]:
    bits = split_on(clause, MINOR, False)
    span = next(piece for piece in bits if any(stem_hit(word["morph"], stem) for word in piece))
    at = bits.index(span)
    for _ in range(8):
        options = []
        if at > 0:
            options.append((bits[at - 1] + span, -1))
        if at + 1 < len(bits):
            options.append((span + bits[at + 1], 1))
        better = next(
            ((trial, step) for trial, step in options if len(trial) <= 8 and cost(trial, stem, vocab) < cost(span, stem, vocab)),
            None,
        )
        if not better:
            break
        trial, step = better
        span = trial
        if step < 0:
            bits = bits[: at - 1] + [span] + bits[at + 1 :]
            at -= 1
        else:
            bits = bits[:at] + [span] + bits[at + 2 :]
    span = trim_edges(span, stem, vocab)
    if len(span) > 8:
        at = next(index for index, word in enumerate(span) if stem_hit(word["morph"], stem))
        start = min(max(0, at - 3), max(0, len(span) - 8))
        span = span[start : start + 8]
        span = trim_edges(span, stem, vocab)
    if len(span) == 1 and len(clause) > 1:
        at = next(index for index, word in enumerate(clause) if stem_hit(word["morph"], stem))
        span = trim_edges(clause[max(0, at - 2) : at + 3], stem, vocab)
    return span


def choose(words: list[dict], stem: str, vocab: set[str]) -> list[dict] | None:
    if not any(stem_hit(word["morph"], stem) for word in words):
        return None
    clauses = split_on(words, MAJOR, True)
    clause = next(chunk for chunk in clauses if any(stem_hit(word["morph"], stem) for word in chunk))
    if cost(clause, stem, vocab)[0] == 0 and 2 <= len(clause) <= 8:
        return clause
    span = shrink(clause, stem, vocab)
    if not any(stem_hit(word["morph"], stem) for word in span) or len(span) < 2:
        return None
    return span


def english_of(book: str, abbrev: str, chapter: int, number: int, kjv: dict[str, list[list[str]]], mapped: dict[str, list[str]]) -> str:
    refs = mapped.get(f"{book}.{chapter}.{number}") or [f"{book}.{chapter}.{number}"]
    parts = []
    chapters = kjv.get(abbrev) or []
    for ref in refs:
        bits = ref.split(".")
        if len(bits) != 3:
            continue
        chap_match = re.match(r"(\d+)", bits[1])
        verse_match = re.match(r"(\d+)", bits[2])
        if not chap_match or not verse_match:
            continue
        chap = int(chap_match.group(1))
        verse = int(verse_match.group(1))
        if 0 < chap <= len(chapters) and 0 < verse <= len(chapters[chap - 1]):
            text = chapters[chap - 1][verse - 1].strip()
            if text and text not in parts:
                parts.append(text)
    return " ".join(parts)


def lookup(lemma: str, is_verb: bool, vocab: dict[str, list[dict[str, str]]], tbesh: dict[str, dict[str, str]]) -> tuple[str, str]:
    entries = vocab.get(lemma) or vocab.get(re.sub(r"[a-z]+$", "", lemma)) or []
    if is_verb:
        verbal = [entry for entry in entries if entry["gloss"].startswith("to ") or entry["gloss"].startswith("be ")]
        if verbal:
            entries = verbal
    if entries and entries[0]["gloss"]:
        return entries[0]["he"], entries[0]["gloss"]
    step = tbesh.get(lemma) or tbesh.get(re.sub(r"[a-z]+$", "", lemma))
    if step:
        return step["he"], step["gloss"]
    return "", ""


def main() -> None:
    vocab = load_vocab()
    known = set(vocab)
    verbs = load_studied_verbs()
    print("studied verbs", len(verbs))
    tbesh = load_tbesh()
    kjv = load_kjv()
    mapped = load_verse_map()
    pools: dict[str, list[dict]] = {stem: [] for stem in STEMS}

    for book, abbrev, title in BOOKS:
        tree = ET.parse(WLC / f"{book}.xml")
        for verse in tree.iter(f"{NS}verse"):
            parts = (verse.get("osisID") or "").split(".")
            if len(parts) != 3:
                continue
            chapter = int(parts[1])
            number = int(parts[2])
            english = english_of(book, abbrev, chapter, number, kjv, mapped)
            if not english:
                continue
            words = verse_words(verse)
            if len(words) < 2:
                continue
            for stem, code in STEMS.items():
                span = choose(words, code, known)
                if not span:
                    continue
                other, noun, known_bias, length = cost(span, code, known)
                rank = [0, other, abs(length - 5), noun, known_bias]
                lemmas = [word["lemma"] for word in span if stem_hit(word["morph"], code)]
                if not any(lemma in verbs or re.sub(r"[a-z]+$", "", lemma) in verbs for lemma in lemmas):
                    continue
                start = next(index for index, word in enumerate(words) if word is span[0])
                forms = []
                packed = []
                for word in span:
                    is_verb = any(part.startswith("V") for part in word["morph"].split("/"))
                    lex, gloss = lookup(word["lemma"], is_verb, vocab, tbesh)
                    marked = stem_hit(word["morph"], code)
                    if marked:
                        step_lex, step_gloss, phrase = step_for(word["lemma"], code, tbesh, lex or word["text"], gloss)
                        forms.append({
                            "form": form_english(word["morph"], word["text"], phrase),
                            "lex": step_lex,
                            "gloss": step_gloss,
                        })
                    packed.append({
                        "text": word["text"],
                        "maqaf": word["maqaf"],
                        "lex": lex or word["text"],
                        "gloss": gloss,
                        "morph": word["morph"],
                        "mark": marked,
                    })
                pools[stem].append({
                    "id": f"{book}.{chapter}.{number}.{start}",
                    "ref": f"{title} {chapter}:{number}",
                    "en": english,
                    "forms": forms,
                    "lemma": lemmas[0] if lemmas else "",
                    "rank": rank,
                    "words": packed,
                })

    for stem, rows in pools.items():
        rows.sort(key=lambda row: row["rank"])
        picked = []
        counts: dict[str, int] = {}
        seen: set[str] = set()
        cap = 4
        for row in rows:
            if row["id"] in seen or counts.get(row["lemma"], 0) >= cap:
                continue
            seen.add(row["id"])
            counts[row["lemma"]] = counts.get(row["lemma"], 0) + 1
            picked.append(row)
            if len(picked) == 80:
                break
        if len(picked) < 10:
            for row in rows:
                if row["id"] in {item["id"] for item in picked}:
                    continue
                picked.append(row)
                if len(picked) == 10:
                    break
        print(stem, "candidates", len(rows), "kept", len(picked), "verbs", len({row["lemma"] for row in rows}))
        for row in picked[:6]:
            hebrew = "".join(word["text"] + ("־" if word["maqaf"] else " ") for word in row["words"]).strip()
            marked = " ".join(f"{item['form']} [{item['lex']} {item['gloss']}]" for item in row["forms"])
            print(" ", row["lemma"], row["ref"], hebrew[:70])
            print("   ", marked[:140])
        for row in picked:
            row.pop("lemma", None)
            row.pop("rank", None)
        pools[stem] = picked

    OUT.write_text(json.dumps(pools, ensure_ascii=False, separators=(",", ":")))
    print("wrote", OUT, OUT.stat().st_size)


if __name__ == "__main__":
    main()
