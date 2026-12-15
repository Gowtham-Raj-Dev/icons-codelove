"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS, SISTER_TOOLS } from "@/lib/site";

export function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg/80 backdrop-blur-xl" />
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="VectorIcons Home" className="shrink-0">
          <Logo />
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary navigation" className="mr-2 hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive(item.href) ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/studio/"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-bg transition hover:bg-white/90"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">SVG Optimizer</span>
            <span className="sm:hidden">Optimizer</span>
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="ml-1.5 grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg transition hover:bg-white/5 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto border-t border-line bg-bg p-4 lg:hidden">
          <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">Navigation</p>
          <div className="grid gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center justify-between rounded-xl border px-4 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? "border-accent/50 bg-accent/10 text-fg"
                    : "border-line bg-surface text-muted hover:text-fg"
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
            ))}
          </div>

          <p className="mb-2 mt-7 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">CodeLove sister tools</p>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            {SISTER_TOOLS.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-between rounded-xl border border-line bg-surface px-4 text-sm font-medium text-muted hover:text-fg"
              >
                <span>{tool.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
