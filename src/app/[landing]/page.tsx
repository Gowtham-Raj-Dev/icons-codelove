import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetExplorer } from "@/components/AssetExplorer";
import { LANDING_MAP, LANDINGS } from "@/lib/landings";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const { landing } = await params;
  const item = LANDING_MAP.get(landing);
  if (!item) return {};
  return {
    title: item.metaTitle,
    description: item.description,
    keywords: item.keywords,
    alternates: { canonical: `/${item.slug}/` },
  };
}

export default async function LandingPage({ params }: { params: Promise<{ landing: string }> }) {
  const { landing } = await params;
  const item = LANDING_MAP.get(landing);
  if (!item) notFound();

  return (
    <div>
      <section className="blueprint-dots border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700">
            {item.badge}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
        </div>
      </section>

      <AssetExplorer initialKind={item.kindFilter} title={item.metaTitle} />

      <section className="mx-auto max-w-4xl px-4 pb-12 sm:px-6">
        <h2 className="text-xl font-extrabold text-slate-950">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-3">
          {item.faq.map((q) => (
            <div key={q.q} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-slate-950">{q.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{q.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
