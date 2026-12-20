import Link from "next/link";
import type { Topic } from "@/types/content";
import { accentStyles, cn } from "@/lib/styles";

interface TopicCardProps {
  topic: Topic;
  index: number;
}

export function TopicCard({ topic, index }: TopicCardProps) {
  const style = accentStyles[topic.accent];

  return (
    <article className="group border-line bg-surface hover:border-wine relative flex flex-col overflow-hidden rounded-lg border p-6 transition-colors">
      <span className={cn("absolute inset-x-0 top-0 h-1", style.bar)} aria-hidden="true" />
      <p className={cn("font-mono text-xs", style.text)}>
        {String(index + 1).padStart(2, "0")} · {topic.label}
      </p>
      <h3 className="font-display mt-3 text-xl font-bold tracking-tight">
        {/* O link cobre o card inteiro pelo ::after */}
        <Link href={topic.href} className="after:absolute after:inset-0">
          {topic.title}
        </Link>
      </h3>
      <p className="text-muted mt-3 text-sm leading-relaxed">{topic.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {topic.highlights.map((highlight) => (
          <li key={highlight} className={cn("rounded border px-2.5 py-1 text-xs", style.soft)}>
            {highlight}
          </li>
        ))}
      </ul>
      <p className={cn("mt-auto pt-6 text-sm font-semibold", style.text)} aria-hidden="true">
        Ler página{" "}
        <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </p>
    </article>
  );
}
