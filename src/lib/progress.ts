import { noteChange, scopedKey } from "@/lib/account";

export type Track = "vocab" | "grammar";

type Passed = Record<Track, number[]>;

function empty(): Passed {
  return { vocab: [], grammar: [] };
}

function load(): Passed {
  if (typeof localStorage === "undefined") return empty();
  try {
    const raw = localStorage.getItem(scopedKey("bbh-quiz-v1"));
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<Passed>;
    return {
      vocab: Array.isArray(parsed.vocab) ? parsed.vocab : [],
      grammar: Array.isArray(parsed.grammar) ? parsed.grammar : [],
    };
  } catch {
    return empty();
  }
}

export function loadPassed(track: Track) {
  return load()[track];
}

export function markPassed(track: Track, chapter: number) {
  const passed = load();
  if (!passed[track].includes(chapter)) passed[track].push(chapter);
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(scopedKey("bbh-quiz-v1"), JSON.stringify(passed));
    noteChange();
  }
  return passed[track];
}

export function isUnlocked(order: number[], passed: number[], chapter: number) {
  const index = order.indexOf(chapter);
  if (index <= 0) return true;
  return passed.includes(order[index - 1] ?? -1);
}
