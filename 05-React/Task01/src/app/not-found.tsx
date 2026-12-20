import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-5 py-28">
      <p className="text-next font-mono text-sm">Erro 404</p>
      <h1 className="font-display mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Esta rota não existe
      </h1>
      <p className="text-muted mt-5 text-lg leading-relaxed">
        No App Router, só vira página a pasta que tem um arquivo page.tsx. Esta não tem.
      </p>
      <Link
        href="/"
        className="bg-wine hover:bg-wine-dark mt-8 rounded-lg px-5 py-3 font-semibold text-white transition"
      >
        Voltar ao início
      </Link>
    </section>
  );
}
