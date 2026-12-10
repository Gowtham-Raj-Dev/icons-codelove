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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-white/95 backdrop-blur-md" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="VectorIcons Home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://hdri.codelove.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 sm:inline-flex"
          >
            HDRI Studio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <Link
            href="/studio/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden xs:inline sm:inline">SVG Optimizer</span>
            <span className="sm:hidden">Studio</span>
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-900 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-slate-200 bg-white p-4 lg:hidden"
        >
          <p className="mb-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Navigation
          </p>
          <div className="grid gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm font-semibold transition ${
                    active
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </div>

          <p className="mb-2 mt-6 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            CodeLove Sister Tools
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {SISTER_TOOLS.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700"
              >
                <span>{tool.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
