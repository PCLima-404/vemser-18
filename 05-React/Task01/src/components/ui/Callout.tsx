import type { ReactNode } from "react";
import type { Accent } from "@/types/content";
import { accentStyles, cn } from "@/lib/styles";

interface CalloutProps {
  title: string;
  accent: Accent;
  children: ReactNode;
}

export function Callout({ title, accent, children }: CalloutProps) {
  const style = accentStyles[accent];

  return (
    <aside className="border-line bg-surface relative overflow-hidden rounded-md border p-5 pl-6">
      <span className={cn("absolute inset-y-0 left-0 w-1", style.bar)} aria-hidden="true" />
      <p className={cn("font-display font-bold", style.text)}>{title}</p>
      <div className="text-muted mt-2 text-sm leading-relaxed">{children}</div>
    </aside>
  );
}
