"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { topics } from "@/data/site";
import { cn } from "@/lib/styles";

interface NavItem {
  href: string;
  label: string;
}

const navItems: readonly NavItem[] = [
  { href: "/", label: "Início" },
  ...topics.map(({ href, label }) => ({ href, label })),
];

// Client Component: precisa do usePathname para marcar a página atual
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1 overflow-x-auto text-sm">
      {navItems.map((item) => {
        const current = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "block rounded px-3 py-2 font-medium whitespace-nowrap transition-colors",
                current ? "text-wine bg-white" : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
