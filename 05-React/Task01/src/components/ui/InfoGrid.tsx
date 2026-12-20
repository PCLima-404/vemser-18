import type { InfoItem } from "@/types/content";
import { cn } from "@/lib/styles";

interface InfoGridProps {
  items: readonly InfoItem[];
  /** Mostra 01, 02, 03... quando a ordem importa, como em etapas */
  numbered?: boolean;
  columns?: 2 | 3 | 4;
  /** Nível do título de cada item, para manter a ordem h1 → h2 → h3 */
  headingLevel?: 2 | 3;
}

const columnClasses: Record<NonNullable<InfoGridProps["columns"]>, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function InfoGrid({
  items,
  numbered = false,
  columns = 3,
  headingLevel = 3,
}: InfoGridProps) {
  const List = numbered ? "ol" : "ul";
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <List className={cn("grid gap-4", columnClasses[columns])}>
      {items.map((item, index) => (
        <li key={item.title} className="border-line bg-surface rounded-md border p-5">
          {numbered && (
            <span className="text-muted font-mono text-xs" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <Heading className={cn("font-display font-bold", numbered && "mt-2")}>
            {item.title}
          </Heading>
          <p className="text-muted mt-2 text-sm leading-relaxed">{item.description}</p>
        </li>
      ))}
    </List>
  );
}
