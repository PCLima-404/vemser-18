import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { TopicCard } from "@/components/ui/TopicCard";
import { site, topics } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="titulo-inicio" className="border-line bg-surface border-b">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-20 sm:pt-28">
          <p className="text-muted font-mono text-sm">{site.course}</p>
          <h1
            id="titulo-inicio"
            className="font-display mt-5 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl"
          >
            Do TypeScript que você escreve ao JavaScript que o navegador roda
          </h1>
          <p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed text-pretty">
            Três páginas curtas sobre o caminho do código em um projeto React: a transpilação, a
            estrutura com Vite e a estrutura com Next.js.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/typescript"
              className="bg-wine hover:bg-wine-dark rounded-lg px-5 py-3 font-semibold text-white transition"
            >
              Começar pela transpilação
            </Link>
            <Link
              href="/nextjs"
              className="border-line hover:bg-subtle rounded-lg border px-5 py-3 font-semibold transition-colors"
            >
              Ir direto ao Next.js
            </Link>
          </div>
        </div>
      </section>

      <Section
        id="assuntos"
        title="O que tem em cada página"
        description="Os assuntos seguem a ordem do caminho do código: primeiro o TypeScript, depois o React puro e, por fim, o framework."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {topics.map((topic, index) => (
            <TopicCard key={topic.href} topic={topic} index={index} />
          ))}
        </div>
      </Section>
    </>
  );
}
