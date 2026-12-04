import { countTones } from "@/lib/memory";

export function LearnMarks({ ids, stamp = 0 }: { ids: string[]; stamp?: number }) {
  const counts = countTones(ids);
  void stamp;
  return (
    <div className="flex items-center gap-1.5" aria-label={`${counts.red} missed, ${counts.yellow} checked, ${counts.green} completed`}>
      <span className="metal-bronze grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs">{counts.red}</span>
      <span className="metal-silver grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs">{counts.yellow}</span>
      <span className="metal-gold grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs">{counts.green}</span>
    </div>
  );
}
