#!/usr/bin/env python3
"""Build the sheltered-reading index from the OSHB Westminster Leningrad Codex.

A verse is stored only when every word can be read with BBH chapters 1–35
together: the lexical lemma is on those vocabulary lists, and every morph
segment is one of the forms those grammar chapters teach.

Keep the segment rules aligned with src/lib/readings.ts.
"""

import json
import re
import sqlite3
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path

ROOT = Path("/workspace")
PDF = Path("/tmp/bbh-vocab.txt")
DB = ROOT / "vendor/oshb/wlc.sqlite"
WLC = ROOT / "vendor/oshb/morphhb-v.2.2/wlc"
OUT = ROOT / "public/readings/verses.json"
CATALOG = ROOT / "src/data/reading-catalog.ts"
NS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"

BOOK_NAMES = {
    "Gen": "Genesis", "Exod": "Exodus", "Lev": "Leviticus", "Num": "Numbers",
    "Deut": "Deuteronomy", "Josh": "Joshua", "Judg": "Judges", "Ruth": "Ruth",
    "1Sam": "1 Samuel", "2Sam": "2 Samuel", "1Kgs": "1 Kings", "2Kgs": "2 Kings",
    "1Chr": "1 Chronicles", "2Chr": "2 Chronicles", "Ezra": "Ezra", "Neh": "Nehemiah",
    "Esth": "Esther", "Job": "Job", "Ps": "Psalm", "Prov": "Proverbs",
    "Eccl": "Ecclesiastes", "Song": "Song of Songs", "Isa": "Isaiah", "Jer": "Jeremiah",
    "Lam": "Lamentations", "Ezek": "Ezekiel", "Dan": "Daniel", "Hos": "Hosea",
    "Joel": "Joel", "Amos": "Amos", "Obad": "Obadiah", "Jonah": "Jonah", "Mic": "Micah",
    "Nah": "Nahum", "Hab": "Habakkuk", "Zeph": "Zephaniah", "Hag": "Haggai",
    "Zech": "Zechariah", "Mal": "Malachi",
}

TITLES = {
    1: "The Hebrew Alphabet",
    2: "The Hebrew Vowels",
    3: "Syllabification and Pronunciation",
    4: "Hebrew Nouns",
    5: "Definite Article and Conjunction Waw",
    6: "Hebrew Prepositions",
    7: "Hebrew Adjectives",
    8: "Hebrew Pronouns",
    9: "Hebrew Pronominal Suffixes",
    10: "Hebrew Construct Chain",
    11: "Hebrew Numbers",
    12: "Introduction to Hebrew Verbs",
    13: "Qal Perfect, Strong Verbs",
    14: "Qal Perfect, Weak Verbs",
    15: "Qal Imperfect, Strong Verbs",
    16: "Qal Imperfect, Weak Verbs",
    17: "Waw Consecutive",
    18: "Qal Imperative, Cohortative, and Jussive",
    19: "Pronominal Suffixes on Verbs",
    20: "Qal Infinitive Construct",
    21: "Qal Infinitive Absolute",
    22: "Qal Participle",
    23: "Sentence Syntax",
    24: "Niphal Stem, Strong Verbs",
    25: "Niphal Stem, Weak Verbs",
    26: "Piel Stem, Strong Verbs",
    27: "Piel Stem, Weak Verbs",
    28: "Pual Stem, Strong Verbs",
    29: "Pual Stem, Weak Verbs",
    30: "Hiphil Stem, Strong Verbs",
    31: "Hiphil Stem, Weak Verbs",
    32: "Hophal Stem, Strong Verbs",
    33: "Hophal Stem, Weak Verbs",
    34: "Hithpael Stem, Strong Verbs",
    35: "Hithpael Stem, Weak Verbs",
}

# OCR consonant repairs, applied before lookup.
FIX = {"חכמח": "חכמה"}

# Consonant string → lexical lemma. Checked before a fuzzy match.
MANUAL = {
    key: value
    for key, value in {
        "ב": "b",
        "כ": "k",
        "ל": "l",
        "בתך": "8432",
        "בתוך": "8432",
        "לפני": "6440",
        "למה": "4100",
        "לבד": "905",
        "וא": "176",
        "מפה": "4294",
        "תמם": "8552",
        "כנא": "3678",
    }.items()
}

DISPLAY_HE = {
    "חכמח": "חָכְמָה",
    "כנא": "כִּסֵּא",
    "מפה": "מַטֶּה",
    "וא": "אוֹ",
    "למה": "לָמָּה",
    "בתך": "בְּתוֹךְ",
    "בתוך": "בְּתוֹךְ",
}

FINALS = str.maketrans("ךםןףץ", "כמנפצ")
NIQQUD = re.compile(r"[\u0591-\u05C7]")
LETTERS = re.compile(r"[^\u05D0-\u05EA]")
CANTILLATION = re.compile(r"[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]")
GUTTURAL = set("אהחע")


def consonants(text: str) -> str:
    bare = NIQQUD.sub("", text)
    bare = LETTERS.sub("", bare)
    return bare.translate(FINALS)


MANUAL = {consonants(key): value for key, value in MANUAL.items()}
FIX = {consonants(key): consonants(value) for key, value in FIX.items()}
DISPLAY_HE = {consonants(key): value for key, value in DISPLAY_HE.items()}


def pointed(text: str) -> str:
    text = CANTILLATION.sub("", text)
    text = text.replace("\u05BC", "")
    text = text.replace("/", "").replace("־", "").replace(" ", "")
    return text


def clean_display(text: str) -> str:
    text = text.replace("/", "")
    text = CANTILLATION.sub("", text)
    return text.strip()


def strong_base(lemma: str) -> str:
    match = re.match(r"\d+", lemma)
    return match.group(0) if match else lemma


def loose_point(point: str) -> str:
    return point.replace("\u05c1", "").replace("\u05c2", "")


def host_surface(surface_raw: str, morph: str) -> str:
    surfaces = surface_raw.split("/")
    bare = morph[1:] if morph[:1] in "HA" else morph
    parts = bare.split("/")
    if len(surfaces) == len(parts):
        for surface, part in zip(surfaces, parts):
            if not part.startswith("S") and (part[:1] in "NVAPD" or (part[:1] == "T" and part != "Td")):
                return surface
        for surface, part in zip(surfaces, parts):
            if part not in {"C", "R", "Rd", "Td"} and not part.startswith("S"):
                return surface
    return max(surfaces, key=lambda surface: (len(consonants(surface)), len(surface)))


def lexical_lemma(lemma: str) -> str:
    return lemma.split("/")[-1].replace(" ", "")


def weakness(cons: str) -> str:
    """BBH weak qal: gutturals (not resh), I-nun, I-yod, hollow, geminate, III-ה/א."""
    if len(cons) < 3:
        return "weak"
    if cons[0] in GUTTURAL or cons[0] in "ני":
        return "weak"
    if cons[1] in GUTTURAL or cons[1] in "וי":
        return "weak"
    if cons[-1] in GUTTURAL or cons[-1] in "הא":
        return "weak"
    if cons[-1] == cons[-2]:
        return "weak"
    return "strong"


def verb_chapter(stem: str, vtype: str, is_weak: bool) -> int | None:
    if stem == "q":
        if vtype == "p":
            return 14 if is_weak else 13
        if vtype == "i":
            return 16 if is_weak else 15
        if vtype in {"w", "q"}:
            return 17
        if vtype in {"v", "h", "j"}:
            return 18
        if vtype == "c":
            return 20
        if vtype == "a":
            return 21
        if vtype in {"r", "s"}:
            return 22
        return None
    stems = {"N": (24, 25), "p": (26, 27), "P": (28, 29), "h": (30, 31), "H": (32, 33), "t": (34, 35)}
    pair = stems.get(stem)
    if pair is None:
        return None
    return pair[1] if is_weak else pair[0]


def nominal_state(seg: str) -> str:
    if seg.startswith("Np"):
        return ""
    if seg[:1] in "NA" and len(seg) >= 5 and seg[4] in "ac":
        return seg[4]
    return ""


def need(grammar: set[int], chapter: int) -> bool:
    return chapter in grammar


def allows(morph: str, lemma: str, grammar: set[int], vocab: set[str], weak: set[str]) -> bool:
    # `morph` is stored without the Hebrew/Aramaic language letter.
    # Aramaic verses are dropped before this is called.
    if not morph:
        return False
    parts = morph.split("/")
    if any(not part for part in parts):
        return False
    has_verb = any(part.startswith("V") for part in parts)
    sequential = False
    for part in parts:
        if len(part) >= 3 and part[0] == "V" and part[2] in "wq":
            sequential = True
            break
    for part in parts:
        if part == "C":
            if not sequential and not need(grammar, 5):
                return False
            continue
        if part == "R":
            if not need(grammar, 6):
                return False
            continue
        if part == "Rd":
            if not need(grammar, 6) or not need(grammar, 5):
                return False
            continue
        if part == "Td":
            if not need(grammar, 5):
                return False
            continue
        if part in {"Ti", "Tr"}:
            if not need(grammar, 8):
                return False
            continue
        if part[0] == "S":
            if not need(grammar, 19 if has_verb else 9):
                return False
            continue
        if part[0] == "V":
            if len(part) < 3:
                return False
            chapter = verb_chapter(part[1], part[2], lemma in weak)
            if chapter is None or not need(grammar, chapter):
                return False
            continue
        if part[0] == "N":
            if not need(grammar, 4):
                return False
            if nominal_state(part) == "c" and not need(grammar, 10):
                return False
            continue
        if part[0] == "A":
            kind = part[1] if len(part) > 1 else ""
            if kind in {"c", "o"}:
                if not need(grammar, 11):
                    return False
            elif not need(grammar, 7):
                return False
            if nominal_state(part) == "c" and not need(grammar, 10):
                return False
            continue
        if part[0] == "P":
            if not need(grammar, 8):
                return False
            continue
        if part == "D" or part[0] == "T":
            continue
        return False
    return lemma in vocab


def is_function_letter(token: str) -> bool:
    return pointed(token) in {"הַ", "הָ", "הֶ", "וְ", "וַ", "וּ", "וָ", "ה"}


def parse_vocab() -> dict[int, list[tuple[str, str]]]:
    text = PDF.read_text(encoding="utf-8")
    text = text.replace("Vocabularies 30-33 – Chapters 32-35", "Vocabulary 30 – Chapter 32")
    lines_in = []
    late_chapter = 32
    for line in text.splitlines():
        mark = re.search(r"\s(\d+)[A-Za-z]+\s*$", line)
        if mark and "Vocabulary 30 – Chapter 32" in "\n".join(lines_in):
            number = int(mark.group(1))
            if number >= 30:
                chapter = number + 2
                if chapter != late_chapter:
                    late_chapter = chapter
                    lines_in.append(f"Vocabulary {number} – Chapter {chapter}")
        lines_in.append(line)
    text = "\n".join(lines_in)
    parts = re.split(r"Vocabulary \d+ – Chapter (\d+)", text)
    chapters: dict[int, list[tuple[str, str]]] = {}
    current = None
    for part in parts:
        if re.fullmatch(r"\d+", part):
            current = int(part)
            chapters[current] = []
            continue
        if current is None:
            continue
        for line in part.splitlines():
            line = line.strip()
            if not line or not re.match(r"[\u0590-\u05FF]", line):
                continue
            bits = re.split(r"\s{2,}|\s(?=[MFmp])", line, maxsplit=1)
            hebrew = bits[0].strip()
            gloss = bits[1].strip() if len(bits) > 1 else ""
            gloss = re.sub(r"^(?:MP|MS|FS|[MFmp]{1,3})\s+", "", gloss)
            gloss = re.sub(r"\s+\d+[A-Za-z]+$", "", gloss).strip(" <>")
            for piece in re.split(r"[\s/]+", hebrew):
                piece = piece.strip(" ־-<>\u05bf")
                if consonants(piece):
                    chapters[current].append((piece, gloss))
    for path in sorted((ROOT / "src/data").glob("chapter*.ts")):
        number = re.search(r"chapter(\d+)", path.name)
        if not number:
            continue
        chapter = int(number.group(1))
        if chapter < 1 or chapter > 35:
            continue
        chapters.setdefault(chapter, [])
        body = path.read_text(encoding="utf-8")
        found = re.findall(r'he:\s*"([^"]+)"\s*,\s*\n\s*gloss:\s*"([^"]+)"', body)
        found += re.findall(r'word\(\s*"[^"]+"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"', body)
        for he, gloss in found:
            chapters[chapter].append((he, gloss))
    return chapters


def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def walk_verse(verse: ET.Element, out: list[ET.Element]) -> None:
    for child in list(verse):
        name = local(child.tag)
        if name == "w":
            if child.get("type") == "x-ketiv":
                continue
            out.append(child)
        elif name == "note":
            for rdg in list(child):
                if local(rdg.tag) == "rdg" and rdg.get("type") == "x-qere":
                    walk_verse(rdg, out)
        elif name == "seg":
            out.append(child)
        else:
            walk_verse(child, out)


def verse_payload(verse: ET.Element) -> tuple[str, list[tuple[str, str]]] | None:
    nodes: list[ET.Element] = []
    walk_verse(verse, nodes)
    pieces: list[str] = []
    words: list[tuple[str, str]] = []
    glue = False
    sof = False
    for node in nodes:
        name = local(node.tag)
        if name == "seg":
            kind = node.get("type") or ""
            if kind == "x-maqqef":
                glue = True
            elif kind == "x-sof-pasuq":
                sof = True
            continue
        morph = node.get("morph") or ""
        lemma = lexical_lemma(node.get("lemma") or "")
        if morph.startswith("A"):
            return None
        text = clean_display("".join(node.itertext()))
        if not text or not lemma or not morph:
            continue
        if glue and pieces:
            pieces[-1] = pieces[-1] + "־" + text
            glue = False
        else:
            pieces.append(text)
            glue = False
        bare = morph[1:] if morph[0] == "H" else morph
        words.append((lemma, bare))
    if not words:
        return None
    text = " ".join(pieces)
    if sof:
        text += "׃"
    return text, words


def main() -> None:
    con = sqlite3.connect(DB)
    by_cons: dict[str, Counter] = {}
    by_point: dict[str, Counter] = {}
    by_loose: dict[str, Counter] = {}
    lemma_loose: dict[str, Counter] = {}
    perfect_cons: dict[str, Counter] = {}
    for surface_raw, lemma, morph, kind in con.execute(
        "select surface_raw, lemma, morph, kind from words where kind != 'ketiv'"
    ):
        lemma = lexical_lemma(lemma)
        lexical = host_surface(surface_raw, morph)
        cons = consonants(lexical)
        point = pointed(lexical)
        folded = loose_point(point)
        if cons:
            by_cons.setdefault(cons, Counter())[lemma] += 1
            by_point.setdefault(point, Counter())[lemma] += 1
            by_loose.setdefault(folded, Counter())[lemma] += 1
            lemma_loose.setdefault(lemma, Counter())[folded] += 1
        if morph.startswith("HV") and "Vqp" in morph and cons:
            perfect_cons.setdefault(lemma, Counter())[cons] += 1

    def sisters(primary: str) -> list[str]:
        forms = lemma_loose.get(primary)
        if not forms:
            return [primary]
        folded = forms.most_common(1)[0][0]
        root = strong_base(primary)
        found = [
            lemma for lemma, count in by_loose[folded].most_common()
            if count >= 10 and "+" not in lemma and strong_base(lemma) == root
        ]
        if primary not in found:
            found.insert(0, primary)
        for extra in {"120": ["121"], "121": ["120"]}.get(primary, []):
            if extra not in found:
                found.append(extra)
        return found

    def resolve_all(token: str) -> list[str]:
        raw = consonants(token)
        cons = FIX.get(raw, raw)
        if cons in MANUAL:
            primary = MANUAL[cons]
        elif cons == raw and pointed(token) in by_point:
            primary = by_point[pointed(token)].most_common(1)[0][0]
        elif cons == raw and loose_point(pointed(token)) in by_loose:
            primary = by_loose[loose_point(pointed(token))].most_common(1)[0][0]
        elif cons in by_cons:
            primary = by_cons[cons].most_common(1)[0][0]
        else:
            return []
        return sisters(primary)

    vocab = parse_vocab()
    catalog_words: dict[int, list[dict]] = {n: [] for n in range(1, 36)}
    missed = []
    for chapter, items in sorted(vocab.items()):
        if chapter < 1 or chapter > 35:
            continue
        seen: set[str] = set()
        for token, gloss in items:
            if is_function_letter(token):
                continue
            lemmas = resolve_all(token)
            if not lemmas or any("/" in lemma for lemma in lemmas):
                missed.append((chapter, token, gloss))
                continue
            raw = consonants(token)
            he = DISPLAY_HE.get(FIX.get(raw, raw), DISPLAY_HE.get(raw, token.split("/")[0].strip("־")))
            for lemma in lemmas:
                if lemma in seen:
                    continue
                seen.add(lemma)
                catalog_words[chapter].append({"lemma": lemma, "he": he, "gloss": gloss})

    def ensure(chapter: int, lemma: str, he: str, gloss: str) -> None:
        if any(item["lemma"] == lemma for item in catalog_words[chapter]):
            return
        catalog_words[chapter].append({"lemma": lemma, "he": he, "gloss": gloss})

    ensure(6, "b", "בְּ", "in, at, with, by")
    ensure(6, "k", "כְּ", "as, like, according to")
    ensure(6, "l", "לְ", "to, for")
    ensure(6, "m", "מִן", "from")
    ensure(6, "853", "אֵת", "direct object marker")
    ensure(6, "854", "אֵת", "with")
    ensure(8, "i", "הֲ", "interrogative")

    print("missed", len(missed))
    for row in missed:
        if row[0] <= 35:
            print(" ", row)

    weak: set[str] = set()
    for words in catalog_words.values():
        for item in words:
            if "to " not in item["gloss"]:
                continue
            root = consonants(item["he"])
            if item["lemma"] in perfect_cons:
                root = perfect_cons[item["lemma"]].most_common(1)[0][0]
            if weakness(root) == "weak":
                weak.add(item["lemma"])

    vocab_lemmas = {item["lemma"] for words in catalog_words.values() for item in words}
    grammar = set(range(1, 36))
    print("weak?", {lemma: (lemma in weak) for lemma in ("398", "1961", "1288", "2388", "559", "1980", "3068")})

    morphs: dict[str, int] = {}
    lemmas: dict[str, int] = {}

    def mid(morph: str) -> int:
        if morph not in morphs:
            morphs[morph] = len(morphs)
        return morphs[morph]

    def lid(lemma: str) -> int:
        if lemma not in lemmas:
            lemmas[lemma] = len(lemmas)
        return lemmas[lemma]

    books = list(BOOK_NAMES)
    verses = []
    total = 0
    blockers: Counter = Counter()
    for book in books:
        path = WLC / f"{book}.xml"
        tree = ET.parse(path)
        for verse in tree.iter(f"{NS}verse"):
            osis = verse.get("osisID") or ""
            bits = osis.split(".")
            if len(bits) != 3:
                continue
            total += 1
            payload = verse_payload(verse)
            if payload is None:
                continue
            text, words = payload
            if any(not allows(morph, lemma, grammar, vocab_lemmas, weak) for lemma, morph in words):
                known = sum(1 for lemma, morph in words if allows(morph, lemma, grammar, vocab_lemmas, weak))
                if known >= max(1, len(words) - 2):
                    for lemma, morph in words:
                        if not allows(morph, lemma, grammar, vocab_lemmas, weak):
                            why = "lex " + lemma if lemma not in vocab_lemmas else "morph " + morph
                            blockers[why] += 1
                            break
                continue
            encoded = [[lid(lemma), mid(morph)] for lemma, morph in words]
            verses.append([books.index(book), int(bits[1]), int(bits[2]), text, encoded])

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "books": books,
        "bookNames": [BOOK_NAMES[book] for book in books],
        "lemmas": [lemma for lemma, _ in sorted(lemmas.items(), key=lambda item: item[1])],
        "morphs": [morph for morph, _ in sorted(morphs.items(), key=lambda item: item[1])],
        "weak": sorted(lemmas[lemma] for lemma in weak if lemma in lemmas),
        "verses": verses,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))
    print("verses", len(verses), "of", total, "file", OUT.stat().st_size)
    print("near misses")
    for key, count in blockers.most_common(25):
        print(f"  {count:4} {key}")

    runs: list[list] = []
    current: list = []
    for row in verses:
        prev = current[-1] if current else None
        if prev and prev[0] == row[0] and prev[1] == row[1] and prev[2] + 1 == row[2] and len(current) < 15:
            current.append(row)
        else:
            if current:
                runs.append(current)
            current = [row]
    if current:
        runs.append(current)
    runs.sort(key=lambda run: (-len(run), run[0][0], run[0][1], run[0][2]))
    print("runs", len(runs), "longest", len(runs[0]) if runs else 0)
    for run in runs[:12]:
        ref = f"{books[run[0][0]]} {run[0][1]}:{run[0][2]}"
        if len(run) > 1:
            ref += f"-{run[-1][2]}"
        print(f"  {len(run):2} {ref} {run[0][3][:80]}")

    lines = [
        "export type ReadingWord = { lemma: string; he: string; gloss: string };",
        "",
        "export const VOCAB_CHAPTERS: { chapter: number; title: string; words: ReadingWord[] }[] = [",
    ]
    for chapter in range(1, 36):
        body = ",".join(
            "{ lemma: " + json.dumps(item["lemma"])
            + ", he: " + json.dumps(item["he"], ensure_ascii=False)
            + ", gloss: " + json.dumps(item["gloss"], ensure_ascii=False) + " }"
            for item in catalog_words[chapter]
        )
        lines.append(
            "  { chapter: %d, title: %s, words: [%s] }," % (chapter, json.dumps(TITLES[chapter]), body)
        )
    lines.append("];")
    lines.append("")
    lines.append("export const GRAMMAR_CHAPTERS: { chapter: number; title: string }[] = [")
    for chapter, title in TITLES.items():
        lines.append("  { chapter: %d, title: %s }," % (chapter, json.dumps(title)))
    lines.append("];")
    CATALOG.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("catalog", CATALOG)

    samples = ["אָב", "בַיִת", "אֵם", "אִם", "שֵם", "שָם", "אֲשֶׁר", "אַשֶׁר", "אֵל", "אָדָם", "אֵת"]
    print("resolve", {token: resolve_all(token) for token in samples})


if __name__ == "__main__":
    main()
