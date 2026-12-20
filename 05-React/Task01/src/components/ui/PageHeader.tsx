import type { ReactNode } from "react";
import type { Accent } from "@/types/content";
import { accentStyles, cn } from "@/lib/styles";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accent: Accent;
  /** Conteúdo extra abaixo do texto, como uma lista de fatos */
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, accent, children }: PageHeaderProps) {
  const style = accentStyles[accent];

  return (
    <header className="border-line bg-surface border-b">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:pt-24">
        <p className={cn("font-mono text-sm", style.text)}>{eyebrow}</p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="text-muted mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
          {description}
        </p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </header>
  );
}
