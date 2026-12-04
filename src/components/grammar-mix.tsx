import { useState } from "react";
import { GrammarLesson } from "@/components/grammar-lesson";
import { HangmanSample, spellPuzzle } from "@/components/hangman-sample";
import type { GrammarForm } from "@/data/grammar13";
import { QAL_IMPERFECT_IDS, qalImperfectRound, type ImperfectStep } from "@/data/qal-imperfect-drill";
import { CONSTRUCT_IDS, constructRound } from "@/data/construct-drill";
import { ADJECTIVE_IDS, adjectiveRound } from "@/data/adjective-drill";
import { ARTICLE_CHOICES, ARTICLE_IDS, articleRound } from "@/data/article-drill";
import { PARTICIPLE_IDS, participleRound } from "@/data/participle-drill";
import { PRONOUN_IDS, pronounRound } from "@/data/pronoun-drill";
import { BINYAN_CHAPTER, binyanIds, binyanRound } from "@/data/binyan-basic";
import { NUMBER_IDS, numberRound } from "@/data/number-drill";
import { VERB_CLASS_IDS, verbRound } from "@/data/verb-class-drill";
import { VerbSort } from "@/components/verb-class-session";
import { PREPOSITION_IDS, prepositionRound, type PrepPrompt } from "@/data/preposition-drill";
import { VERB_SUFFIX_IDS, verbSuffixRound } from "@/data/verb-suffix-drill";
import { PrepChoice } from "@/components/preposition-session";
import { QAL_IMPERATIVE_IDS, qalImperativeRound } from "@/data/qal-imperative-drill";
import { stemIds, stemRound, type Stem } from "@/data/qal-perfect-drill";
import { IMPERFECT_WEAK_CLASSES, imperfectWeakIds, imperfectWeakRound } from "@/data/qal-weak-imperfect";
import { WEAK_CLASSES, weakIds, weakRound, type WeakStep } from "@/data/qal-weak-perfect";

const STEM_BY_CHAPTER: Record<number, Stem> = {
  13: "qal",
};

type Step = ImperfectStep | ({ kind: "choice" } & PrepPrompt) | { kind: "verb"; id: string; he: string; en: string; weak: string | null };

function formOf(id: string, he: string, en: string, sentence = he, sentenceEn = en): GrammarForm {
  return {
    id,
    who: "",
    he,
    gloss: en,
    say: he,
    sentence: [{ text: sentence, mark: true }],
    sentenceEn,
    sentenceSay: sentence,
  };
}

function unitsFromSteps(steps: Array<WeakStep | ImperfectStep | { kind: "spell"; id: string; en: string; he: string }>): Step[][] {
  const units: Step[][] = [];
  for (let index = 0; index < steps.length; index += 1) {
    const step = steps[index];
    const next = steps[index + 1];
    if (step.kind === "form" && "sentence" in step && next?.kind === "spell" && next.id === step.id) {
      units.push([
        { kind: "form", id: step.id, form: formOf(step.id, step.he, step.en, step.sentence, step.sentenceEn) },
        { kind: "spell", id: step.id, en: step.en, he: step.he },
      ]);
      index += 1;
      continue;
    }
    if (step.kind === "form" && "form" in step) {
      const spell = next?.kind === "spell" && next.id === step.id ? next : null;
      units.push(spell ? [step, spell] : [step]);
      if (spell) index += 1;
      continue;
    }
    if (step.kind === "spell") {
      units.push([{ kind: "spell", id: step.id, en: step.en, he: step.he }]);
      continue;
    }
    if (step.kind === "same") {
      units.push([{ kind: "form", id: step.id, form: formOf(step.id, step.he, step.en, step.note, step.note) }]);
    }
  }
  return units;
}

function zip(groups: Step[][][]): Step[] {
  const max = Math.max(0, ...groups.map((group) => group.length));
  const steps: Step[] = [];
  for (let index = 0; index < max; index += 1) {
    for (const group of groups) {
      const unit = group[index];
      if (unit) steps.push(...unit);
    }
  }
  return steps;
}

function pairUp(units: Step[][], step: Step, index: number, all: Step[]): Step[][] {
  if (index % 2 === 0) units.push(all.slice(index, index + 2));
  return units;
}

function chapterUnits(chapter: number): Step[][] {
  if (chapter === 15) return unitsFromSteps(qalImperfectRound());
  if (chapter === 5) return articleRound().map((card) => [{ kind: "choice" as const, id: `art-${card.id}`, en: "", noun: card.noun, options: ARTICLE_CHOICES.map((choice) => ({ he: choice.he, right: choice.kind === card.kind })) }]);
  if (chapter === 6) return prepositionRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 7) return adjectiveRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 8) return pronounRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 22) return participleRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (BINYAN_CHAPTER[chapter]) return binyanRound(BINYAN_CHAPTER[chapter]).map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 11) return numberRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 12) return verbRound().map((verb) => [{ kind: "verb" as const, ...verb }]);
  if (chapter === 10) return constructRound().map((card) => [{ kind: "form" as const, id: card.id, form: card.form }]);
  if (chapter === 18) return qalImperativeRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 19) return verbSuffixRound().map((prompt) => [{ kind: "choice" as const, ...prompt }]);
  if (chapter === 16) return zip(IMPERFECT_WEAK_CLASSES.map((item) => unitsFromSteps(imperfectWeakRound(item.id)))).reduce(pairUp, [] as Step[][]);
  if (chapter === 14) return zip(WEAK_CLASSES.map((item) => unitsFromSteps(weakRound(item.id)))).reduce(pairUp, [] as Step[][]);
  const stem = STEM_BY_CHAPTER[chapter];
  if (stem) return stemRound([stem]).map((prompt) => [{ kind: "spell", id: prompt.id, en: prompt.en, he: prompt.he }]);
  return [];
}

function mixedRound(chapters: number[], plainByChapter: Record<number, GrammarForm[]>) {
  const steps: Step[] = [];
  for (const chapter of chapters) {
    const units = chapterUnits(chapter);
    if (units.length > 0) {
      for (const unit of units) steps.push(...unit);
      continue;
    }
    for (const form of plainByChapter[chapter] ?? []) {
      steps.push({ kind: "form", id: form.id, form });
    }
  }
  return steps;
}

function mixedIds(chapters: number[], plain: GrammarForm[]) {
  const ids: string[] = [];
  for (const chapter of chapters) {
    if (chapter === 15) ids.push(...QAL_IMPERFECT_IDS);
    else if (chapter === 5) ids.push(...ARTICLE_IDS);
    else if (chapter === 6) ids.push(...PREPOSITION_IDS);
    else if (chapter === 7) ids.push(...ADJECTIVE_IDS);
    else if (chapter === 8) ids.push(...PRONOUN_IDS);
    else if (chapter === 22) ids.push(...PARTICIPLE_IDS);
    else if (BINYAN_CHAPTER[chapter]) ids.push(...binyanIds(BINYAN_CHAPTER[chapter]));
    else if (chapter === 11) ids.push(...NUMBER_IDS);
    else if (chapter === 12) ids.push(...VERB_CLASS_IDS);
    else if (chapter === 10) ids.push(...CONSTRUCT_IDS);
    else if (chapter === 18) ids.push(...QAL_IMPERATIVE_IDS);
    else if (chapter === 19) ids.push(...VERB_SUFFIX_IDS);
    else if (chapter === 16) ids.push(...IMPERFECT_WEAK_CLASSES.flatMap((item) => imperfectWeakIds(item.id)));
    else if (chapter === 14) ids.push(...WEAK_CLASSES.flatMap((item) => weakIds(item.id)));
    else if (STEM_BY_CHAPTER[chapter]) ids.push(...stemIds([STEM_BY_CHAPTER[chapter]]));
  }
  ids.push(...plain.map((form) => `grammar:${form.id}`));
  return ids;
}

export function MixedGrammarDrill({
  chapters,
  plainByChapter,
  onExit,
}: {
  chapters: number[];
  plainByChapter: Record<number, GrammarForm[]>;
  onExit: () => void;
}) {
  const plain = chapters.flatMap((chapter) => plainByChapter[chapter] ?? []);
  const marks = mixedIds(chapters, plain);
  const [queue, setQueue] = useState(() => mixedRound(chapters, plainByChapter));
  const [turn, setTurn] = useState(0);
  const step = queue[0];

  function advance(right: boolean) {
    setQueue((current) => {
      if (right) {
        const rest = current.slice(1);
        return rest.length ? rest : mixedRound(chapters, plainByChapter);
      }
      const [missed, next, ...rest] = current;
      if (!missed || !next) return mixedRound(chapters, plainByChapter);
      return [next, missed, ...rest];
    });
    setTurn((value) => value + 1);
  }

  if (!step) return null;
  if (step.kind === "verb") {
    return <VerbSort key={`${step.id}:verb:${turn}`} verb={step} marks={marks} onDone={advance} onExit={onExit} />;
  }
  if (step.kind === "choice") {
    return <PrepChoice key={`${step.id}:choice:${turn}`} prompt={step} marks={marks} onDone={advance} />;
  }
  if (step.kind === "spell") {
    return (
      <HangmanSample
        key={`${step.id}:spell:${turn}`}
        chapters={[]}
        load={() => [spellPuzzle(step.id, step.en, step.he)]}
        marks={marks}
        onExit={onExit}
        onDone={advance}
      />
    );
  }
  return (
    <GrammarLesson
      key={`${step.id}:form:${turn}`}
      set={{ id: "mix", title: "Review", forms: [step.form] }}
      marks={marks}
      review
      onExit={onExit}
      onDone={advance}
    />
  );
}
