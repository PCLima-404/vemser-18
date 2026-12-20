import type { Metadata } from "next";
import { TranspileDemo } from "@/components/demos/TranspileDemo";
import { Callout } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { InfoGrid } from "@/components/ui/InfoGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ToolTable } from "@/components/ui/ToolTable";
import {
  keyPoints,
  tools,
  transpileExamples,
  transpileSteps,
  tsconfigSample,
} from "@/data/typescript";

export const metadata: Metadata = {
  title: "Transpilação de TS para JS",
  description: "Como o TypeScript vira JavaScript e quais ferramentas fazem esse trabalho.",
};

export default function TypeScriptPage() {
  return (
    <>
      <PageHeader
        eyebrow=".ts → .js"
        title="Transpilação de TypeScript para JavaScript"
        description="O TypeScript é JavaScript com tipos. Os tipos ajudam enquanto você escreve, mas precisam sair do código antes de ele rodar no navegador ou no Node.js."
        accent="typescript"
      >
        <InfoGrid items={keyPoints} headingLevel={2} />
      </PageHeader>

      <Section
        id="exemplos"
        title="Antes e depois"
        description="Saídas reais do tsc. Escolha um exemplo e compare o TypeScript com o JavaScript gerado."
      >
        <TranspileDemo examples={transpileExamples} />
      </Section>

      <Section
        id="etapas"
        title="O que acontece por dentro"
        description="As quatro etapas de um transpilador, do arquivo .ts ao .js."
      >
        <InfoGrid items={transpileSteps} numbered columns={4} />
      </Section>

      <Section
        id="ferramentas"
        title="Quem faz a transpilação"
        description="Só o tsc confere os tipos. As outras ferramentas apenas apagam as anotações, e por isso são bem mais rápidas."
      >
        <ToolTable tools={tools} />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Callout title="No Next.js" accent="next">
            O SWC transforma o código durante o desenvolvimento e o build. O comando next build
            também usa o TypeScript para checar os tipos, então um erro de tipo impede a publicação.
          </Callout>
          <Callout title="No Vite" accent="react">
            O Oxc só remove os tipos e não checa nada. Por isso o modelo do Vite roda tsc -b antes
            de vite build no script de build.
          </Callout>
        </div>
      </Section>

      <Section
        id="tsconfig"
        title="Quem decide o resultado: o tsconfig.json"
        description="As opções principais que mudam o JavaScript gerado e o nível de checagem."
      >
        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
          <CodeBlock sample={tsconfigSample} />
          <Callout title="TypeScript 7" accent="typescript">
            Lançado em julho de 2026, o TypeScript 7 reescreveu o compilador em Go e ficou cerca de
            10 vezes mais rápido. Ele ainda não oferece a API de JavaScript que o Next.js usa, por
            isso este projeto continua no TypeScript 5.
          </Callout>
        </div>
      </Section>
    </>
  );
}
