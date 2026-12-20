import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function Section({ id, title, description, children }: SectionProps) {
  const headingId = `${id}-titulo`;

  return (
    <section id={id} aria-labelledby={headingId} className="mx-auto max-w-6xl px-5 pt-20">
      <h2 id={headingId} className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted mt-3 max-w-2xl leading-relaxed text-pretty">{description}</p>
      )}
      <div className="mt-8">{children}</div>
    </section>
  );
}
