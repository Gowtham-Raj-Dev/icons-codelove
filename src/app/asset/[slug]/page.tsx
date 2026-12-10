import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetDetailStudio } from "@/components/AssetDetailStudio";
import { JsonLd } from "@/components/JsonLd";
import { ALL_ASSETS, getAssetBySlug } from "@/lib/catalog";
import { assetJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ASSETS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getAssetBySlug(slug);
  if (!item) return {};
  const kindLabel =
    item.kind === "icon" ? "Free SVG Icon & React JSX" : item.kind === "loader" ? "Pure CSS Animated Loader" : "Tailwind & React UI Component";
  return {
    title: `${item.name} — ${kindLabel}`,
    description: `Copy ${item.name} (${item.category}) as clean markup, React JSX, or PNG download. Free MIT / CC0 asset by VectorIcons.`,
    alternates: { canonical: `/asset/${item.slug}/` },
  };
}

export default async function AssetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getAssetBySlug(slug);
  if (!item) notFound();

  const related = ALL_ASSETS.filter((a) => a.category === item.category && a.slug !== item.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={assetJsonLd({
          name: item.name,
          description: `${item.name} free ${item.kind} asset`,
          url: `${SITE.url}/asset/${item.slug}/`,
          category: item.category,
          license: "https://opensource.org/licenses/MIT",
        })}
      />
      <AssetDetailStudio assetItem={item} related={related} />
    </>
  );
}
