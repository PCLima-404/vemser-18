import Link from "next/link";
import { site, topics } from "@/data/site";

const references = [
  { label: "Documentação do Next.js", href: "https://nextjs.org/docs" },
  { label: "Documentação do React", href: "https://react.dev" },
  { label: "React Router", href: "https://reactrouter.com" },
  { label: "Vite", href: "https://vite.dev" },
  { label: "TypeScript", href: "https://www.typescriptlang.org/docs" },
] as const;

export function Footer() {
  return (
    <footer className="border-line bg-surface mt-24 border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">{site.name}</p>
          <p className="text-muted mt-3 max-w-sm text-sm leading-relaxed">{site.description}</p>
        </div>

        <nav aria-labelledby="rodape-paginas">
          <h2
            id="rodape-paginas"
            className="text-muted text-xs font-semibold tracking-widest uppercase"
          >
            Páginas
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href="/"
                className="hover:text-next underline-offset-4 transition-colors hover:underline"
              >
                Início
              </Link>
            </li>
            {topics.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  className="hover:text-next underline-offset-4 transition-colors hover:underline"
                >
                  {topic.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-muted text-xs font-semibold tracking-widest uppercase">Fontes</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {references.map((reference) => (
              <li key={reference.href}>
                <a
                  href={reference.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-next underline-offset-4 transition-colors hover:underline"
                >
                  {reference.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
