import type { WordMemory } from "@/lib/memory";

let accountId = "pending";
let hydrated = false;
let timer = 0;

export type LearnerSnapshot = {
  memory: Record<string, WordMemory>;
  passed: { vocab: number[]; grammar: number[] };
  pictures: Record<string, string>;
  locks: Record<string, string>;
  vocabPick: number[];
  shown: Record<string, string[]>;
  readings: { vocab: number[]; grammar: number[] };
};

const EMPTY: LearnerSnapshot = {
  memory: {},
  passed: { vocab: [], grammar: [] },
  pictures: {},
  locks: {},
  vocabPick: [],
  shown: {},
  readings: { vocab: [], grammar: [] },
};

const FIELDS = {
  "bbh-memory-v1": "memory",
  "bbh-quiz-v1": "passed",
  "bbh-picture-v1": "pictures",
  "bbh-picture-lock-v1": "locks",
  "bbh-vocab-pick-v1": "vocabPick",
  "bbh-shown-v1": "shown",
  "bbh-readings-v1": "readings",
} as const;

export function hasWork(data: LearnerSnapshot) {
  return (
    Object.keys(data.memory).length > 0 ||
    data.passed.vocab.length > 0 ||
    data.passed.grammar.length > 0 ||
    Object.keys(data.shown).length > 0
  );
}

export function mergeSnapshot(local: LearnerSnapshot, remote: LearnerSnapshot): LearnerSnapshot {
  const memory = { ...remote.memory };
  for (const [id, item] of Object.entries(local.memory)) {
    const other = memory[id];
    if (!other || (item.reviewedAt ?? 0) >= (other.reviewedAt ?? 0)) memory[id] = item;
  }
  const unite = (left: number[], right: number[]) => [...new Set([...left, ...right])];
  return {
    memory,
    passed: { vocab: unite(local.passed.vocab, remote.passed.vocab), grammar: unite(local.passed.grammar, remote.passed.grammar) },
    pictures: { ...remote.pictures, ...local.pictures },
    locks: { ...remote.locks, ...local.locks },
    vocabPick: local.vocabPick.length ? local.vocabPick : remote.vocabPick,
    shown: { ...remote.shown, ...local.shown },
    readings: { vocab: unite(local.readings.vocab, remote.readings.vocab), grammar: unite(local.readings.grammar, remote.readings.grammar) },
  };
}

export function peekSnapshot(id: string): LearnerSnapshot {
  const previous = accountId;
  const wasHydrated = hydrated;
  accountId = id;
  hydrated = false;
  const snap = collectSnapshot();
  accountId = previous;
  hydrated = wasHydrated;
  return snap;
}

const listeners = new Set<() => void>();

export function onAccount(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function publishAccount() {
  for (const listener of listeners) listener();
}

export function bindAccount(id: string) {
  accountId = id;
  hydrated = false;
}

export function scopedKey(base: string) {
  return `${base}:${accountId}`;
}

export function markHydrated() {
  hydrated = true;
}

function readRaw(base: string) {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(scopedKey(base));
}

export function collectSnapshot(): LearnerSnapshot {
  const next = structuredClone(EMPTY);
  for (const [base, field] of Object.entries(FIELDS) as [keyof typeof FIELDS, keyof LearnerSnapshot][]) {
    const raw = readRaw(base);
    if (!raw) continue;
    try {
      next[field] = JSON.parse(raw) as never;
    } catch {
      /* keep the empty value */
    }
  }
  return next;
}

export function applySnapshot(data: LearnerSnapshot) {
  if (typeof localStorage === "undefined") return;
  const saving = hydrated;
  hydrated = false;
  for (const [base, field] of Object.entries(FIELDS) as [keyof typeof FIELDS, keyof LearnerSnapshot][]) {
    localStorage.setItem(scopedKey(base), JSON.stringify(data[field] ?? EMPTY[field]));
  }
  hydrated = saving;
}

function authToken() {
  try {
    return sessionStorage.getItem("grok-auth.bearer-token") || localStorage.getItem("grok-auth.bearer-token");
  } catch {
    return null;
  }
}

let saveStatus = "Sign in, and learned cards are saved to that account.";
const statusListeners = new Set<() => void>();

export function progressStatus() {
  return saveStatus;
}

export function onProgressStatus(listener: () => void) {
  statusListeners.add(listener);
  return () => {
    statusListeners.delete(listener);
  };
}

function setSaveStatus(next: string) {
  saveStatus = next;
  for (const listener of statusListeners) listener();
}

export function noteChange() {
  if (!hydrated || typeof window === "undefined") return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    void flushProgress();
  }, 400);
}

export async function flushProgress() {
  if (!hydrated || typeof window === "undefined") return;
  const headers = new Headers({ "content-type": "application/json" });
  try {
    const token = authToken();
    if (token) headers.set("authorization", `Bearer ${token}`);
  } catch {
    /* cookie sign-in still works */
  }
  try {
    const response = await fetch("/api/progress", {
      method: "POST",
      credentials: "include",
      headers,
      body: JSON.stringify(collectSnapshot()),
    });
    if (response.status === 401) {
      setSaveStatus("Sign in to save these cards to the account. Right now they are only on this phone.");
      return;
    }
    if (!response.ok) {
      setSaveStatus("Could not save to the account.");
      return;
    }
    const body = (await response.json()) as { email?: string };
    setSaveStatus(body.email ? `Saved to ${body.email}.` : "Saved to the account.");
  } catch {
    setSaveStatus("Could not save to the account.");
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => flushProgress());
}

const EXTRA = ["bbh-grammar-pick-v1", "bbh-matching-v1", "bbh-chapter-through-v1"];

export function resetWork() {
  applySnapshot(structuredClone(EMPTY));
  if (typeof localStorage !== "undefined") {
    for (const base of EXTRA) localStorage.removeItem(scopedKey(base));
  }
  noteChange();
}
