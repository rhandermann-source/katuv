import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { returnsSoon, type WordMemory } from "@/lib/memory";

function Chest() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 9.5h16v9.2a1.3 1.3 0 0 1-1.3 1.3H5.3A1.3 1.3 0 0 1 4 18.7V9.5Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.2 9.5 5 5.6A1.5 1.5 0 0 1 6.4 4.7h11.2A1.5 1.5 0 0 1 19 5.6l1.8 3.9" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M4 9.5h16M12 9.5v10.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10.2 13.2h3.6v2.3h-3.6v-2.3Z" fill="currentColor" />
    </svg>
  );
}

export function GradeBar({ onMiss, onHit, onKeep }: { onMiss: () => void; onHit: () => void; onKeep: () => void }) {
  return (
    <div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
        <button type="button" aria-label="I don't know" onClick={onMiss} className="metal-bronze grid h-16 place-items-center rounded-2xl">
          <X size={28} strokeWidth={2.5} />
        </button>
        <button
          type="button"
          aria-label="I know this. Leave it out."
          onClick={onKeep}
          className="metal-gold grid h-11 w-11 place-items-center rounded-2xl"
        >
          <Chest />
        </button>
        <button type="button" aria-label="I knew it this time" onClick={onHit} className="metal-silver grid h-16 place-items-center rounded-2xl">
          <Check size={28} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

export function useSoonQueue<T>(idOf: (item: T) => string) {
  const waiting = useRef<{ item: T; due: number }[]>([]);
  const [pulse, setPulse] = useState(0);
  const [nextDue, setNextDue] = useState(0);

  function sync() {
    setNextDue(waiting.current.length ? Math.min(...waiting.current.map((entry) => entry.due)) : 0);
  }

  function note(item: T, memory: WordMemory) {
    const id = idOf(item);
    waiting.current = waiting.current.filter((entry) => idOf(entry.item) !== id);
    if (returnsSoon(memory)) waiting.current.push({ item, due: memory.due });
    sync();
  }

  function drop(item: T) {
    waiting.current = waiting.current.filter((entry) => idOf(entry.item) !== idOf(item));
    sync();
  }

  function consume(ids: string[]) {
    const gone = new Set(ids);
    waiting.current = waiting.current.filter((entry) => !gone.has(idOf(entry.item)));
    sync();
  }

  function clear() {
    waiting.current = [];
    sync();
  }

  function pendingNow() {
    return waiting.current.length > 0;
  }

  useEffect(() => {
    const id = window.setInterval(() => setPulse((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ready = waiting.current.filter((entry) => entry.due <= Date.now()).map((entry) => entry.item);
  return { note, drop, consume, clear, ready, nextDue, pulse, pending: waiting.current.length > 0, pendingNow };
}

export function waitLabel(due: number, now = Date.now()) {
  const left = Math.max(0, Math.ceil((due - now) / 1000));
  const minutes = Math.floor(left / 60);
  const seconds = left % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
