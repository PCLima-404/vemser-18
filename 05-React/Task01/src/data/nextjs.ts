import type { CodeSample, Comparison, Fact, InfoItem } from "@/types/content";

export const nextFacts: readonly Fact[] = [
  { label: "Versão usada aqui", value: "16.5.3" },
  { label: "Fabricante", value: "Vercel" },
  { label: "Roteador padrão", value: "App Router (pasta app/)" },
  { label: "Compilador", value: "SWC, com Turbopack como bundler" },
];

export const appRouterTree: CodeSample = {
  filename: "src/app/ (este próprio site)",
  code: `app/
├── layout.tsx        ← layout raiz: <html>, Header e Footer
├── page.tsx          → /
├── not-found.tsx     ← página de erro 404
├── globals.css       ← Tailwind e cores do tema
├── typescript/
│   └── page.tsx      → /typescript
├── react-vite/
│   └── page.tsx      → /react-vite
└── nextjs/
    └── page.tsx      → /nextjs`,
};

export const appRouterFiles: readonly InfoItem[] = [
  { title: "page.tsx", description: "Torna a pasta uma rota acessível pela URL." },
  {
    title: "layout.tsx",
    description: "Envolve as páginas e continua montado ao navegar entre elas.",
  },
  { title: "loading.tsx", description: "Mostrado enquanto a página carrega, com Suspense." },
  { title: "error.tsx", description: "Captura erros da rota sem derrubar o site inteiro." },
  { title: "not-found.tsx", description: "Página exibida quando a rota não existe." },
  { title: "route.ts", description: "Cria um endpoint de API, como GET e POST." },
];

export const pagesRouterTree: CodeSample = {
  filename: "pages/ (o mesmo site no Pages Router)",
  code: `pages/
├── _app.tsx          ← envolve todas as páginas
├── _document.tsx     ← estrutura do <html> e <body>
├── index.tsx         → /
├── typescript.tsx    → /typescript
├── react-vite.tsx    → /react-vite
├── nextjs.tsx        → /nextjs
├── 404.tsx           ← página de erro 404
└── api/
    └── hello.ts      → /api/hello`,
};

export const routerComparison: Comparison = {
  caption: "App Router e Pages Router lado a lado",
  columns: ["App Router", "Pages Router"],
  rows: [
    { aspect: "Pasta", values: ["app/", "pages/"] },
    {
      aspect: "O que vira rota",
      values: ["Pasta com page.tsx", "Cada arquivo dentro de pages/"],
    },
    {
      aspect: "Componentes",
      values: ["Server Components por padrão", "Todos rodam também no navegador"],
    },
    {
      aspect: "Layouts",
      values: ["layout.tsx em qualquer nível", "Um só, no _app.tsx"],
    },
    {
      aspect: "Busca de dados",
      values: ["async/await no próprio componente", "getStaticProps e getServerSideProps"],
    },
    { aspect: "Situação", values: ["Recomendado", "Suportado, para projetos antigos"] },
  ],
};

export const componentComparison: Comparison = {
  caption: "Quando usar cada tipo de componente",
  columns: ["Server Component", "Client Component"],
  rows: [
    {
      aspect: "Como declarar",
      values: ["Padrão, nada a fazer", '"use client" no topo do arquivo'],
    },
    {
      aspect: "Onde roda",
      values: ["Só no servidor", "No servidor (HTML inicial) e no navegador"],
    },
    {
      aspect: "JavaScript enviado",
      values: ["Nenhum para o componente", "O código do componente vai no bundle"],
    },
    {
      aspect: "Pode usar",
      values: [
        "async/await, banco de dados, chaves secretas",
        "useState, useEffect, onClick, window",
      ],
    },
    {
      aspect: "Exemplos neste site",
      values: ["Páginas, Header, Footer, cards", "Menu ativo, demo de transpilação, contador"],
    },
  ],
};

export const clientSample: CodeSample = {
  filename: "src/components/demos/Counter.tsx (resumido)",
  code: `"use client";

import { useState } from "react";

interface CounterProps {
  initial: number;
  step: number;
}

export function Counter({ initial, step }: CounterProps) {
  const [value, setValue] = useState(initial);
  return (
    <button onClick={() => setValue(value + step)}>
      Cliques: {value}
    </button>
  );
}`,
};

export const serverSample: CodeSample = {
  filename: "src/app/nextjs/page.tsx",
  code: `// Server Component: sem "use client"
import { Counter } from "@/components/demos/Counter";

export default function NextPage() {
  // Props saem do servidor e chegam ao componente do navegador
  return <Counter initial={0} step={1} />;
}`,
};
