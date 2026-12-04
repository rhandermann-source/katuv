import type { GrammarForm } from "@/data/grammar13";

const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const ts = "\u05B5";
const i = "\u05B4";
const o = "\u05B9";
const s = "\u05B0";
const hs = "\u05B1";
const hp = "\u05B2";
const d = "\u05BC";
const shin = "\u05E9\u05C1";

const alef = "\u05D0";
const bet = "\u05D1";
const gimel = "\u05D2";
const dalet = "\u05D3";
const he = "\u05D4";
const vav = "\u05D5";
const yod = "\u05D9";
const kaf = "\u05DB";
const lamed = "\u05DC";
const mem = "\u05DE";
const nun = "\u05E0";
const samekh = "\u05E1";
const ayin = "\u05E2";
const pe = "\u05E4";
const tsade = "\u05E6";
const resh = "\u05E8";
const tav = "\u05EA";
const finalKaf = "\u05DA";
const finalMem = "\u05DD";
const finalNun = "\u05DF";
const finalTsade = "\u05E5";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

const king = spell([{ c: he, v: a }, { c: mem, v: a, dot: true }, { c: lamed, v: e }, { c: finalKaf }]);
const lord = spell([{ c: yod, v: s }, { c: he }, { c: vav, v: q }, { c: he }]);
const israel = spell([{ c: yod, v: i }, { c: "\u05E9", v: s + "\u05C2" }, { c: resh, v: q }, { c: alef, v: ts }, { c: lamed }]);
const god = spell([{ c: he, v: q }, { c: alef, v: hs }, { c: lamed, v: o }, { c: he, v: i }, { c: yod }, { c: finalMem }]);
const city = spell([{ c: he, v: q }, { c: ayin, v: i }, { c: yod }, { c: resh }]);
const pharaoh = spell([{ c: pe, v: a, dot: true }, { c: resh, v: s }, { c: ayin, v: o }, { c: he }]);
const sabbath = spell([{ c: he, v: a }, { c: shin, v: a, dot: true }, { c: bet, v: q, dot: true }, { c: tav }]);
const david = spell([{ c: dalet, v: q, dot: true }, { c: vav, v: i }, { c: dalet }]);
const law = spell([{ c: he, v: a }, { c: tav, v: o, dot: true }, { c: resh, v: q }, { c: he }]);
const judah = spell([{ c: yod, v: s }, { c: he }, { c: vav, dot: true }, { c: dalet, v: q }, { c: he }]);
const canaan = spell([{ c: kaf, v: s, dot: true }, { c: nun, v: a }, { c: ayin, v: a }, { c: finalNun }]);
const nations = spell([{ c: he, v: a }, { c: gimel, v: o, dot: true }, { c: yod, v: i }, { c: finalMem }]);
const men = spell([{ c: he, v: q }, { c: alef, v: hp }, { c: nun, v: s }, { c: shin, v: i }, { c: yod }, { c: finalMem }]);
const land = spell([{ c: he, v: q }, { c: alef, v: q }, { c: resh, v: e }, { c: finalTsade }]);

export type ConstructCard = {
  id: string;
  he: string;
  en: string;
  number: "singular" | "plural";
  form: GrammarForm;
};

function phrase(id: string, number: "singular" | "plural", construct: string, absolute: string, en: string): ConstructCard {
  const he = `${construct} ${absolute}`;
  return {
    id,
    he,
    en,
    number,
    form: {
      id,
      who: number,
      he,
      gloss: en,
      say: he,
      sentence: [{ text: construct, mark: true }, { text: ` ${absolute}` }],
      sentenceEn: en,
      sentenceSay: he,
    },
  };
}

const WORDS: ConstructCard[][] = [
  [
    phrase("construct-bayit-sg", "singular", spell([{ c: bet, v: ts, dot: true }, { c: yod }, { c: tav }]), king, "the house of the king"),
    phrase("construct-bayit-pl", "plural", spell([{ c: bet, v: q, dot: true }, { c: tav, v: ts, dot: true }, { c: yod }]), king, "the houses of the king"),
  ],
  [
    phrase("construct-davar-sg", "singular", spell([{ c: dalet, v: s }, { c: bet, v: a }, { c: resh }]), lord, "the word of the LORD"),
    phrase("construct-davar-pl", "plural", spell([{ c: dalet, v: i, dot: true }, { c: bet, v: s }, { c: resh, v: ts }, { c: yod }]), king, "the words of the king"),
  ],
  [
    phrase("construct-ben-sg", "singular", spell([{ c: bet, v: e, dot: true }, { c: finalNun }]), king, "the son of the king"),
    phrase("construct-ben-pl", "plural", spell([{ c: bet, v: s, dot: true }, { c: nun, v: ts }, { c: yod }]), israel, "the sons of Israel"),
  ],
  [
    phrase("construct-yom-sg", "singular", spell([{ c: yod, v: o }, { c: finalMem }]), sabbath, "the day of the Sabbath"),
    phrase("construct-yom-pl", "plural", spell([{ c: yod, v: s }, { c: mem, v: ts }, { c: yod }]), david, "the days of David"),
  ],
  [
    phrase("construct-ish-sg", "singular", spell([{ c: alef, v: i }, { c: yod }, { c: shin }]), god, "the man of God"),
    phrase("construct-ish-pl", "plural", spell([{ c: alef, v: a }, { c: nun, v: s }, { c: shin, v: ts }, { c: yod }]), city, "the men of the city"),
  ],
  [
    phrase("construct-eved-sg", "singular", spell([{ c: ayin, v: e }, { c: bet, v: e }, { c: dalet }]), king, "the servant of the king"),
    phrase("construct-eved-pl", "plural", spell([{ c: ayin, v: a }, { c: bet, v: s }, { c: dalet, v: ts }, { c: yod }]), pharaoh, "the servants of Pharaoh"),
  ],
  [
    phrase("construct-sus-sg", "singular", spell([{ c: samekh }, { c: vav, dot: true }, { c: samekh }]), king, "the horse of the king"),
    phrase("construct-sus-pl", "plural", spell([{ c: samekh }, { c: vav, dot: true }, { c: samekh, v: ts }, { c: yod }]), pharaoh, "the horses of Pharaoh"),
  ],
  [
    phrase("construct-har-sg", "singular", spell([{ c: he, v: a }, { c: resh }]), god, "the mountain of God"),
    phrase("construct-har-pl", "plural", spell([{ c: he, v: q }, { c: resh, v: ts }, { c: yod }]), israel, "the mountains of Israel"),
  ],
  [
    phrase("construct-melek-sg", "singular", spell([{ c: mem, v: e }, { c: lamed, v: e }, { c: finalKaf }]), israel, "the king of Israel"),
    phrase("construct-melek-pl", "plural", spell([{ c: mem, v: a }, { c: lamed, v: s }, { c: kaf, v: ts }, { c: yod }]), land, "the kings of the land"),
  ],
  [
    phrase("construct-shem-sg", "singular", spell([{ c: shin, v: ts }, { c: finalMem }]), lord, "the name of the LORD"),
    phrase("construct-shem-pl", "plural", spell([{ c: shin, v: s }, { c: mem, v: o }, { c: vav }, { c: tav }]), men, "the names of the men"),
  ],
  [
    phrase("construct-sefer-sg", "singular", spell([{ c: samekh, v: ts }, { c: pe, v: e }, { c: resh }]), law, "the book of the law"),
    phrase("construct-sefer-pl", "plural", spell([{ c: samekh, v: i }, { c: pe, v: s }, { c: resh, v: ts }, { c: yod }]), king, "the books of the king"),
  ],
  [
    phrase("construct-derek-sg", "singular", spell([{ c: dalet, v: e, dot: true }, { c: resh, v: e }, { c: finalKaf }]), lord, "the way of the LORD"),
    phrase("construct-derek-pl", "plural", spell([{ c: dalet, v: a, dot: true }, { c: resh, v: s }, { c: kaf, v: ts }, { c: yod }]), king, "the ways of the king"),
  ],
  [
    phrase("construct-ir-sg", "singular", spell([{ c: ayin, v: i }, { c: yod }, { c: resh }]), david, "the city of David"),
    phrase("construct-ir-pl", "plural", spell([{ c: ayin, v: q }, { c: resh, v: ts }, { c: yod }]), judah, "the cities of Judah"),
  ],
  [
    phrase("construct-mitsvah-sg", "singular", spell([{ c: mem, v: i }, { c: tsade, v: s }, { c: vav, v: a }, { c: tav }]), king, "the commandment of the king"),
    phrase("construct-mitsvah-pl", "plural", spell([{ c: mem, v: i }, { c: tsade, v: s }, { c: vav, v: o }, { c: tav }]), lord, "the commandments of the LORD"),
  ],
  [
    phrase("construct-shanah-sg", "singular", spell([{ c: shin, v: s }, { c: nun, v: a }, { c: tav }]), king, "the year of the king"),
    phrase("construct-shanah-pl", "plural", spell([{ c: shin, v: s }, { c: nun, v: o }, { c: vav }, { c: tav }]), king, "the years of the king"),
  ],
  [
    phrase("construct-erets-sg", "singular", spell([{ c: alef, v: e }, { c: resh, v: e }, { c: finalTsade }]), canaan, "the land of Canaan"),
    phrase("construct-erets-pl", "plural", spell([{ c: alef, v: a }, { c: resh, v: s }, { c: tsade, v: o }, { c: vav }, { c: tav }]), nations, "the lands of the nations"),
  ],
];

function shuffle<T>(items: T[]) {
  const next = items.slice();
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

export function constructRound() {
  return shuffle(WORDS).flat();
}

export const CONSTRUCT_IDS = WORDS.flat().map((card) => `grammar:${card.id}`);
