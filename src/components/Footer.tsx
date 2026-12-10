import Link from "next/link";
import { Logo } from "./Logo";
import { NETWORK_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              {SITE.tagline}. Open-source vector icons, lightweight pure CSS spinners, and production UI blocks designed to copy directly into React, Vue, Next.js, and static HTML projects.
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              MIT &amp; CC0 1.0 Public Domain · Zero tracking · Client-side tools
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Library
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600">
                <li><Link href="/free-svg-icons-download/" className="hover:text-blue-600">Free SVG Icons</Link></li>
                <li><Link href="/loaders/" className="hover:text-blue-600">480 CSS Loaders</Link></li>
                <li><Link href="/components/" className="hover:text-blue-600">840 UI Blocks</Link></li>
                <li><Link href="/studio/" className="hover:text-blue-600">SVG Optimizer Studio</Link></li>
                <li><Link href="/developers/" className="hover:text-blue-600">API &amp; Shortcuts</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Legal &amp; Info
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600">
                <li><Link href="/license/" className="hover:text-blue-600">MIT &amp; CC0 License</Link></li>
                <li><Link href="/privacy/" className="hover:text-blue-600">Privacy Policy</Link></li>
                <li><Link href="/terms/" className="hover:text-blue-600">Terms of Use</Link></li>
                <li><Link href="/contact/" className="hover:text-blue-600">Contact &amp; Support</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                CodeLove Network
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {NETWORK_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.title}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 {SITE.brand} · {SITE.domain}</p>
          <p>
            Built by{" "}
            <a href={SITE.creatorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-700 hover:text-blue-600">
              {SITE.creator}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
