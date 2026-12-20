"use client";

import { useState } from "react";

interface CounterProps {
  initial: number;
  step: number;
}

// Client Component: usa estado e onClick, então precisa rodar no navegador
export function Counter({ initial, step }: CounterProps) {
  const [value, setValue] = useState(initial);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => setValue((current) => current + step)}
        className="bg-next text-page rounded-lg px-5 py-2.5 font-semibold transition hover:brightness-110 active:scale-95"
      >
        Somar {step}
      </button>
      <button
        type="button"
        onClick={() => setValue(initial)}
        className="border-line text-muted hover:text-fg rounded-lg border px-4 py-2.5 text-sm transition-colors"
      >
        Zerar
      </button>
      <p className="font-display text-3xl font-bold tabular-nums" aria-live="polite">
        {value}
      </p>
    </div>
  );
}
