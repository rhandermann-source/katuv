import { useEffect, useState } from "react";
import { ArrowLeft, Download } from "lucide-react";
import { buildPassages, type Corpus, type ReadingPassage, type ReadingToken } from "@/lib/readings";
import { RuthBook } from "@/components/ruth-book";
import { JonahBook } from "@/components/jonah-book";
import { ChapterSlider, chaptersThrough, loadThrough, saveThrough } from "@/components/chapter-slider";
import { LearnMarks } from "@/components/learn-marks";
import { FlagButton } from "@/components/flag-button";
import { GradeBar, useSoonQueue } from "@/components/grade-bar";
import { STORY_DRAWINGS } from "@/components/story-drawings";
import { SHORT_STORIES, type ShortStory } from "@/data/short-stories";
import { GRAMMAR_CHAPTERS } from "@/data/reading-catalog";
import { isDue, loadMemory, remember, returnsSoon } from "@/lib/memory";
import { canHover } from "@/lib/pointer";
import { pointed } from "@/lib/pointed";

function storyGrammar(chapter: number) {
  return GRAMMAR_CHAPTERS.find((item) => item.chapter === chapter)?.title ?? "";
}

function HebrewVerse({ verse }: { verse: ReadingPassage["verses"][number] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <p
      dir="rtl"
      className="mb-4 rounded-2xl bg-paper px-4 py-3 text-right font-hebrew text-3xl leading-relaxed text-black"
    >
      <span className="me-2 align-super font-serif text-sm text-[#6b5436]">{verse.verse}</span>
      {verse.words.map((word, index) => (
        <span
          key={`${word.text}-${index}`}
          className="relative cursor-help touch-manipulation"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setOpen(index);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            setOpen((current) => (current === index ? null : current));
          }}
          onPointerUp={(event) => {
            if (event.pointerType === "mouse") return;
            event.preventDefault();
            setOpen((current) => (current === index ? null : index));
          }}
          onClick={() => {
            if (!canHover()) return;
            setOpen((current) => (current === index ? null : index));
          }}
        >
          {pointed(word.text)}
          {word.maqaf ? "־" : " "}
          {open === index ? <MorphPopup word={word} /> : null}
        </span>
      ))}
    </p>
  );
}

function MorphPopup({ word }: { word: ReadingToken }) {
  return (
    <span className="absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 rounded-xl border border-line bg-paper px-3 py-2 text-left text-black shadow-lg">
      <span dir="rtl" className="block font-hebrew text-lg leading-tight text-black">
        {pointed(word.lex)}
      </span>
      {word.gloss ? <span className="mt-1 block font-serif text-sm leading-snug text-black">{word.gloss}</span> : null}
      {word.parse ? <span className="mt-1 block text-xs leading-snug text-black">{word.parse}</span> : null}
    </span>
  );
}

function readingId(passage: ReadingPassage) {
  return `reading:${passage.label}`;
}

function duePassages(found: ReadingPassage[]) {
  const memory = loadMemory();
  const now = Date.now();
  return found.filter((item) => isDue(memory[readingId(item)], now));
}

function reinsert(queue: ReadingPassage[]) {
  if (queue.length < 2) return queue;
  const [current, ...rest] = queue;
  const next = rest.slice();
  next.splice(Math.min(2, next.length), 0, current);
  return next;
}

export function Readings({ onExit }: { onExit: () => void }) {
  const [through, setThrough] = useState(loadThrough);
  const [corpus, setCorpus] = useState<Corpus | null>(null);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [passages, setPassages] = useState<ReadingPassage[] | null>(null);
  const [marks, setMarks] = useState<string[]>([]);
  const [stamp, setStamp] = useState(0);
  const soon = useSoonQueue<ReadingPassage>((item) => item.label);
  const [section, setSection] = useState<"shelf" | "passages" | "books" | "stories">("shelf");
  const [book, setBook] = useState<null | "ruth" | "jonah">(null);
  const [story, setStory] = useState<ShortStory | null>(null);
  const [pdfOpen, setPdfOpen] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/readings/verses.json")
      .then((response) => {
        if (!response.ok) throw new Error("missing");
        return response.json() as Promise<Corpus>;
      })
      .then((data) => {
        if (live) setCorpus(data);
      })
      .catch(() => {
        if (live) setError("The biblical text did not load.");
      });
    return () => {
      live = false;
    };
  }, []);

  function chosen() {
    return chaptersThrough(through);
  }

  function show() {
    if (!corpus) return;
    const chapters = chosen();
    const found = buildPassages(corpus, chapters, chapters);
    setMarks(found.map(readingId));
    const due = duePassages(found);
    if (due.length === 0) {
      setNote("Nothing is due");
      return;
    }
    setNote("");
    setPassages(due);
  }

  function grade(recall: boolean | "keep") {
    if (!passages?.length) return;
    const current = passages[0];
    const memory = remember(readingId(current), recall);
    setStamp((value) => value + 1);
    if (recall === true && returnsSoon(memory)) soon.note(current, memory);
    else soon.drop(current);
    const rest = recall === false ? reinsert(passages) : passages.slice(1);
    if (rest.length === 0) {
      setPassages(null);
      if (soon.pending || (recall === true && returnsSoon(memory))) onExit();
      else setNote("Nothing is due");
      return;
    }
    setPassages(rest);
  }

  useEffect(() => {
    if (!soon.ready.length || !passages) return;
    const incoming = soon.ready;
    const labels = incoming.map((item) => item.label);
    soon.consume(labels);
    setPassages((current) => {
      if (!current?.length) return incoming;
      const rest = current.filter((item) => !labels.includes(item.label));
      if (rest.length === 0) return incoming;
      return [rest[0], ...incoming, ...rest.slice(1)];
    });
  }, [soon.pulse]);

  useEffect(() => {
    if (passages && passages.length === 0) onExit();
  }, [passages, onExit]);

  if (section === "shelf") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-6 text-center font-serif text-3xl leading-tight">Readings</h1>
        <div className="mt-10 flex flex-col gap-3">
          <button type="button" onClick={() => setSection("books")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Books
          </button>
          <button type="button" onClick={() => setSection("passages")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Passages
          </button>
          <button type="button" onClick={() => setSection("stories")} className="h-16 rounded-2xl bg-button font-serif text-xl">
            Short Stories
          </button>
        </div>
      </main>
    );
  }

  if (section === "stories" && story) {
    const savePdf = async () => {
      const response = await fetch(story.pdf);
      const blob = await response.blob();
      const file = new Blob([blob], { type: "application/pdf" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "האם-והלחם.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 20000);
    };
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-6">
        <header className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Back"
            className="grid h-10 w-10 place-items-center rounded-full"
            onClick={() => {
              setPdfOpen(false);
              setStory(null);
            }}
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Download"
            className="grid h-10 w-10 place-items-center rounded-full"
            onClick={() => {
              const opened = window.open(story.pdf, "_blank", "noopener");
              if (!opened) setPdfOpen(true);
              void savePdf();
            }}
          >
            <Download className="h-6 w-6" />
          </button>
        </header>
        {pdfOpen ? (
          <div className="mt-4 flex min-h-0 flex-1 flex-col">
            <iframe title={story.title} src={story.pdf} className="min-h-[70dvh] w-full flex-1 rounded-2xl bg-white" />
          </div>
        ) : (
        <article className="mt-4 pb-10">
          <h1 dir="rtl" className="text-right font-hebrew text-5xl leading-tight">
            {pointed(story.title)}
          </h1>
          <p className="mt-2 text-center font-serif text-lg leading-snug">{storyGrammar(story.chapter)}</p>
          {story.words.some((word) => STORY_DRAWINGS[word.he]) ? (
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {story.words.map((word) => {
                const picture = STORY_DRAWINGS[word.he];
                return (
                  <li key={word.he} className="flex flex-col items-center rounded-2xl bg-[#f3ecdf] px-3 py-4 text-[#1c1915]">
                    {picture ? (
                      <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                        <img src={picture} alt="" className="h-full w-full object-contain" />
                      </div>
                    ) : null}
                    <span dir="rtl" className="mt-2 font-hebrew text-3xl leading-tight">
                      {pointed(word.he)}
                    </span>
                    <span className="mt-1 text-center font-serif text-base leading-snug">{word.gloss}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="mt-6 divide-y divide-[#4a433a] rounded-2xl border border-[#4a433a] bg-[#161513]">
              {story.words.map((word) => (
                <li key={word.he} className="flex items-baseline justify-between gap-4 px-4 py-3">
                  <span className="font-serif text-lg text-fg">{word.gloss}</span>
                  <span dir="rtl" className="font-hebrew text-3xl leading-tight text-fg">
                    {pointed(word.he)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} dir="rtl" className="mt-6 rounded-2xl bg-[#161513] px-4 py-4 text-right font-hebrew text-4xl leading-relaxed text-fg">
              {pointed(paragraph)}
            </p>
          ))}
        </article>
        )}
      </main>
    );
  }

  if (section === "stories") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setSection("shelf")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-6 font-serif text-3xl leading-tight">Short Stories</h1>
        <div className="mt-10 flex flex-col gap-3">
          {SHORT_STORIES.map((item) => (
            <button
              key={item.chapter}
              type="button"
              onClick={() => setStory(item)}
              className="rounded-2xl bg-button px-4 py-4 text-center"
            >
              <span className="block font-serif text-xl">Chapter {item.chapter}</span>
              <span className="mt-1 block font-serif text-base leading-snug">{storyGrammar(item.chapter)}</span>
              <span dir="rtl" className="mt-1 block font-hebrew text-3xl leading-tight">
                {pointed(item.title)}
              </span>
            </button>
          ))}
        </div>
      </main>
    );
  }

  if (section === "books" && book === "ruth") {
    return <RuthBook onExit={() => setBook(null)} />;
  }

  if (section === "books" && book === "jonah") {
    return <JonahBook onExit={() => setBook(null)} />;
  }

  if (section === "books") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={() => setSection("shelf")}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="mt-6 font-serif text-3xl leading-tight">Books</h1>
        <div className="mt-10 flex flex-col gap-3">
          <button type="button" onClick={() => setBook("ruth")} className="h-16 rounded-2xl bg-button">
            <span dir="rtl" className="font-hebrew text-3xl">
              סֵפֶר רוּת
            </span>
          </button>
          <button type="button" onClick={() => setBook("jonah")} className="h-16 rounded-2xl bg-button">
            <span dir="rtl" className="font-hebrew text-3xl">
              סֵפֶר יוֹנָה
            </span>
          </button>
        </div>
      </main>
    );
  }

  if (passages) {
    const passage = passages[0];
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <header className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Back" className="grid h-10 w-10 shrink-0 place-items-center rounded-full" onClick={() => setPassages(null)}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <LearnMarks ids={marks} stamp={stamp} />
        </header>
        <h1 className="mt-6 font-serif text-3xl leading-tight">{passage.label}</h1>
        <article className="mt-8">
          {passage.verses.map((verse) => (
            <HebrewVerse key={verse.ref} verse={verse} />
          ))}
        </article>
        <div className="mt-auto pt-8">
          <FlagButton cardId={`reading:${passage.label}`} label={passage.label} />
          <GradeBar onMiss={() => grade(false)} onHit={() => grade(true)} onKeep={() => grade("keep")} />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
      <button
        type="button"
        aria-label="Back"
        className="grid h-10 w-10 place-items-center rounded-full"
        onClick={() => {
          setPassages(null);
          setSection("shelf");
        }}
      >
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-6 text-center font-serif text-3xl leading-tight">Passages</h1>
      <p className="mt-4 text-center text-sm leading-relaxed text-muted">
        Passages use only the vocabulary and grammar taught through this chapter.
      </p>
      <ChapterSlider
        value={through}
        onChange={(next) => {
          setThrough(next);
          saveThrough(next);
          setNote("");
        }}
      />

      {note ? <p className="mt-6 text-sm text-mark">{note}</p> : null}
      {error ? <p className="mt-6 text-sm text-mark">{error}</p> : null}
      <div className="sticky bottom-0 -mx-5 mt-8 bg-surface/90 px-5 py-4 backdrop-blur-sm">
        <button
          type="button"
          disabled={!corpus}
          onClick={show}
          className="h-14 w-full rounded-2xl bg-button font-serif text-lg text-fg disabled:opacity-40"
        >
          {corpus ? "Show readings" : "Preparing the text…"}
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-muted">
          Westminster Leningrad Codex. Morphology: Open Scriptures Hebrew Bible (CC BY 4.0).
        </p>
      </div>
    </main>
  );
}
