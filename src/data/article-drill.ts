export type ArticleKind = "qamets" | "patah" | "dagesh" | "segol";

export type ArticleCard = {
  id: string;
  noun: string;
  kind: ArticleKind;
};

const d = "\u05BC";
const circle = "\u25CC";

export const ARTICLE_CHOICES: { kind: ArticleKind; he: string }[] = [
  { kind: "qamets", he: "\u05D4\u05B8" },
  { kind: "patah", he: "\u05D4\u05B7" },
  { kind: "dagesh", he: `\u05D4\u05B7${circle}${d}` },
  { kind: "segol", he: "\u05D4\u05B6" },
];

const CARDS: ArticleCard[] = [
  { id: "melech", noun: "\u05DE\u05B6\u05DC\u05B6\u05DA\u05B0", kind: "dagesh" },
  { id: "sus", noun: "\u05E1\u05D5\u05BC\u05E1", kind: "dagesh" },
  { id: "bayit", noun: "\u05D1\u05BC\u05B7\u05D9\u05B4\u05EA", kind: "dagesh" },
  { id: "davar", noun: "\u05D3\u05BC\u05B8\u05D1\u05B8\u05E8", kind: "dagesh" },
  { id: "kohen", noun: "\u05DB\u05BC\u05B9\u05D4\u05B5\u05DF", kind: "dagesh" },
  { id: "yom", noun: "\u05D9\u05D5\u05B9\u05DD", kind: "dagesh" },
  { id: "yeled", noun: "\u05D9\u05B6\u05DC\u05B6\u05D3", kind: "dagesh" },
  { id: "sefer", noun: "\u05E1\u05B5\u05E4\u05B6\u05E8", kind: "dagesh" },
  { id: "navi", noun: "\u05E0\u05B8\u05D1\u05B4\u05D9\u05D0", kind: "dagesh" },
  { id: "shaar", noun: "\u05E9\u05C1\u05B7\u05E2\u05B7\u05E8", kind: "dagesh" },
  { id: "av", noun: "\u05D0\u05B8\u05D1", kind: "qamets" },
  { id: "adam", noun: "\u05D0\u05B8\u05D3\u05B8\u05DD", kind: "qamets" },
  { id: "eretz", noun: "\u05D0\u05B6\u05E8\u05B6\u05E5", kind: "qamets" },
  { id: "eved", noun: "\u05E2\u05B6\u05D1\u05B6\u05D3", kind: "qamets" },
  { id: "ir", noun: "\u05E2\u05B4\u05D9\u05E8", kind: "qamets" },
  { id: "rosh", noun: "\u05E8\u05B9\u05D0\u05E9\u05C1", kind: "qamets" },
  { id: "har", noun: "\u05D4\u05B7\u05E8", kind: "patah" },
  { id: "hekhal", noun: "\u05D4\u05B5\u05D9\u05DB\u05B8\u05DC", kind: "patah" },
  { id: "herev", noun: "\u05D7\u05B6\u05E8\u05B6\u05D1", kind: "patah" },
  { id: "chodesh", noun: "\u05D7\u05B9\u05D3\u05B6\u05E9\u05C1", kind: "patah" },
  { id: "chayyim", noun: "\u05D7\u05B7\u05D9\u05BC\u05B4\u05D9\u05DD", kind: "patah" },
  { id: "anan", noun: "\u05E2\u05B8\u05E0\u05B8\u05DF", kind: "segol" },
  { id: "chakham", noun: "\u05D7\u05B8\u05DB\u05B8\u05DD", kind: "segol" },
  { id: "chatser", noun: "\u05D7\u05B8\u05E6\u05B5\u05E8", kind: "segol" },
  { id: "harim", noun: "\u05D4\u05B8\u05E8\u05B4\u05D9\u05DD", kind: "segol" },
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

export function articleRound() {
  return shuffle(CARDS);
}

export const ARTICLE_IDS = CARDS.map((card) => `grammar:art-${card.id}`);
