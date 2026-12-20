import type { Metadata } from "next";
import { Callout } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { FactList } from "@/components/ui/FactList";
import { InfoGrid } from "@/components/ui/InfoGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  entryFlow,
  linkSample,
  mainSample,
  reactVsDom,
  routerFacts,
  routerModes,
  routerSample,
  viteTree,
} from "@/data/react-vite";

export const metadata: Metadata = {
  title: "React puro com Vite",
  description: "Estrutura de um projeto React com Vite, o papel do React DOM e o React Router.",
};

export default function ReactVitePage() {
  return (
    <>
      <PageHeader
        eyebrow="react + react-dom + vite"
        title="React puro com Vite"
        description="Sem framework, o React só desenha componentes. O Vite cuida do servidor de desenvolvimento e do build, o React DOM liga tudo ao HTML e as rotas ficam por conta de uma biblioteca à parte."
        accent="react"
      />

      <Section
        id="estrutura"
        title="Estrutura de um projeto novo"
        description="É o que o modelo react-ts do Vite 8 cria. Diferente do Next.js, a entrada é um arquivo HTML."
      >
        <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
          <CodeBlock sample={viteTree} />
          <InfoGrid items={entryFlow} numbered columns={2} />
        </div>
      </Section>

      <Section
        id="react-dom"
        title="React DOM"
        description="O React é dividido em dois pacotes. Um descreve a interface e o outro a coloca na página."
      >
        <ComparisonTable comparison={reactVsDom} />
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
          <CodeBlock sample={mainSample} />
          <Callout title="O que cada linha faz" accent="react">
            O createRoot, do pacote react-dom/client, assume o controle da div root. O render
            desenha o App dentro dela, e a partir daí o React DOM atualiza só o que mudar na tela. O
            StrictMode roda verificações extras, apenas em desenvolvimento.
          </Callout>
        </div>
      </Section>

      <Section
        id="react-router"
        title="React Router"
        description="O React não tem rotas. Em um projeto com Vite, a biblioteca mais usada para isso é o React Router, que troca o componente da tela conforme a URL, sem recarregar a página."
      >
        <FactList facts={routerFacts} accent="react" />

        <h3 className="font-display mt-12 text-xl font-bold">Três formas de usar</h3>
        <div className="mt-5">
          <InfoGrid items={routerModes} />
        </div>

        <h3 className="font-display mt-12 text-xl font-bold">Aplicação no projeto</h3>
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-2">
          <CodeBlock sample={routerSample} />
          <CodeBlock sample={linkSample} />
        </div>
        <div className="mt-6">
          <Callout title="Diferença para o Next.js" accent="next">
            Aqui as rotas são escritas à mão em um objeto. No Next.js, cada pasta com page.tsx já
            vira uma rota, e o Link vem do próprio framework.
          </Callout>
        </div>
      </Section>
    </>
  );
}
