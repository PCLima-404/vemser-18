import type { Accent } from "@/types/content";

/** Junta classes CSS, ignorando valores falsos. */
export function cn(...classes: ReadonlyArray<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

interface AccentStyle {
  /** Texto colorido (contraste AA sobre o fundo escuro) */
  text: string;
  /** Borda e fundo suaves de chips e cards */
  soft: string;
  /** Linha fina no topo de cards */
  bar: string;
}

// Classes completas por extenso: o Tailwind só gera o que encontra escrito no código
export const accentStyles: Record<Accent, AccentStyle> = {
  typescript: {
    text: "text-ts",
    soft: "border-ts/30 bg-ts/10",
    bar: "bg-ts",
  },
  react: {
    text: "text-react",
    soft: "border-react/30 bg-react/10",
    bar: "bg-react",
  },
  next: {
    text: "text-next",
    soft: "border-next/30 bg-next/10",
    bar: "bg-next",
  },
};
