"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { TranspileExample } from "@/types/content";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { cn } from "@/lib/styles";

interface TranspileDemoProps {
  examples: readonly TranspileExample[];
}

// Client Component: guarda qual exemplo está aberto (useState)
export function TranspileDemo({ examples }: TranspileDemoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const active = examples[activeIndex];

  if (!active) return null;

  // Setas do teclado trocam de aba, como pede o padrão de abas da WAI-ARIA
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Partial<Record<string, number>> = {
      ArrowRight: 1,
      ArrowLeft: -1,
    };
    let target: number | undefined;
    const move = moves[event.key];
    if (move !== undefined) target = (activeIndex + move + examples.length) % examples.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = examples.length - 1;
    if (target === undefined) return;

    event.preventDefault();
    setActiveIndex(target);
    tabsRef.current[target]?.focus();
  }

  return (
    <div className="border-line bg-subtle rounded-lg border p-3 sm:p-4">
      <div
        role="tablist"
        aria-label="Exemplos de transpilação"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap gap-2"
      >
        {examples.map((example, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={example.id}
              ref={(element) => {
                tabsRef.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-aba-${example.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-painel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                selected ? "bg-ts text-page" : "text-muted hover:bg-subtle hover:text-fg",
              )}
            >
              {example.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-painel`}
        aria-labelledby={`${baseId}-aba-${active.id}`}
        className="mt-4"
      >
        <p className="text-muted px-1 text-sm leading-relaxed">{active.description}</p>
        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <CodeBlock sample={active.typescript} />
          <p
            className="text-ts flex items-center justify-center gap-2 py-1 font-mono text-xs lg:flex-col lg:self-center"
            aria-hidden="true"
          >
            <span className="lg:hidden">↓</span>
            <span className="hidden lg:inline">→</span>
            tsc
          </p>
          <CodeBlock sample={active.javascript} />
        </div>
      </div>
    </div>
  );
}
