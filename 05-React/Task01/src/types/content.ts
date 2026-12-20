/** Cor de destaque de cada assunto do site. */
export type Accent = "typescript" | "react" | "next";

export interface Topic {
  href: string;
  /** Texto curto usado no menu */
  label: string;
  title: string;
  summary: string;
  accent: Accent;
  /** Assuntos que a página cobre, mostrados no card da página inicial */
  highlights: readonly string[];
}

export interface Fact {
  label: string;
  value: string;
}

export interface CodeSample {
  filename: string;
  code: string;
}

export interface TranspileExample {
  id: string;
  label: string;
  description: string;
  typescript: CodeSample;
  javascript: CodeSample;
}

export interface InfoItem {
  title: string;
  description: string;
}

export interface ComparisonRow {
  aspect: string;
  values: readonly [string, string];
}

export interface Comparison {
  caption: string;
  columns: readonly [string, string];
  rows: readonly ComparisonRow[];
}

export interface ToolRow {
  name: string;
  maker: string;
  language: string;
  checksTypes: boolean;
  usedBy: string;
}
