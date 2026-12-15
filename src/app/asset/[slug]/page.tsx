import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetDetailStudio } from "@/components/AssetDetailStudio";
import { JsonLd } from "@/components/JsonLd";
import { ALL_ASSETS, BROWSE_ASSETS, getAssetBySlug } from "@/lib/catalog";
import type { StudioAsset } from "@/lib/catalog/types";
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

  // Same design in other colours / speeds / shapes, then varied picks from the same collection.
  const baseKey = (a: StudioAsset) =>
    a.kind === "pack-icon" ? `${a.category}|${a.tags[1]}` : a.kind === "loader" || a.kind === "component" ? a.family : a.slug;
  const variants = ALL_ASSETS.filter((a) => {
    if (a.slug === item.slug || a.category !== item.category || baseKey(a) !== baseKey(item)) return false;
    if (a.kind === "loader" && item.kind === "loader") return a.defaultSpeed === item.defaultSpeed || a.defaultColor === item.defaultColor;
    if (a.kind === "component" && item.kind === "component") return a.tags[3] === item.tags[3];
    return true;
  }).slice(0, 10);
  let related: StudioAsset[];
  if (item.kind === "icon") {
    // alphabetical neighbours in the same topic (camera → camera-off, aperture …)
    const topic = ALL_ASSETS.filter((a) => a.category === item.category);
    const at = topic.findIndex((a) => a.slug === item.slug);
    const start = Math.max(0, Math.min(at - 10, topic.length - 21));
    related = topic.slice(start, start + 21).filter((a) => a.slug !== item.slug).slice(0, 20);
  } else if (item.kind === "pack-icon") {
    // the same motif in the other five styles, then the other motifs of this style (same palette)
    const palette = item.tags[2];
    const otherStyles = ALL_ASSETS.filter(
      (a) => a.kind === "pack-icon" && a.category !== item.category && a.tags[1] === item.tags[1] && a.tags[2] === palette
    );
    const otherMotifs = ALL_ASSETS.filter(
      (a) => a.kind === "pack-icon" && a.category === item.category && a.tags[1] !== item.tags[1] && a.tags[2] === palette
    );
    related = [...otherStyles, ...otherMotifs];
  } else {
    related = BROWSE_ASSETS.filter(
      (a) => a.category === item.category && a.slug !== item.slug && baseKey(a) !== baseKey(item)
    ).slice(0, item.kind === "component" ? 8 : 20);
  }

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
      <AssetDetailStudio assetItem={item} related={related} variants={variants} />
    </>
  );
}
