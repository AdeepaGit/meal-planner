"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUserRound } from "lucide-react";

const LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/recipes", label: "Recipes" },
  { href: "/calendar", label: "Calendar" },
  { href: "/shopping-list", label: "Shopping List" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-10">
          <Link href="/dashboard" className="text-lg font-bold tracking-tight text-brand">
            MealPrep Pro
          </Link>
          <nav className="flex items-center gap-7">
            {LINKS.map((link) => {
              const active = pathname === link.href || pathname?.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`pb-1 text-[15px] font-medium transition ${
                    active
                      ? "border-b-2 border-brand text-brand"
                      : "border-b-2 border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <button
          aria-label="Account menu"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-background hover:text-foreground"
        >
          <CircleUserRound className="h-6 w-6" strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
}
