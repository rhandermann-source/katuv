import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { collectSnapshot, flushProgress, onAccount, onProgressStatus, progressStatus, resetWork } from "@/lib/account";
import { CHAPTERS } from "@/data/deck";
import { grammarIds, vocabIds } from "@/data/record";
import { tally, type Standing } from "@/lib/memory";
import { buildPassages, type Corpus } from "@/lib/readings";
import { chaptersThrough } from "@/components/chapter-slider";
import { FlagInbox } from "@/components/flag-button";
import { AccountForm } from "@/components/account-form";

const SLOTS: { key: Standing; label: string }[] = [
  { key: "learned", label: "Learned" },
  { key: "learning", label: "Learning" },
  { key: "unlearned", label: "Unlearned" },
];

function Record({ title, ids, stamp }: { title: string; ids: string[]; stamp: number }) {
  void stamp;
  const counts = tally(ids);
  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl">{title}</h2>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {SLOTS.map((slot) => (
          <div key={slot.key} className="rounded-2xl bg-button px-2 py-4 text-center">
            <p className="font-serif text-3xl">{counts[slot.key]}</p>
            <p className="mt-1 text-xs text-muted">{slot.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Profile({ onExit }: { onExit: () => void }) {
  const snapshot = collectSnapshot();
  const passed = snapshot.passed.vocab.filter((chapter) => CHAPTERS.some((item) => item.number === chapter));
  const [readingIds, setReadingIds] = useState<string[]>([]);
  const [confirm, setConfirm] = useState(false);
  const [stamp, setStamp] = useState(0);
  const [saved, setSaved] = useState(progressStatus());

  useEffect(() => onAccount(() => setStamp((value) => value + 1)), []);
  useEffect(() => onProgressStatus(() => setSaved(progressStatus())), []);
  useEffect(() => {
    void flushProgress();
  }, []);

  useEffect(() => {
    let live = true;
    fetch("/readings/verses.json")
      .then((response) => response.json())
      .then((corpus: Corpus) => {
        if (!live) return;
        const chapters = chaptersThrough(35);
        const labels = buildPassages(corpus, chapters, chapters).map((passage) => `reading:${passage.label}`);
        setReadingIds([...new Set(labels)]);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-6 font-serif text-3xl leading-tight">Your record</h1>
      <section className="mt-8">
        <h2 className="font-serif text-2xl">Account</h2>
        <AccountForm />
        <p className="mt-3 text-sm text-muted">{saved}</p>
      </section>
      <Record title="Vocabulary" ids={vocabIds()} stamp={stamp} />
      <Record title="Grammar" ids={grammarIds()} stamp={stamp} />
      <Record title="Readings" ids={readingIds} stamp={stamp} />
      <p className="mt-4 text-sm leading-relaxed text-muted">
        This app uses spaced repetition to maximize memorization and learn new content. If you are certain that you know a slide, put it in the gold box - this is “learned.” If you know it, but still need to see it again, click the silver button - this will make it appear again, but only after a given time. If you did not know the slide at all, then hit the bronze button.
      </p>
      {passed.length > 0 ? <p className="mt-2 text-sm text-muted">{passed.length} vocabulary chapters passed.</p> : null}
      <button type="button" onClick={() => setConfirm(true)} className="mt-8 h-14 rounded-2xl border border-line font-serif text-lg">
        Reset
      </button>
      <FlagInbox />
      <p className="mt-10 pb-4 text-center font-serif text-sm text-muted italic">
        *Built with the help of AI. Please flag any cards that have errors.
      </p>
      {confirm ? (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/40 px-6">
          <div role="dialog" aria-labelledby="reset-title" className="w-full max-w-sm rounded-3xl bg-paper px-6 py-7 text-black">
            <p id="reset-title" className="text-center font-serif text-2xl leading-snug">
              Are you sure you want to reset your work?
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setConfirm(false)} className="h-12 rounded-2xl border border-line font-serif text-lg">
                No
              </button>
              <button
                type="button"
                onClick={() => {
                  resetWork();
                  setStamp((value) => value + 1);
                  setConfirm(false);
                }}
                className="h-12 rounded-2xl bg-dont font-serif text-lg text-paper"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
