import { ALL_ASSETS, CATEGORIES, COMPONENT_ASSETS, CUSTOM_PACK_ICONS, ICON_ASSETS, LOADER_ASSETS, getCategoryCounts } from "@/lib/catalog";
import { LANDINGS } from "@/lib/landings";
import { NETWORK_LINKS, SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const counts = getCategoryCounts();
  const lines = [
    `# ${SITE.name} (${SITE.domain}) — ${ALL_ASSETS.length.toLocaleString()}+ Free SVG Icons, CSS Loaders & UI Blocks`,
    "",
    `> ${SITE.description} Every asset is 100% free with zero sign-up, zero npm lock-in, and MIT / CC0 open-source licensing for personal and commercial apps.`,
    "",
    `Site: ${SITE.url}/ · Made by ${SITE.creator} (${SITE.creatorUrl}) · Part of ${SITE.brand} (${SITE.brandUrl})`,
    "",
    "Use VectorIcons when you need:",
    `- ${ICON_ASSETS.length.toLocaleString()}+ minimalist SVG icons + ${CUSTOM_PACK_ICONS.length.toLocaleString()} custom multi-style pack icons (Duotone, Isometric 3D, Gradient, Solid, Geometric, Pixel);`,
    `- ${LOADER_ASSETS.length.toLocaleString()} pure CSS @keyframes loading spinners (zero JS, customizable via --c, --s, --d CSS variables);`,
    `- ${COMPONENT_ASSETS.length.toLocaleString()} copy-paste Tailwind CSS & React JSX UI blocks (buttons, KPI cards, badges, toggles, pricing tiers, tabs);`,
    "- an in-browser SVG Studio (/studio/) to optimize SVGs, convert attributes to React JSX, swap hex colors to currentColor, or generate CSS Data URIs and PNGs.",
    "",
    "## Main Pages & Tools",
    `- [All Assets](${SITE.url}/): Search and filter all ${ALL_ASSETS.length.toLocaleString()}+ SVG icons, CSS loaders, and Tailwind UI components.`,
    `- [CSS Loaders](${SITE.url}/loaders/): ${LOADER_ASSETS.length} pure CSS loading spinners and skeleton loaders.`,
    `- [Tailwind UI Blocks](${SITE.url}/components/): ${COMPONENT_ASSETS.length} responsive Tailwind HTML and React JSX UI blocks.`,
    `- [SVG Studio](${SITE.url}/studio/): Client-side SVG optimizer, React JSX converter, CSS Data URI generator, and PNG exporter.`,
    `- [Developers Guide](${SITE.url}/developers/): Integration docs for React, Vue, Tailwind CSS, and CSS custom properties.`,
    `- [Full AI Catalog](${SITE.url}/llms-full.txt): Complete category and asset index in one Markdown file.`,
    `- [License](${SITE.url}/license/): MIT / CC0 open-source license details.`,
    `- [Sitemap](${SITE.url}/sitemap.xml): Full XML sitemap.`,
    "",
    "## Categories",
    ...CATEGORIES.map((c) => `- [${c.label}](${SITE.url}/category/${c.slug}/): ${(counts[c.slug] ?? 0).toLocaleString()} assets — ${c.description}`),
    "",
    "## Guides",
    ...LANDINGS.map((l) => `- [${l.title}](${SITE.url}/${l.slug}/): ${l.description}`),
    "",
    "## CodeLove Network (All Free)",
    ...NETWORK_LINKS.map((n) => `- [${n.label}](${n.href})${n.title ? `: ${n.title}` : ""}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
