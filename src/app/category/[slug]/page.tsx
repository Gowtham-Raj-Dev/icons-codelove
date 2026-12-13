import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetExplorer } from "@/components/AssetExplorer";
import { CATEGORIES, CATEGORY_MAP } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORY_MAP.get(slug);
  if (!cat) return {};
  return {
    title: `Free ${cat.label} SVG Icons & UI Assets — No Login, Copy SVG/React`,
    description: `Browse and download free ${cat.label.toLowerCase()} SVG icons and UI components: ${cat.description} Copy clean SVG or React JSX in one click — no login required.`,
    alternates: { canonical: `/category/${cat.slug}/` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CATEGORY_MAP.get(slug);
  if (!cat) notFound();

  return (
    <div className="pt-2">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600">Collection</span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-950">{cat.label}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{cat.description}</p>
        </div>
      </div>
      <AssetExplorer
        initialKind={cat.kind}
        initialCategory={cat.slug}
        title={`${cat.label} Library`}
      />
    </div>
  );
}
