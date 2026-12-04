import type { ReactNode } from "react";

function unpointName(text: string): string {
  const out: ({ kind: "L"; letter: string; marks: string } | { kind: "O"; ch: string })[] = [];
  for (let i = 0; i < text.length; ) {
    const ch = text[i];
    if (LETTER.test(ch)) {
      let j = i + 1;
      let marks = "";
      while (j < text.length && !LETTER.test(text[j]) && text[j] !== " " && text[j] !== "\u05BE") {
        marks += text[j];
        j += 1;
      }
      out.push({ kind: "L", letter: ch, marks });
      i = j;
    } else {
      out.push({ kind: "O", ch });
      i += 1;
    }
  }
  let result = "";
  for (let i = 0; i < out.length; ) {
    const window = out.slice(i, i + 4);
    if (window.length === 4 && window.every((token) => token.kind === "L") && window.map((token) => (token.kind === "L" ? token.letter : "")).join("") === "\u05D9\u05D4\u05D5\u05D4") {
      result += "\u05D9\u05D4\u05D5\u05D4";
      i += 4;
      continue;
    }
    const token = out[i];
    result += token.kind === "L" ? token.letter + token.marks : token.ch;
    i += 1;
  }
  return result;
}

const LETTER = /[\u05D0-\u05EA]/;
const MARK = /[\u05B0-\u05BD\u05BF\u05C1\u05C2\u05C7]/;
const VOWEL = new Set(["\u05B0", "\u05B1", "\u05B2", "\u05B3", "\u05B4", "\u05B5", "\u05B6", "\u05B7", "\u05B8", "\u05B9", "\u05BB", "\u05C7"]);
const LONG = new Set(["\u05B5", "\u05B8", "\u05B9"]);

type Cluster = { letter: string; marks: string; at: number };

function clusters(text: string): Cluster[] {
  const out: Cluster[] = [];
  for (let i = 0; i < text.length; i++) {
    if (!LETTER.test(text[i])) continue;
    let end = i + 1;
    while (end < text.length && MARK.test(text[end])) end++;
    out.push({ letter: text[i], marks: text.slice(i + 1, end), at: i });
    i = end - 1;
  }
  return out;
}

function longVowel(cluster: Cluster) {
  if (cluster.letter === "\u05D5" && cluster.marks.includes("\u05BC") && ![...cluster.marks].some((mark) => VOWEL.has(mark))) {
    return true;
  }
  if (cluster.letter === "\u05D5" && cluster.marks.includes("\u05B9")) return true;
  return [...cluster.marks].some((mark) => LONG.has(mark));
}

function isFurtive(text: string, list: Cluster[], index: number) {
  const cluster = list[index];
  if (!"\u05D7\u05E2\u05D4".includes(cluster.letter) || !cluster.marks.includes("\u05B7")) return false;
  const vowels = [...cluster.marks].filter((mark) => VOWEL.has(mark));
  if (vowels.length !== 1) return false;
  const next = text[cluster.at + cluster.letter.length + cluster.marks.length];
  if (next && LETTER.test(next)) return false;
  const previous = list[index - 1];
  return !!previous && longVowel(previous);
}

export function pointed(text: string): ReactNode {
  const plain = unpointName(text);
  const list = clusters(plain);
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;
  list.forEach((cluster, index) => {
    if (!isFurtive(plain, list, index)) return;
    if (cluster.at > cursor) nodes.push(plain.slice(cursor, cluster.at));
    const marks = [...cluster.marks].filter((mark) => mark !== "\u05B7").join("");
    nodes.push(
      <span key={key++} className="relative inline-block leading-[1.375]">
        {cluster.letter}
        {marks}
        <span className="absolute top-[0.12em] left-[0.28em] leading-none">{"\u05B7"}</span>
      </span>,
    );
    cursor = cluster.at + cluster.letter.length + cluster.marks.length;
  });
  if (!nodes.length) return plain;
  if (cursor < plain.length) nodes.push(plain.slice(cursor));
  return nodes;
}
