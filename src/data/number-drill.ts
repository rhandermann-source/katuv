import type { PrepPrompt } from "@/data/preposition-drill";

const HE = [
  "",
  "אֶחָד",
  "שְׁנַיִם",
  "שְׁלֹשָׁה",
  "אַרְבָּעָה",
  "חֲמִשָּׁה",
  "שִׁשָּׁה",
  "שִׁבְעָה",
  "שְׁמֹנָה",
  "תִּשְׁעָה",
  "עֲשָׂרָה",
];

const SUMS: [number, number][] = [
  [1, 1],
  [2, 1],
  [2, 2],
  [3, 1],
  [3, 2],
  [4, 2],
  [4, 3],
  [5, 3],
  [5, 4],
  [6, 4],
  [7, 2],
  [8, 2],
];

const GAPS: [number, number][] = [
  [4, 2],
  [5, 2],
  [5, 4],
  [6, 2],
  [7, 2],
  [8, 2],
  [8, 3],
  [9, 2],
  [9, 4],
  [10, 1],
  [10, 2],
  [10, 6],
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

function near(answer: number) {
  return [answer - 1, answer + 1, answer - 2, answer + 2, answer + 3, answer - 3].filter((value) => value >= 1 && value <= 10 && value !== answer).slice(0, 2);
}

function problem(op: "+" | "-", left: number, right: number): PrepPrompt {
  const answer = op === "+" ? left + right : left - right;
  return {
    id: `num-${op === "+" ? "plus" : "minus"}-${left}-${right}`,
    en: "",
    equation: { left: HE[left], op, right: HE[right] },
    options: shuffle([
      { he: HE[answer], right: true },
      ...near(answer).map((value) => ({ he: HE[value], right: false })),
    ]),
  };
}

export function numberRound(): PrepPrompt[] {
  return shuffle([...SUMS.map(([left, right]) => problem("+", left, right)), ...GAPS.map(([left, right]) => problem("-", left, right))]);
}

export const NUMBER_IDS = [...SUMS.map(([left, right]) => `grammar:num-plus-${left}-${right}`), ...GAPS.map(([left, right]) => `grammar:num-minus-${left}-${right}`)];
