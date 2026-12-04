import { useRef, useState } from "react";
import { CHAPTER_3, type VocabWord } from "@/data/chapter3";

const STATUS = ["Picture", "Hebrew", "From the text"] as const;

function clip(word: VocabWord, step: number) {
  return {
    src: step === 2 ? `/vocab/audio/${word.id}-phrase.mp3` : `/vocab/audio/${word.id}.mp3`,
    times: step === 1 ? 2 : 1,
  };
}

export function Lesson({ onVerbs }: { onVerbs: () => void }) {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [needsTap, setNeedsTap] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const leftRef = useRef(1);
  const tokenRef = useRef(0);
  const word = CHAPTER_3[index];

  function play(wordToPlay: VocabWord, stepToPlay: number) {
    const audio = audioRef.current;
    if (!audio) return;
    const { src, times } = clip(wordToPlay, stepToPlay);
    const mine = ++tokenRef.current;
    leftRef.current = times;
    audio.onended = () => {
      if (tokenRef.current !== mine || leftRef.current <= 1) return;
      leftRef.current -= 1;
      window.setTimeout(() => {
        if (tokenRef.current !== mine) return;
        audio.currentTime = 0;
        void audio.play();
      }, 350);
    };
    if (!audio.src.endsWith(src)) audio.src = src;
    audio.currentTime = 0;
    void audio.play().then(
      () => setNeedsTap(false),
      () => setNeedsTap(true),
    );
  }

  function repeat() {
    setDone(false);
    setStep(0);
    play(word, 0);
  }

  function next() {
    if (step < 2) {
      const nextStep = step + 1;
      setStep(nextStep);
      play(word, nextStep);
      return;
    }
    if (index < CHAPTER_3.length - 1) {
      const nextIndex = index + 1;
      setIndex(nextIndex);
      setStep(0);
      play(CHAPTER_3[nextIndex], 0);
      return;
    }
    audioRef.current?.pause();
    setDone(true);
  }

  if (done) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-6 px-5 py-8">
        <p className="text-sm tracking-widest text-muted uppercase">Chapter 3</p>
        <h1 className="font-serif text-4xl leading-tight">Twenty words.</h1>
        <p className="text-lg text-muted">That is the chapter list. Start again from father.</p>
        <button
          type="button"
          className="h-14 rounded-card bg-button font-serif text-lg text-fg"
          onClick={() => {
            setIndex(0);
            setStep(0);
            setDone(false);
            play(CHAPTER_3[0], 0);
          }}
        >
          Start over
        </button>
        <audio ref={audioRef} preload="auto" playsInline />
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-5">
      <header className="flex items-baseline justify-between text-xs tracking-widest text-muted uppercase">
        <span>Chapter 3</span>
        <span>
          {index + 1} / {CHAPTER_3.length}
        </span>
      </header>
      <h1 className="mt-2 mb-4 font-serif text-2xl">Vocabulary</h1>
      <section className="flex flex-1 flex-col gap-3 rounded-card border border-line bg-surface p-3.5">
        <button
          type="button"
          className="relative grid h-60 place-items-center overflow-hidden rounded-2xl bg-paper"
          onClick={() => play(word, step)}
        >
          {word.image ? (
            <img src={word.image} alt="" className="h-full w-full object-contain" />
          ) : null}
          {needsTap ? (
            <span className="absolute inset-x-4 bottom-4 rounded-full bg-ink/80 px-4 py-2 font-serif text-base text-paper">
              Tap to hear
            </span>
          ) : null}
        </button>
        <p className="text-center text-xs tracking-widest text-muted uppercase">{STATUS[step]}</p>
        <p dir="rtl" className="min-h-16 text-center font-hebrew text-5xl leading-tight">
          {step === 1 ? word.he : null}
          {step === 2
            ? word.phrase.map((part, partIndex) =>
                part.mark ? (
                  <span key={partIndex} className="text-mark">
                    {part.text}
                  </span>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )
            : null}
        </p>
        <p className="min-h-7 text-center text-lg text-muted">{step === 2 ? word.phraseEn : ""}</p>
        <p className="min-h-5 text-center text-sm text-muted">{step === 2 ? word.gloss : ""}</p>
        <p className="mt-auto text-right text-sm text-muted">{step === 2 ? word.ref : ""}</p>
      </section>
      <div className="sticky bottom-0 mt-3 bg-surface/90 pt-2 pb-1 backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            className="h-14 rounded-2xl border border-line bg-button font-serif text-lg text-fg"
            onClick={repeat}
          >
            Repeat
          </button>
          <button
            type="button"
            className="h-14 rounded-2xl bg-button font-serif text-lg text-fg"
            onClick={next}
          >
            Next
          </button>
        </div>
        <button
          type="button"
          className="mt-2.5 h-14 w-full rounded-2xl border border-line font-serif text-lg text-fg"
          onClick={onVerbs}
        >
          Chapter 20 · Verbs
        </button>
      </div>
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
