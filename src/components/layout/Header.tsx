import Link from "next/link";

import { navItems, site } from "@/lib/site";

import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-rule bg-paper">
      <div className="mx-auto flex h-full max-w-[880px] items-center justify-between gap-3 px-5 sm:gap-6">
        <Link href="/" className="font-serif text-lg font-medium text-ink hover:text-accent">
          {site.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-3 text-sm sm:gap-5">
          <ul className="flex items-center gap-3 sm:gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.cvPath}
            download={site.cvFileName}
            className="font-medium text-accent underline decoration-1 underline-offset-4 hover:text-ink"
          >
            CV<span aria-hidden="true"> ↓</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
