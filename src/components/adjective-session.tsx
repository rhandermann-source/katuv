import { useState } from "react";
import { PrepChoice } from "@/components/preposition-session";
import { ADJECTIVE_IDS, adjectiveRound } from "@/data/adjective-drill";
import { remember } from "@/lib/memory";

export function AdjectiveDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(adjectiveRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;
  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      marks={ADJECTIVE_IDS}
      stamp={stamp}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : adjectiveRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return adjectiveRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}
