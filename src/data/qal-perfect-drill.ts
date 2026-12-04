const q = "\u05B8";
const a = "\u05B7";
const e = "\u05B6";
const i = "\u05B4";
const ts = "\u05B5";
const u = "\u05BB";
const s = "\u05B0";
const d = "\u05BC";
const shin = "\u05E9\u05C1";

const kaf = "\u05DB";
const tav = "\u05EA";
const bet = "\u05D1";
const mem = "\u05DE";
const resh = "\u05E8";
const pe = "\u05E4";
const tet = "\u05D8";
const he = "\u05D4";
const yod = "\u05D9";
const vav = "\u05D5";
const nun = "\u05E0";
const finalMem = "\u05DD";
const finalNun = "\u05DF";

export type QalPrompt = { id: string; en: string; he: string };
export type Stem = "qal" | "niphal" | "piel" | "pual" | "hiphil";

type Bit = { c: string; v?: string; dot?: boolean };

function spell(bits: Bit[]) {
  return bits.map((bit) => bit.c + (bit.dot ? d : "") + (bit.v ?? "")).join("");
}

/** Nine perfect forms, 3ms through 1cp. */
function verb(id: string, gloss: string, forms: string[]): QalPrompt[] {
  const who = ["he", "she", "you (ms)", "you (fs)", "I", "they", "you (mp)", "you (fp)", "we"];
  const keys = ["3ms", "3fs", "2ms", "2fs", "1cs", "3cp", "2mp", "2fp", "1cp"];
  return forms.map((he, index) => {
    const person = who[index];
    const plural = person === "they" || person === "we" || person.startsWith("you");
    const saying = plural && gloss.startsWith("was ") ? `were ${gloss.slice(4)}` : gloss;
    return { id: `${id}-${keys[index]}`, en: `${person} ${saying}`, he };
  });
}

const wrote = verb("ktb", "wrote", [
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: s }, { c: bet }, { c: he, v: q }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: s }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: kaf, v: s, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: kaf, v: s, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: kaf, v: q, dot: true }, { c: tav, v: a }, { c: bet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const kept = verb("smr", "kept", [
  spell([{ c: shin, v: q }, { c: mem, v: a }, { c: resh }]),
  spell([{ c: shin, v: q }, { c: mem, v: s }, { c: resh }, { c: he, v: q }]),
  spell([{ c: shin, v: q }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: q }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: q }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: q }, { c: mem, v: s }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: q }, { c: mem, v: a }, { c: resh, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const judged = verb("spt", "judged", [
  spell([{ c: shin, v: q }, { c: pe, v: a }, { c: tet }]),
  spell([{ c: shin, v: q }, { c: pe, v: s }, { c: tet }, { c: he, v: q }]),
  spell([{ c: shin, v: q }, { c: pe, v: a }, { c: tet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: q }, { c: pe, v: a }, { c: tet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: q }, { c: pe, v: a }, { c: tet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: q }, { c: pe, v: s }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: shin, v: s }, { c: pe, v: a }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: s }, { c: pe, v: a }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: q }, { c: pe, v: a }, { c: tet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const niphalWrote = verb("ktb", "was written", [
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet }, { c: he, v: q }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: s, dot: true }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: nun, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const niphalKept = verb("smr", "was kept", [
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh }, { c: he, v: q }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: s }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const niphalJudged = verb("spt", "was judged", [
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: s, dot: true }, { c: tet }, { c: he, v: q }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: s, dot: true }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: nun, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pielWrote = verb("ktb", "wrote", [
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: ts, dot: true }, { c: bet }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: s, dot: true }, { c: bet }, { c: he, v: q }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: s, dot: true }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: kaf, v: i, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pielKept = verb("smr", "kept", [
  spell([{ c: shin, v: i }, { c: mem, v: ts, dot: true }, { c: resh }]),
  spell([{ c: shin, v: i }, { c: mem, v: s, dot: true }, { c: resh }, { c: he, v: q }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: i }, { c: mem, v: s, dot: true }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: i }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pielJudged = verb("spt", "judged", [
  spell([{ c: shin, v: i }, { c: pe, v: ts, dot: true }, { c: tet }]),
  spell([{ c: shin, v: i }, { c: pe, v: s, dot: true }, { c: tet }, { c: he, v: q }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: i }, { c: pe, v: s, dot: true }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: i }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pualWrote = verb("ktb", "was written", [
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: s, dot: true }, { c: bet }, { c: he, v: q }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: s, dot: true }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: kaf, v: u, dot: true }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pualKept = verb("smr", "was kept", [
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh }]),
  spell([{ c: shin, v: u }, { c: mem, v: s, dot: true }, { c: resh }, { c: he, v: q }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: u }, { c: mem, v: s, dot: true }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: u }, { c: mem, v: a, dot: true }, { c: resh, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const pualJudged = verb("spt", "was judged", [
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet }]),
  spell([{ c: shin, v: u }, { c: pe, v: s, dot: true }, { c: tet }, { c: he, v: q }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: shin, v: u }, { c: pe, v: s, dot: true }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: shin, v: u }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const hiphilWrote = verb("ktb", "caused to write", [
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: i, dot: true }, { c: yod }, { c: bet }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: i, dot: true }, { c: yod }, { c: bet }, { c: he, v: q }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: i, dot: true }, { c: yod }, { c: bet }, { c: vav, dot: true }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: he, v: i }, { c: kaf, v: s }, { c: tav, v: a, dot: true }, { c: bet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const hiphilKept = verb("smr", "caused to keep", [
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: i }, { c: yod }, { c: resh }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: i }, { c: yod }, { c: resh }, { c: he, v: q }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: i }, { c: yod }, { c: resh }, { c: vav, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: mem, v: a }, { c: resh, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const hiphilJudged = verb("spt", "caused to judge", [
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: i, dot: true }, { c: yod }, { c: tet }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: i, dot: true }, { c: yod }, { c: tet }, { c: he, v: q }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: q, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: s, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: i, dot: true }, { c: yod }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: i, dot: true }, { c: yod }, { c: tet }, { c: vav, dot: true }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalMem }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: tav, v: e, dot: true }, { c: finalNun }]),
  spell([{ c: he, v: i }, { c: shin, v: s }, { c: pe, v: a, dot: true }, { c: tet, v: s }, { c: nun }, { c: vav, dot: true }]),
]);

const LABELS: Record<Exclude<Stem, "qal">, string> = {
  niphal: "Niphal",
  piel: "Piel",
  pual: "Pual",
  hiphil: "Hiphil",
};

function tag(stem: Exclude<Stem, "qal">, forms: QalPrompt[]) {
  return forms.map((form) => ({ ...form, id: `${stem}-${form.id}`, en: `${LABELS[stem]} · ${form.en}` }));
}

const BANK: Record<Stem, QalPrompt[][]> = {
  qal: [wrote, kept, judged],
  niphal: [tag("niphal", niphalWrote), tag("niphal", niphalKept), tag("niphal", niphalJudged)],
  piel: [tag("piel", pielWrote), tag("piel", pielKept), tag("piel", pielJudged)],
  pual: [tag("pual", pualWrote), tag("pual", pualKept), tag("pual", pualJudged)],
  hiphil: [tag("hiphil", hiphilWrote), tag("hiphil", hiphilKept), tag("hiphil", hiphilJudged)],
};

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

function oneStem(stem: Stem) {
  const verbs = BANK[stem];
  return shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).map((form, index) => verbs[index % verbs.length][form]);
}

/** Every person-gender-number once, verbs rotating כתב, שמר, שפט. */
export function qalPerfectRound(): QalPrompt[] {
  return oneStem("qal");
}

export function stemRound(stems: Stem[]): QalPrompt[] {
  const prompts = stems.flatMap((stem) => oneStem(stem));
  return stems.length > 1 ? shuffle(prompts) : prompts;
}

export const QAL_PERFECT_IDS = BANK.qal.flatMap((forms) => forms.map((form) => `grammar:${form.id}`));

export function stemIds(stems: Stem[]) {
  return stems.flatMap((stem) => BANK[stem].flatMap((forms) => forms.map((form) => `grammar:${form.id}`)));
}
