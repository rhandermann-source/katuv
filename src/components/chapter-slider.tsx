import { noteChange, scopedKey } from "@/lib/account";

export const CHAPTER_MAX = 35;
const KEY = "bbh-chapter-through-v1";

export function loadThrough() {
  try {
    const raw = localStorage.getItem(scopedKey(KEY));
    const value = Number(raw);
    if (value >= 1 && value <= CHAPTER_MAX) return value;
  } catch {
    /* start through the early chapters */
  }
  return 11;
}

export function saveThrough(value: number) {
  localStorage.setItem(scopedKey(KEY), String(value));
  noteChange();
}

export function chaptersThrough(through: number) {
  return Array.from({ length: through }, (_, index) => index + 1);
}

export function ChapterSlider({ value, onChange }: { value: number; onChange: (next: number) => void }) {
  return (
    <div className="mt-8">
      <p className="text-center font-serif text-2xl">Chapters 1–{value}</p>
      <input
        type="range"
        min={1}
        max={CHAPTER_MAX}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-4 w-full accent-mark"
      />
      <p className="mt-2 flex justify-between text-xs text-muted">
        <span>1</span>
        <span>{CHAPTER_MAX}</span>
      </p>
    </div>
  );
}
