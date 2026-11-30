"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const Logo = () => (
  <span className="font-display text-lg font-semibold tracking-tight text-foreground">Alex Maciel</span>
);

export function Navigation() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#projects", label: t.nav.projects },
    { href: "#stack", label: t.nav.stack },
    { href: "#experience", label: t.nav.experience },
    { href: "#education", label: t.nav.education },
    { href: "#contact", label: t.nav.contact },
  ];

  const localeButton = (code: "pt" | "en") => (
    <button
      type="button"
      onClick={() => setLocale(code)}
      aria-pressed={locale === code}
      className={cn(
        "rounded px-2 py-1 text-xs font-medium uppercase transition-colors focus-visible:outline-2 focus-visible:outline-ring",
        locale === code ? "text-primary" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {code}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95">
      <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6" aria-label="Principal">
        <Link href="/" aria-label="Início">
          <Logo />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-1 border-l border-border pl-6">
            {localeButton("pt")}
            {localeButton("en")}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
          className="text-sm text-muted-foreground md:hidden"
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
                {l.label}
              </a>
            ))}
            <div className="flex gap-1 pt-2">
              {localeButton("pt")}
              {localeButton("en")}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
