import { noteChange, scopedKey } from "@/lib/account";

const MIN = 60_000;
const DAY = 86_400_000;
/**
 * The first five looks fall inside half an hour. After the fifth,
 * once a day, then every other day for a week, once a week for a month,
 * then once a month.
 */
const STEPS = [
  1 * MIN,
  4 * MIN,
  6 * MIN,
  8 * MIN,
  1 * DAY,
  2 * DAY,
  2 * DAY,
  2 * DAY,
  7 * DAY,
  7 * DAY,
  7 * DAY,
  7 * DAY,
  32 * DAY,
];
const MONTH = 30 * DAY;
const SITTING = 30 * MIN;
const KEPT_FOR = 3650 * DAY;

export type WordMemory = {
  reps: number;
  lapses: number;
  intervalMs?: number;
  intervalDays?: number;
  due: number;
  reviewedAt: number;
  kept?: boolean;
};

export type MemoryBank = Record<string, WordMemory>;
export type Recall = boolean | "keep";
export type Standing = "unlearned" | "learning" | "learned";

export function loadMemory(): MemoryBank {
  if (typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(scopedKey("bbh-memory-v1"));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as MemoryBank;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveMemory(bank: MemoryBank) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(scopedKey("bbh-memory-v1"), JSON.stringify(bank));
  noteChange();
}

function intervalOf(prev: WordMemory | undefined) {
  if (!prev || prev.reps < 1) return 0;
  if (typeof prev.intervalMs === "number" && prev.intervalMs > 0) return prev.intervalMs;
  if (prev.intervalDays && prev.intervalDays > 0) return prev.intervalDays * DAY;
  return 0;
}

export function nextMemory(prev: WordMemory | undefined, recall: Recall, now: number): WordMemory {
  if (recall === "keep") {
    return {
      reps: Math.max(prev?.reps ?? 0, STEPS.length),
      lapses: prev?.lapses ?? 0,
      intervalMs: KEPT_FOR,
      due: now + KEPT_FOR,
      reviewedAt: now,
      kept: true,
    };
  }
  if (!recall) {
    return {
      reps: 0,
      lapses: (prev?.lapses ?? 0) + 1,
      intervalMs: 0,
      due: now,
      reviewedAt: now,
      kept: false,
    };
  }
  const intervalMs = STEPS[Math.min(prev?.reps ?? 0, STEPS.length - 1)];
  return {
    reps: (prev?.reps ?? 0) + 1,
    lapses: prev?.lapses ?? 0,
    intervalMs,
    due: now + intervalMs,
    reviewedAt: now,
    kept: false,
  };
}

export function returnsSoon(memory: WordMemory) {
  return !memory.kept && (memory.intervalMs ?? 0) > 0 && (memory.intervalMs ?? 0) <= SITTING;
}

export function isDue(memory: WordMemory | undefined, now: number) {
  return !memory || (!memory.kept && memory.due <= now);
}

/** A word already seen, whose next review time has arrived. */
export function needsReview(memory: WordMemory | undefined, now: number) {
  return !!memory?.reviewedAt && !memory.kept && memory.due <= now;
}

export function remember(id: string, recall: Recall, now = Date.now()) {
  const bank = loadMemory();
  bank[id] = nextMemory(bank[id], recall, now);
  saveMemory(bank);
  return bank[id];
}

export function standing(memory: WordMemory | undefined, now: number): Standing {
  if (!memory?.reviewedAt) return "unlearned";
  if (memory.kept || memory.due - now > MONTH) return "learned";
  return "learning";
}

export type LearnTone = "red" | "yellow" | "green";

export function learnTone(memory: WordMemory | undefined, now: number): LearnTone {
  const place = standing(memory, now);
  if (place === "learned") return "green";
  if (place === "learning") return "yellow";
  return "red";
}

export function countTones(ids: string[], now = Date.now()) {
  const bank = loadMemory();
  const counts: Record<LearnTone, number> = { red: 0, yellow: 0, green: 0 };
  for (const id of ids) counts[learnTone(bank[id], now)] += 1;
  return counts;
}

export function tallyBank(bank: MemoryBank, ids: string[], now = Date.now()) {
  const counts: Record<Standing, number> = { learned: 0, learning: 0, unlearned: 0 };
  for (const id of ids) counts[standing(bank[id], now)] += 1;
  return counts;
}

export function tally(ids: string[], now = Date.now()) {
  return tallyBank(loadMemory(), ids, now);
}
