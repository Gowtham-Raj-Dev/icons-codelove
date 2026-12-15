import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function SimplePage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-fg">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to VectorIcons
      </Link>
      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</p>
      <h1 className="mt-3 text-[2rem] font-extrabold text-fg sm:text-5xl">{title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{intro}</p>

      <div className="mt-10 space-y-3">
        {sections.map((s) => (
          <section key={s.heading} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-base font-semibold text-fg">{s.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
