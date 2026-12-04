import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { type GrammarForm, type GrammarSet } from "@/data/grammar13";
import { LearnMarks } from "@/components/learn-marks";
import { FlagButton } from "@/components/flag-button";
import { GradeBar, useSoonQueue } from "@/components/grade-bar";
import { noteChange, scopedKey } from "@/lib/account";
import { isDue, loadMemory, remember, returnsSoon } from "@/lib/memory";
import { afterClip } from "@/lib/speak";
import { canHover } from "@/lib/pointer";
import { pointed } from "@/lib/pointed";
import { GRAMMAR_SET_25_IMPERFECT, GRAMMAR_SET_25_PERFECT } from "@/data/grammar25";
import { GRAMMAR_27_IMPERFECT, GRAMMAR_27_PERFECT, GRAMMAR_29_IMPERFECT, GRAMMAR_29_PERFECT } from "@/data/grammar-20-30";

const SHOWN_KEY = "bbh-shown-v1";

function memoryId(id: string) {
  return `grammar:${id}`;
}

function loadShown(setId: string) {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(scopedKey(SHOWN_KEY));
    const parsed = raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
    return Array.isArray(parsed[setId]) ? parsed[setId] : [];
  } catch {
    return [];
  }
}

function markShown(setId: string, id: string) {
  const shown = loadShown(setId);
  const next = shown.includes(id) ? shown : [...shown, id];
  const all = (() => {
    try {
      const raw = localStorage.getItem(scopedKey(SHOWN_KEY));
      return raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
    } catch {
      return {};
    }
  })();
  all[setId] = next;
  localStorage.setItem(scopedKey(SHOWN_KEY), JSON.stringify(all));
  noteChange();
  return next;
}

function shuffle(forms: GrammarForm[]) {
  const next = forms.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

function dueForms(forms: GrammarForm[]) {
  const bank = loadMemory();
  const now = Date.now();
  return forms.filter((form) => isDue(bank[memoryId(form.id)], now));
}

function openingQueue(set: GrammarSet) {
  const shown = loadShown(set.id);
  const left = set.forms.filter((form) => !shown.includes(form.id));
  if (left.length > 0) return left;
  return shuffle(dueForms(set.forms));
}

const IMPERFECT_ROWS = [
  ["3m", "3ms", "3mp"],
  ["3f", "3fs", "3fp"],
  ["2m", "2ms", "2mp"],
  ["2f", "2fs", "2fp"],
  ["1c", "1cs", "1cp"],
] as const;

const PERFECT_ROWS = [
  ["3m", "3ms", "3cp"],
  ["3f", "3fs", ""],
  ["2m", "2ms", "2mp"],
  ["2f", "2fs", "2fp"],
  ["1c", "1cs", "1cp"],
] as const;

function personOf(who: string) {
  const match = who.match(/(3ms|3fs|2ms|2fs|1cs|3mp|3fp|3cp|2mp|2fp|1cp|ms|fs|mp|fp)$/);
  return match?.[1] ?? who;
}

function classOf(who: string) {
  const person = personOf(who);
  return who.slice(0, who.length - person.length).trim();
}

function stemOf(set: { id: string; label?: string }) {
  if (set.label) return set.label;
  if (set.id.startsWith("grammar-24") || set.id.startsWith("grammar-25")) {
    return set.id.includes("imperfect") ? "Niphal imperfect" : "Niphal perfect";
  }
  return "Qal imperfect";
}

export function ParadigmChart({ set, onExit, bare = false }: { set: GrammarSet; onExit: () => void; bare?: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const stem = stemOf(set);
  const grouped = new Map<string, GrammarForm[]>();
  const order: string[] = [];
  for (const form of set.forms) {
    const name = classOf(form.who);
    if (!grouped.has(name)) {
      grouped.set(name, []);
      order.push(name);
    }
    grouped.get(name)?.push(form);
  }

  function play(id: string) {
    const audio = audioRef.current;
    if (!audio) return;
    const src = `/vocab/audio/${id}.mp3${id === "g3-qamets-hatuf" ? "?v=3" : ""}`;
    if (!audio.src.endsWith(src)) audio.src = src;
    try {
      audio.currentTime = 0;
    } catch {
      /* a new clip may not be seekable yet */
    }
    void audio.play().catch(() => undefined);
  }

  const body = order.map((name) => {
        const forms = grouped.get(name) ?? [];
        const byWho = new Map(forms.map((form) => [personOf(form.who), form]));
        const grid = byWho.has("3ms") || byWho.has("3cp") || byWho.has("3mp");
        const rows = byWho.has("3cp") && !byWho.has("3mp") ? PERFECT_ROWS : IMPERFECT_ROWS;
        if (!grid) {
          return (
            <section key={name || "main"} className="mt-6">
              {name && !bare ? <h2 className="mb-2 font-serif text-xl">{name}</h2> : null}
              <div className="flex flex-col gap-1 rounded-2xl bg-paper px-3 py-4 text-black">
                {forms.map((form) => (
                  <button
                    key={form.id}
                    type="button"
                    className="relative rounded-xl px-3 py-3 text-right touch-manipulation hover:bg-[#efe4cf]"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setOpen(form.id);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType !== "mouse") return;
                      setOpen((current) => (current === form.id ? null : current));
                    }}
                    onPointerUp={(event) => {
                      if (event.pointerType === "mouse") return;
                      event.preventDefault();
                      setOpen(form.id);
                      play(form.id);
                    }}
                    onClick={() => {
                      if (!canHover()) return;
                      play(form.id);
                    }}
                  >
                    <span dir="rtl" className="block font-hebrew text-3xl leading-tight text-black">
                      {pointed(form.he)}
                    </span>
                    {open === form.id ? (
                      <span className="absolute bottom-full left-1/2 z-20 mb-1 w-44 -translate-x-1/2 rounded-xl border border-[#c4a574] bg-[#f7f1e4] px-3 py-2 text-left text-black shadow-lg">
                        <span className="block text-xs leading-snug">
                          {stem} {form.who}
                        </span>
                        <span className="mt-1 block font-serif text-sm leading-snug">{form.gloss}</span>
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </section>
          );
        }
        return (
          <section key={name || "main"} className="mt-6">
            {name && !bare ? <h2 className="mb-2 font-serif text-xl">{name}</h2> : null}
            <div className="overflow-visible rounded-2xl bg-paper px-3 py-4 text-black">
              <div className="grid grid-cols-[2.5rem_1fr_1fr] items-end gap-2 px-1 pb-2 text-xs tracking-widest text-[#6b5436] uppercase">
                <span />
                <span className="text-center">Singular</span>
                <span className="text-center">Plural</span>
              </div>
              <div className="flex flex-col gap-1">
                {rows.map(([label, singular, plural]) => (
                  <div key={label} className="grid grid-cols-[2.5rem_1fr_1fr] items-center gap-2">
                    <span className="text-center text-xs text-[#6b5436]">{label}</span>
                    {[singular, plural].map((who) => {
                      const form = who ? byWho.get(who) : undefined;
                      if (!form) return <span key={`${label}-${who || "empty"}`} />;
                      return (
                        <button
                          key={form.id}
                          type="button"
                          className="relative rounded-xl px-1 py-3 touch-manipulation hover:bg-[#efe4cf]"
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setOpen(form.id);
                          }}
                          onPointerLeave={(event) => {
                            if (event.pointerType !== "mouse") return;
                            setOpen((current) => (current === form.id ? null : current));
                          }}
                          onPointerUp={(event) => {
                            if (event.pointerType === "mouse") return;
                            event.preventDefault();
                            setOpen(form.id);
                            play(form.id);
                          }}
                          onClick={() => {
                            if (!canHover()) return;
                            play(form.id);
                          }}
                        >
                          <span dir="rtl" className="block text-center font-hebrew text-2xl leading-tight text-black">
                            {pointed(form.he)}
                          </span>
                          {open === form.id ? (
                            <span className="absolute bottom-full left-1/2 z-20 mb-1 w-40 -translate-x-1/2 rounded-xl border border-[#c4a574] bg-[#f7f1e4] px-3 py-2 text-left text-black shadow-lg">
                              <span className="block text-xs leading-snug">
                                {stem} {personOf(form.who)}
                              </span>
                              <span className="mt-1 block font-serif text-sm leading-snug">{form.gloss}</span>
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
  });

  if (bare) {
    return (
      <>
        {body}
        <audio ref={audioRef} preload="auto" playsInline />
      </>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-6">
      <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <h1 className="mt-4 font-serif text-2xl leading-snug">{set.title}</h1>
      <p className="mt-2 text-sm text-muted">Touch a form for the parsing. Tap it to hear it.</p>
      {body}
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}

function classNames(set: GrammarSet) {
  const order: string[] = [];
  for (const form of set.forms) {
    const name = classOf(form.who);
    if (name && !order.includes(name)) order.push(name);
  }
  return order;
}

function classLabel(name: string) {
  if (name === "I-Gutt") return "I-guttural";
  if (name === "III-ע") return "III-guttural";
  return name;
}

const WEAK_STEMS: Record<number, { perfect: GrammarSet; imperfect: GrammarSet }> = {
  25: { perfect: GRAMMAR_SET_25_PERFECT, imperfect: GRAMMAR_SET_25_IMPERFECT },
  27: { perfect: GRAMMAR_27_PERFECT, imperfect: GRAMMAR_27_IMPERFECT },
  29: { perfect: GRAMMAR_29_PERFECT, imperfect: GRAMMAR_29_IMPERFECT },
};

export function WeakStemChart({ chapter, onExit }: { chapter: number; onExit: () => void }) {
  const pair = WEAK_STEMS[chapter] ?? WEAK_STEMS[25];
  const classes = classNames(pair.imperfect);
  for (const name of classNames(pair.perfect)) {
    if (!classes.includes(name)) classes.push(name);
  }
  const [kind, setKind] = useState(classes[0] ?? "");
  const [tense, setTense] = useState<"imperfect" | "perfect">("imperfect");
  const source = pair[tense];
  const view: GrammarSet = {
    id: source.id,
    title: source.title,
    label: source.label,
    forms: source.forms.filter((form) => classOf(form.who) === kind),
  };

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md">
      <aside className="sticky top-0 flex h-dvh w-[5.6rem] shrink-0 flex-col gap-1 overflow-y-auto border-r border-line px-1 py-3">
        <button type="button" aria-label="Back" className="grid h-9 place-items-center" onClick={onExit}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        {classes.map((name) => {
          const on = name === kind;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => setKind(name)}
              className={`rounded-xl px-1 py-2 text-left text-[11px] leading-tight ${on ? "bg-[#3e5644] text-paper" : "bg-button"}`}
            >
              {classLabel(name)}
            </button>
          );
        })}
      </aside>
      <div className="min-w-0 flex-1 px-3 py-4">
        <div className="grid grid-cols-2 gap-2">
          {(["imperfect", "perfect"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === tense}
              onClick={() => setTense(item)}
              className={`h-10 rounded-xl font-serif text-sm ${item === tense ? "bg-[#3e5644] text-paper" : "border border-line bg-button"}`}
            >
              {item === "imperfect" ? "Imperfect" : "Perfect"}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">Touch a form for the parsing. Tap it to hear it.</p>
        <ParadigmChart key={`${tense}:${kind}`} set={view} onExit={onExit} bare />
      </div>
    </main>
  );
}

export function GrammarLesson({
  set,
  onExit,
  review = false,
  marks,
  onDone,
}: {
  set: GrammarSet;
  onExit: () => void;
  review?: boolean;
  marks?: string[];
  onDone?: (right: boolean) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const tokenRef = useRef(0);
  const pointRef = useRef<{ x: number; y: number; verb: boolean } | null>(null);
  const formIdRef = useRef("");
  const [queue, setQueue] = useState<GrammarForm[]>(() => (review ? shuffle(set.forms) : openingQueue(set)));
  const [stage, setStage] = useState(0);
  const [offset, setOffset] = useState(0);
  const [stamp, setStamp] = useState(0);
  const soon = useSoonQueue<GrammarForm>((item) => item.id);
  const holdRef = useRef<(() => void) | null>(null);
  const form = queue[0];
  formIdRef.current = form?.id ?? "";
  const ids = marks ?? set.forms.map((item) => memoryId(item.id));

  useEffect(() => () => holdRef.current?.(), []);

  function play(src: string) {
    const audio = audioRef.current;
    if (!audio || !form) return;
    tokenRef.current += 1;
    audio.onended = null;
    audio.onerror = null;
    if (!audio.src.endsWith(src)) audio.src = src;
    try {
      audio.currentTime = 0;
    } catch {
      /* a new clip may not be seekable yet */
    }
    void audio.play().catch(() => undefined);
  }

  function later(run: () => void) {
    holdRef.current?.();
    holdRef.current = afterClip(audioRef.current, run, 1000);
  }

  function step() {
    if (!form) return;
    later(() => {
      if (stage === 0) {
        const fresh = form.id === "g17x-16" ? "?v=4" : form.id === "g3x-6" ? "?v=3" : "";
        play(`/vocab/audio/${form.id}.mp3${fresh}`);
        setStage(1);
        return;
      }
      if (stage === 1) {
        const fresh = form.id === "g17x-16" ? "?v=4" : form.id === "g3x-6" ? "?v=3" : "";
        play(`/vocab/audio/${form.id}-sent.mp3${fresh}`);
        setStage(2);
        return;
      }
      if (stage === 2) {
        setStage(3);
        return;
      }
      audioRef.current?.pause();
      setStage(0);
    });
  }

  function grade(recall: boolean | "keep") {
    if (!form) return;
    later(() => {
      audioRef.current?.pause();
      tokenRef.current += 1;
      const memory = remember(memoryId(form.id), recall);
      setStamp((current) => current + 1);
      setStage(0);
      setOffset(0);
      if (!review) markShown(set.id, form.id);
      if (recall === true && returnsSoon(memory) && !review) soon.note(form, memory);
      else soon.drop(form);
      if (onDone) {
        onDone(recall !== false);
        return;
      }
      const rest = queue.slice(1);
      if (recall === false) {
        const next = rest.slice();
        next.splice(Math.min(2, next.length), 0, form);
        setQueue(next);
        return;
      }
      setQueue(rest);
    });
  }

  useEffect(() => {
    if (review || !soon.ready.length) return;
    const allowed = new Set(set.forms.map((item) => item.id));
    const incoming = soon.ready.filter((item) => allowed.has(item.id));
    soon.consume(soon.ready.map((item) => item.id));
    if (!incoming.length) return;
    setQueue((current) => {
      const ids = new Set(incoming.map((item) => item.id));
      const rest = current.filter((item) => !ids.has(item.id));
      return [...rest, ...incoming];
    });
  }, [soon.pulse, review, set.forms]);

  if (!form) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-8">
        <header className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
            <ArrowLeft className="h-6 w-6" />
          </button>
          <LearnMarks ids={ids} stamp={stamp} />
        </header>
        <h1 className="mt-6 font-serif text-3xl leading-tight">{set.title}</h1>
        <p className="mt-6 font-serif text-2xl">This set is up to date.</p>
        <button
          type="button"
          onClick={() => {
            setStage(0);
            setQueue(shuffle(set.forms));
          }}
          className="mt-8 h-16 rounded-2xl bg-button font-serif text-xl text-fg"
        >
          Review
        </button>
      </main>
    );
  }

  const tint = offset > 24 ? "rgba(26,71,49,0.45)" : offset < -24 ? "rgba(92,34,30,0.5)" : "transparent";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-5">
      <header className="flex items-center justify-between gap-3">
        <button type="button" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full" onClick={onExit}>
          <ArrowLeft className="h-6 w-6" />
        </button>
        <LearnMarks ids={ids} stamp={stamp} />
      </header>
      <h1 className="mt-3 font-serif text-2xl leading-snug">{set.title}</h1>
      <section
        className="mt-4 flex flex-1 touch-pan-y flex-col gap-4 rounded-card border border-line bg-surface p-3.5 select-none"
        style={{ transform: `translateX(${offset}px)`, boxShadow: `inset 0 0 0 1000px ${tint}` }}
        onPointerDown={(event) => {
          const el = event.target instanceof Element ? event.target : null;
          pointRef.current = { x: event.clientX, y: event.clientY, verb: !!el?.closest("[data-verb]") };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!pointRef.current) return;
          const dx = event.clientX - pointRef.current.x;
          const dy = event.clientY - pointRef.current.y;
          if (Math.abs(dy) > Math.abs(dx)) return;
          setOffset(dx);
        }}
        onPointerUp={(event) => {
          const start = pointRef.current;
          pointRef.current = null;
          if (!start) return;
          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;
          setOffset(0);
          if (dx > 72) grade(true);
          else if (dx < -72) grade(false);
          else if (Math.abs(dx) < 28 && Math.abs(dy) < 28) step();
        }}
        onPointerCancel={() => {
          pointRef.current = null;
          setOffset(0);
        }}
      >
        <p data-verb dir="rtl" className="w-full text-center font-hebrew text-6xl leading-tight">
          {pointed(form.he)}
        </p>
        <p className="min-h-8 text-center text-lg text-muted">{stage >= 1 ? `${form.gloss} · ${form.who}` : "Tap"}</p>
        <p dir="rtl" className="min-h-16 text-center font-hebrew text-3xl leading-snug">
          {stage >= 2
            ? form.sentence.map((part, partIndex) =>
                part.mark ? (
                  <span key={partIndex} className="text-mark">
                    {pointed(part.text)}
                  </span>
                ) : (
                  <span key={partIndex}>{pointed(part.text)}</span>
                ),
              )
            : null}
        </p>
        <p className="min-h-7 text-center text-lg text-muted">{stage >= 3 ? form.sentenceEn : ""}</p>
        <p className="mt-auto text-right text-sm text-muted">{stage >= 2 ? (form.ref ?? "") : ""}</p>
      </section>
      <div className="mt-3">
        <FlagButton cardId={form.id} label={`${form.he} — ${form.gloss}`} />
        <GradeBar onMiss={() => grade(false)} onHit={() => grade(true)} onKeep={() => grade("keep")} />
      </div>
      <audio ref={audioRef} preload="auto" playsInline />
    </main>
  );
}
