import { cardsFor, CHAPTERS } from "@/data/deck";
import { GRAMMAR_3_TO_14 } from "@/data/grammar-3-14";
import { GRAMMAR_SET_15 } from "@/data/grammar15";
import { GRAMMAR_SET_15_EXAMPLES } from "@/data/grammar15-examples";
import { GRAMMAR_SET_17 } from "@/data/grammar17";
import { GRAMMAR_SET_17_EXAMPLES } from "@/data/grammar17-examples";
import { GRAMMAR_SET_24_IMPERFECT, GRAMMAR_SET_24_PERFECT } from "@/data/grammar24";
import { GRAMMAR_SET_24_EXAMPLES } from "@/data/grammar24-examples";
import { GRAMMAR_SET_25_IMPERFECT, GRAMMAR_SET_25_PERFECT } from "@/data/grammar25";
import { GRAMMAR_SET_25_EXAMPLES } from "@/data/grammar25-examples";
import { GRAMMAR_AFTER_NIPHAL, GRAMMAR_BEFORE_NIPHAL } from "@/data/grammar-20-30";
import { type GrammarSet } from "@/data/grammar13";

function ids(sets: GrammarSet[]) {
  return sets.flatMap((set) => set.forms.map((form) => `grammar:${form.id}`));
}

export function vocabIds() {
  return cardsFor(CHAPTERS.map((chapter) => chapter.number)).map((card) => card.id);
}

export function grammarIds() {
  return ids([
    ...GRAMMAR_3_TO_14.flatMap((chapter) => [...chapter.sets, chapter.exercises]),
    GRAMMAR_SET_15,
    GRAMMAR_SET_15_EXAMPLES,
    GRAMMAR_SET_17,
    GRAMMAR_SET_17_EXAMPLES,
    ...GRAMMAR_BEFORE_NIPHAL.flatMap((chapter) => [...chapter.sets, chapter.exercises]),
    GRAMMAR_SET_24_PERFECT,
    GRAMMAR_SET_24_IMPERFECT,
    GRAMMAR_SET_24_EXAMPLES,
    GRAMMAR_SET_25_PERFECT,
    GRAMMAR_SET_25_IMPERFECT,
    GRAMMAR_SET_25_EXAMPLES,
    ...GRAMMAR_AFTER_NIPHAL.flatMap((chapter) => [...chapter.sets, chapter.exercises]),
  ]);
}
