import Link from "next/link";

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
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/" className="font-mono text-xs font-semibold text-blue-600 hover:underline">
        &lt;- Back to VectorIcons
      </Link>
      <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">{eyebrow}</p>
      <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{intro}</p>

      <div className="mt-8 space-y-6">
        {sections.map((s) => (
          <section key={s.heading} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h2 className="text-base font-bold text-slate-950">{s.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
