import { type ReactNode, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { PARADIGM_FONT, PARADIGM_LETTERS, PARADIGM_MARKS } from "@/data/paradigm-glyphs";
import { STRONG_STEMS, STRONG_VERB, type StrongRow } from "@/data/strong-verb";

const ROOT = "#b3b3b3";
const AFFIX = "#4a4a4a";
const RED = "#c80a0a";
const GREEN = "#148a00";
const PURPLE = "#8d12e6";
const ORANGE = "#e89014";
const BLUE = "#3036f5";
const CYAN = "#00a6d4";

const LETTER = /[\u05D0-\u05EA]/;
const QAMETS = "\u05B8";
const PATAH = "\u05B7";
const HATAF_PATAH = "\u05B2";
const HATAF_QAMETS = "\u05B3";
const HATAF_SEGOL = "\u05B1";
const HIREQ = "\u05B4";
const TSERE = "\u05B5";
const SEGOL = "\u05B6";
const SHEVA = "\u05B0";
const HOLEM = "\u05B9";
const QIBBUTS = "\u05BB";
const DAGESH = "\u05BC";

type Stem = (typeof STRONG_STEMS)[number];
type Cluster = { letter: string; marks: string };

function clusters(text: string): Cluster[] {
  const out: Cluster[] = [];
  for (let i = 0; i < text.length; i += 1) {
    if (!LETTER.test(text[i])) continue;
    let end = i + 1;
    while (end < text.length && !LETTER.test(text[end])) end += 1;
    out.push({ letter: text[i], marks: text.slice(i + 1, end) });
    i = end - 1;
  }
  return out;
}

const ROOT_LETTER = new Set(["\u05E7", "\u05D8", "\u05DC"]);

function hasVowel(marks: string) {
  return [...marks].some((mark) => "\u05B0\u05B1\u05B2\u05B3\u05B4\u05B5\u05B6\u05B7\u05B8\u05B9\u05BB".includes(mark));
}

function qofHasDagesh(parts: Cluster[]) {
  return parts.some((part) => part.letter === "\u05E7" && part.marks.includes(DAGESH));
}

function letterColor(part: Cluster, index: number, parts: Cluster[], stem: Stem) {
  const prev = parts[index - 1];
  const last = index === parts.length - 1;
  const shureq = part.letter === "\u05D5" && part.marks.includes(DAGESH) && !hasVowel(part.marks);
  const holemVav = part.letter === "\u05D5" && part.marks.includes(HOLEM);
  const hireqYod = part.letter === "\u05D9" && !hasVowel(part.marks) && !!prev?.marks.includes(HIREQ) && !last;
  if (hireqYod) return GREEN;
  if (holemVav || (shureq && !last)) return ORANGE;
  if (index === 0 && part.letter === "\u05DE" && stem !== "Qal" && stem !== "Niphal") return CYAN;
  if (stem === "Niphal" && index === 0 && part.letter === "\u05D4") return BLUE;
  if (stem === "Niphal" && index === 0 && part.letter === "\u05E0" && !qofHasDagesh(parts)) return BLUE;
  if ((stem === "Hiphil" || stem === "Hophal") && index === 0 && part.letter === "\u05D4") return BLUE;
  if (stem === "Hithpael" && index === 0 && part.letter === "\u05D4") return BLUE;
  if (stem === "Hithpael" && index === 1 && part.letter === "\u05EA") return BLUE;
  return ROOT_LETTER.has(part.letter) ? ROOT : AFFIX;
}

function vowelColor(mark: string, part: Cluster, index: number, parts: Cluster[], stem: Stem, ink: string) {
  const next = parts[index + 1];
  const suffixYod = !!next && next.letter === "\u05D9" && index + 1 === parts.length - 1 && !hasVowel(next.marks);
  if (mark === DAGESH) return part.letter === "\u05E7" || part.letter === "\u05D8" ? BLUE : ink;
  if (mark === SHEVA) return part.letter === "\u05D8" || part.letter === "\u05DC" ? ink : PURPLE;
  if (mark === HIREQ) return suffixYod ? ink : GREEN;
  if (mark === SEGOL) return part.letter === "\u05EA" || ROOT_LETTER.has(part.letter) ? ink : GREEN;
  if (mark === TSERE) return ink;
  if (mark === HOLEM) {
    if (part.letter === "\u05D5") return ORANGE;
    if (stem === "Qal" && part.letter === "\u05E7") return ORANGE;
    return ink;
  }
  if (mark === QIBBUTS) return ORANGE;
  if (mark === PATAH) {
    if (stem === "Hiphil" && index === 0) return RED;
    if (stem === "Piel" && (part.letter === "\u05E7" || index === 0)) return RED;
    return ink;
  }
  if (mark === QAMETS) {
    if (stem === "Hophal" && index === 0) return ORANGE;
    const passive = parts.some((item) => item.letter === "\u05D5" && item.marks.includes(DAGESH) && !item.marks.includes(HOLEM));
    if (stem === "Qal" && part.letter === "\u05E7" && !passive) return RED;
    if (stem === "Niphal" && part.letter === "\u05E7") return RED;
    return ink;
  }
  return ink;
}

function paint(form: string, stem: Stem) {
  const parts = clusters(form);
  return parts.map((part, index) => {
    const ink = letterColor(part, index, parts, stem);
    const letter = PARADIGM_LETTERS[part.letter];
    const marks = [...part.marks].flatMap((mark) => {
      if (mark === HATAF_PATAH) return [SHEVA, PATAH];
      if (mark === HATAF_QAMETS) return [SHEVA, QAMETS];
      if (mark === HATAF_SEGOL) return [SHEVA, SEGOL];
      return [mark];
    });
    if (!letter) {
      return (
        <span key={`${part.letter}-${index}`}>
          {part.letter}
          {marks.join("")}
        </span>
      );
    }
    const { upm, ascent, descent } = PARADIGM_FONT;
    const height = ascent + descent;
    return (
      <svg
        key={`${part.letter}-${index}`}
        viewBox={`0 ${-ascent} ${letter.advance} ${height}`}
        aria-hidden
        className="inline-block overflow-visible"
        style={{
          width: `${letter.advance / upm}em`,
          height: `${height / upm}em`,
          verticalAlign: `${-descent / upm}em`,
        }}
      >
        <g transform="scale(1,-1)">
          <path d={letter.d} fill={ink} />
          {marks.map((mark, markIndex) => {
            const spec = PARADIGM_MARKS[mark];
            const base = letter.anchors?.[spec?.cls];
            if (!spec || !base) return null;
            const color = vowelColor(mark, part, index, parts, stem, ink);
            return (
              <path
                key={`${mark}-${markIndex}`}
                d={spec.d}
                fill={color}
                transform={`translate(${base[0] - spec.anchor[0]} ${base[1] - spec.anchor[1]})`}
              />
            );
          })}
        </g>
      </svg>
    );
  });
}

function cell(form: string | null, stem: Stem): ReactNode {
  if (!form) return null;
  return paint(form, stem);
}

export function Paradigms({ onExit }: { onExit: () => void }) {
  const [chart, setChart] = useState(false);
  if (chart) return <StrongVerb onExit={() => setChart(false)} />;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-6 text-center font-serif text-3xl leading-tight">Paradigms</h1>
      <div className="mt-10 flex flex-col gap-3">
        <button type="button" onClick={() => setChart(true)} className="h-16 rounded-2xl bg-button font-serif text-xl">
          The Strong Verb
        </button>
      </div>
    </main>
  );
}

function StrongVerb({ onExit }: { onExit: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-3 py-6">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-3 text-center font-serif text-3xl">The Strong Verb</h1>
      <p dir="rtl" className="mt-1 text-center font-hebrew text-5xl text-black">
        קטל
      </p>
      <p className="mt-1 text-center text-sm text-muted">Scroll sideways for every stem.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-paper text-black" style={{ WebkitTextSizeAdjust: "100%" }}>
        <table className="border-collapse text-base">
          <thead>
            <tr className="bg-[#efe4cf] text-base tracking-wide text-[#6b5436]">
              <th className="sticky left-0 z-10 bg-[#efe4cf] px-3 py-3 text-left font-serif font-normal"> </th>
              {STRONG_STEMS.map((stem) => (
                <th key={stem} className="px-3 py-3 font-serif font-normal">
                  {stem}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STRONG_VERB.map((row: StrongRow) => (
              <tr key={`${row.group}-${row.label}`} className="border-t border-[#e4d3b4]">
                <th className="sticky left-0 z-10 bg-[#f7f1e4] px-3 py-2 text-left text-sm font-normal whitespace-nowrap text-[#6b5436]">
                  {row.group} {row.label}
                </th>
                {row.forms.map((form, stem) => (
                  <td key={STRONG_STEMS[stem]} className="px-4 py-3 align-middle whitespace-nowrap">
                    <div
                      dir="rtl"
                      className="flex justify-center font-hebrew text-4xl"
                      style={{ fontKerning: "none", lineHeight: "normal", fontFeatureSettings: '"kern" 0' }}
                    >
                      {cell(form, STRONG_STEMS[stem])}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
