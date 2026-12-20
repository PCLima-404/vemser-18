import type { CodeSample, Comparison, Fact, InfoItem } from "@/types/content";

export const viteTree: CodeSample = {
  filename: "npm create vite@latest meu-app -- --template react-ts",
  code: `meu-app/
├── index.html          ← porta de entrada: tem a <div id="root">
├── public/             ← arquivos servidos como estão (favicon, ícones)
├── src/
│   ├── main.tsx        ← liga o React ao HTML com o React DOM
│   ├── App.tsx         ← componente raiz da aplicação
│   ├── App.css
│   ├── index.css
│   └── assets/         ← imagens importadas pelos componentes
├── vite.config.ts      ← plugins e opções do Vite
├── tsconfig.json       ← aponta para os dois arquivos abaixo
├── tsconfig.app.json   ← regras do código em src/
├── tsconfig.node.json  ← regras do vite.config.ts
└── package.json`,
};

export const entryFlow: readonly InfoItem[] = [
  {
    title: "index.html",
    description:
      "O Vite serve este arquivo primeiro. Ele só tem a div vazia e o script de main.tsx.",
  },
  {
    title: "main.tsx",
    description: "O React DOM cria a raiz dentro da div e desenha o componente App nela.",
  },
  {
    title: "App.tsx",
    description: "Daqui para baixo é só React: componentes, estado e, se houver, as rotas.",
  },
];

export const mainSample: CodeSample = {
  filename: "src/main.tsx",
  code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);`,
};

export const reactVsDom: Comparison = {
  caption: "Os dois pacotes que todo projeto React no navegador instala",
  columns: ["react", "react-dom"],
  rows: [
    {
      aspect: "Papel",
      values: [
        "Define componentes, JSX, hooks e o estado",
        "Leva o resultado do React para o DOM do navegador",
      ],
    },
    {
      aspect: "Depende do navegador?",
      values: ["Não: também é usado no React Native", "Sim: só funciona com HTML e DOM"],
    },
    {
      aspect: "APIs principais",
      values: ["useState, useEffect, memo, StrictMode", "createRoot, hydrateRoot, createPortal"],
    },
    {
      aspect: "Onde aparece",
      values: ["Em todos os componentes", "Quase só no main.tsx"],
    },
  ],
};

export const routerFacts: readonly Fact[] = [
  { label: "Versão atual", value: "8.5.5 (npm, dezembro de 2026)" },
  { label: "Lançamento da v8", value: "17 de junho de 2026" },
  { label: "Criadores", value: "Michael Jackson e Ryan Florence" },
  { label: "Mantido por", value: "Equipe do Remix, hoje parte da Shopify" },
  { label: "Licença", value: "MIT (código aberto)" },
  { label: "Pacote", value: "react-router (o react-router-dom saiu na v8)" },
];

export const routerModes: readonly InfoItem[] = [
  {
    title: "Declarativo",
    description:
      "Rotas escritas como componentes <Routes> e <Route>. É o jeito mais simples e o mais usado em projetos pequenos.",
  },
  {
    title: "Data",
    description:
      "Rotas em um objeto com createBrowserRouter. Cada rota pode carregar dados (loader) e tratar formulários (action).",
  },
  {
    title: "Framework",
    description:
      "Usa o plugin do React Router no Vite, com rotas por arquivo e renderização no servidor. É a evolução do Remix.",
  },
];

export const routerSample: CodeSample = {
  filename: "src/main.tsx (modo Data)",
  code: `import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout, // tem o <Outlet /> onde as páginas aparecem
    children: [
      { index: true, Component: Home },
      { path: "sobre", Component: Sobre },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);`,
};

export const linkSample: CodeSample = {
  filename: "src/Layout.tsx",
  code: `import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Início</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
      </nav>
      <Outlet />
    </>
  );
}`,
};
