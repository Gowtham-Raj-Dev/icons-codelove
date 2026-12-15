import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetExplorer } from "@/components/AssetExplorer";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow={item.badge} title={item.title} description={item.description} />

      <AssetExplorer initialKind={item.kindFilter} title={item.metaTitle} />

      <section className="mx-auto max-w-4xl px-4 pb-12 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">FAQ</span>
        <h2 className="mt-3 text-2xl font-bold text-fg sm:text-3xl">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-3">
          {item.faq.map((q) => (
            <div key={q.q} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <h3 className="text-[15px] font-semibold text-fg">{q.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{q.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
