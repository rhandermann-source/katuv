import { useState } from "react";
import { GrammarLesson } from "@/components/grammar-lesson";
import { HangmanSample, spellPuzzle } from "@/components/hangman-sample";
import { PrepChoice } from "@/components/preposition-session";
import { remember } from "@/lib/memory";
import { QAL_IMPERFECT_IDS, qalImperfectRound, type ImperfectStep } from "@/data/qal-imperfect-drill";
import { QAL_IMPERATIVE_IDS, qalImperativeRound } from "@/data/qal-imperative-drill";

function FormSpellDrill({
  title,
  marks,
  round,
  onExit,
}: {
  title: string;
  marks: string[];
  round: () => ImperfectStep[];
  onExit: () => void;
}) {
  const [queue, setQueue] = useState(round);
  const [turn, setTurn] = useState(0);
  const step = queue[0];

  function advance(right: boolean) {
    setQueue((current) => {
      if (right) {
        const rest = current.slice(1);
        return rest.length ? rest : round();
      }
      const [missed, next, ...rest] = current;
      if (!missed || !next) return round();
      return [next, missed, ...rest];
    });
    setTurn((value) => value + 1);
  }

  if (!step) return null;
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
      set={{ id: title, title, forms: [step.form] }}
      marks={marks}
      review
      onExit={onExit}
      onDone={advance}
    />
  );
}

export function QalImperfectDrill({ onExit }: { onExit: () => void }) {
  return <FormSpellDrill title="Qal imperfect" marks={QAL_IMPERFECT_IDS} round={qalImperfectRound} onExit={onExit} />;
}

export function QalImperativeDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(qalImperativeRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;
  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      stamp={stamp}
      marks={QAL_IMPERATIVE_IDS}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : qalImperativeRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return qalImperativeRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}
