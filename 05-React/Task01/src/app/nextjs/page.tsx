import type { Metadata } from "next";
import { Counter } from "@/components/demos/Counter";
import { Callout } from "@/components/ui/Callout";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { FactList } from "@/components/ui/FactList";
import { InfoGrid } from "@/components/ui/InfoGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  appRouterFiles,
  appRouterTree,
  clientSample,
  componentComparison,
  nextFacts,
  pagesRouterTree,
  routerComparison,
  serverSample,
} from "@/data/nextjs";

export const metadata: Metadata = {
  title: "Estrutura do Next.js",
  description: "App Router, Pages Router, Server Components e Client Components no Next.js.",
};

// Server Component: esta página inteira é gerada no servidor
export default function NextPage() {
  return (
    <>
      <PageHeader
        eyebrow="next.js 16"
        title="Estrutura do Next.js"
        description="O Next.js é um framework feito sobre o React. Ele traz rotas por pastas, renderização no servidor e o build já configurado. Este site é um exemplo dele."
        accent="next"
      >
        <FactList facts={nextFacts} accent="next" columns={4} />
      </PageHeader>

      <Section
        id="app-router"
        title="App Router"
        description="O roteador atual, na pasta app/. Cada pasta é um pedaço da URL, e arquivos com nomes especiais definem o que aparece nela."
      >
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.15fr]">
          <CodeBlock sample={appRouterTree} />
          <InfoGrid items={appRouterFiles} columns={2} />
        </div>
      </Section>

      <Section
        id="pages-router"
        title="Pages Router"
        description="O roteador original, usado antes do Next.js 13. Cada arquivo dentro de pages/ é uma rota. Continua funcionando, mas os recursos novos só chegam ao App Router."
      >
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]">
          <CodeBlock sample={pagesRouterTree} />
          <ComparisonTable comparison={routerComparison} />
        </div>
      </Section>

      <Section
        id="componentes"
        title="Server Components e Client Components"
        description='No App Router, todo componente roda no servidor, a menos que o arquivo comece com "use client". Assim, só vai JavaScript para o navegador onde há interação.'
      >
        <ComparisonTable comparison={componentComparison} />

        <h3 className="font-display mt-12 text-xl font-bold">Os dois juntos, ao vivo</h3>
        <div className="border-line bg-surface mt-5 grid gap-6 rounded-lg border p-6 md:grid-cols-2">
          <div>
            <p className="text-muted font-mono text-xs">Server Component</p>
            <p className="mt-2 leading-relaxed">
              Este texto veio pronto do servidor. O navegador não recebeu nenhum JavaScript para
              mostrá-lo.
            </p>
          </div>
          <div>
            <p className="text-next font-mono text-xs">
              Client Component, com props initial=10 e step=5
            </p>
            <div className="mt-3">
              <Counter initial={10} step={5} />
            </div>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <CodeBlock sample={serverSample} />
          <CodeBlock sample={clientSample} />
        </div>
        <div className="mt-6">
          <Callout title="Regra prática" accent="next">
            Deixe o &quot;use client&quot; no menor componente possível. Neste site, só o menu, as
            abas de exemplos e o contador são Client Components. Todo o resto é Server Component.
          </Callout>
        </div>
      </Section>
    </>
  );
}
