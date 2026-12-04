import { useState } from "react";
import { PrepChoice } from "@/components/preposition-session";
import { NUMBER_IDS, numberRound } from "@/data/number-drill";
import { remember } from "@/lib/memory";

export function NumberDrill({ onExit }: { onExit: () => void }) {
  const [queue, setQueue] = useState(numberRound);
  const [turn, setTurn] = useState(0);
  const [stamp, setStamp] = useState(0);
  const prompt = queue[0];
  if (!prompt) return null;
  return (
    <PrepChoice
      key={`${prompt.id}:${turn}`}
      prompt={prompt}
      marks={NUMBER_IDS}
      stamp={stamp}
      onExit={onExit}
      onDone={(right) => {
        remember(`grammar:${prompt.id}`, right);
        setStamp((value) => value + 1);
        setQueue((current) => {
          if (right) {
            const rest = current.slice(1);
            return rest.length ? rest : numberRound();
          }
          const [missed, next, ...rest] = current;
          if (!missed || !next) return numberRound();
          return [next, missed, ...rest];
        });
        setTurn((value) => value + 1);
      }}
    />
  );
}
