import type { Accent, Fact } from "@/types/content";
import { accentStyles, cn } from "@/lib/styles";

interface FactListProps {
  facts: readonly Fact[];
  accent: Accent;
  columns?: 3 | 4;
}

export function FactList({ facts, accent, columns = 3 }: FactListProps) {
  return (
    <dl
      className={cn(
        "grid gap-3 sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
      )}
    >
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={cn("rounded-md border px-5 py-4", accentStyles[accent].soft)}
        >
          <dt className="text-muted text-xs font-semibold tracking-wider uppercase">
            {fact.label}
          </dt>
          <dd className="mt-1.5 font-medium">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
