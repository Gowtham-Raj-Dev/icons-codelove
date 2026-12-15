import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetExplorer } from "@/components/AssetExplorer";
import { PageHero } from "@/components/PageHero";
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
    <div>
      <PageHero eyebrow="Collection" title={cat.label} description={cat.description} crumb={cat.label} />
      <AssetExplorer
        initialKind={cat.kind}
        initialCategory={cat.slug}
        eyebrow="Collection library"
        title={`${cat.label} Library`}
        intro="Use the filters to switch collection, style, colour and stroke. Click any card for the full editor and downloads."
      />
    </div>
  );
}
