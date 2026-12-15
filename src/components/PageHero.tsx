import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Top block for collection, loader, block and landing pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumb?: string;
}) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-16">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-subtle">
            <Link href="/" className="transition hover:text-fg">VectorIcons</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-muted">{crumb}</span>
          </nav>
        )}
        <span className="inline-flex items-center rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs font-semibold text-accent">
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-4xl text-[2.1rem] font-extrabold text-fg sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>
      </div>
    </section>
  );
}
