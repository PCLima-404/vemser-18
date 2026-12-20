import Link from "next/link";
import { site } from "@/data/site";
import { NavLinks } from "./NavLinks";

// Usado só aqui, por isso fica no mesmo arquivo
function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label={`${site.name}, página inicial`}
    >
      <span
        className="text-wine grid size-8 shrink-0 place-items-center rounded bg-white font-mono text-sm font-bold"
        aria-hidden="true"
      >
        {"</>"}
      </span>
      <span className="text-lg font-bold tracking-tight">{site.name}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="bg-wine sticky top-0 z-40 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Logo />
        <nav aria-label="Navegação principal" className="-mx-3 max-w-full">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
}
