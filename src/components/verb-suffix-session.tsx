import { useState } from "react";
import { PrepChoice } from "@/components/preposition-session";
import { VERB_SUFFIX_IDS, verbSuffixRound } from "@/data/verb-suffix-drill";
import { remember } from "@/lib/memory";

export function VerbSuffixDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(verbSuffixRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;
  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      stamp={stamp}
      marks={VERB_SUFFIX_IDS}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : verbSuffixRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return verbSuffixRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}
