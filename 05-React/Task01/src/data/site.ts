import type { Topic } from "@/types/content";

export const site = {
  name: "Do TS ao Next",
  description:
    "Mini site de estudo sobre transpilação de TypeScript, React com Vite e a estrutura do Next.js.",
  course: "Vem Ser DBC · VS18 · Módulo 05",
} as const;

// Fonte única para o menu, a página inicial e a navegação entre páginas
export const topics: readonly Topic[] = [
  {
    href: "/typescript",
    label: "TypeScript",
    title: "Transpilação de TS para JS",
    summary: "Como os tipos somem antes do código chegar ao navegador, e quem faz esse trabalho.",
    accent: "typescript",
    highlights: ["Exemplo antes e depois", "tsc, SWC, Babel e Oxc", "Checar tipos x transpilar"],
  },
  {
    href: "/react-vite",
    label: "React + Vite",
    title: "React puro com Vite",
    summary:
      "A estrutura de um projeto React sem framework: React DOM, entrada da aplicação e rotas.",
    accent: "react",
    highlights: ["Estrutura de pastas", "React DOM", "React Router: versão e fabricante"],
  },
  {
    href: "/nextjs",
    label: "Next.js",
    title: "Estrutura do Next.js",
    summary:
      "Os dois roteadores do framework e a divisão entre componentes de servidor e de cliente.",
    accent: "next",
    highlights: ["App Router", "Pages Router", "Server e Client Components"],
  },
];
