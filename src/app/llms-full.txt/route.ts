import { ALL_ASSETS, CATEGORIES, getCategoryCounts } from "@/lib/catalog";
import { LANDINGS } from "@/lib/landings";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const counts = getCategoryCounts();
  const lines = [
    `# ${SITE.name} (${SITE.domain}) — Full AI Reference`,
    "",
    `> ${SITE.description} Free MIT / CC0 assets with React JSX, HTML, SVG, CSS, Data URI, and PNG export directly in the browser.`,
    "",
    `Overview: ${SITE.url}/llms.txt · Sitemap: ${SITE.url}/sitemap.xml`,
    "",
    "## Pages & Tools",
    `- ${SITE.url}/ — Full Asset Explorer (${ALL_ASSETS.length} total assets)`,
    `- ${SITE.url}/loaders/ — Pure CSS Loading Spinners`,
    `- ${SITE.url}/components/ — Tailwind CSS & React UI Blocks`,
    `- ${SITE.url}/studio/ — SVG Optimizer, React JSX Converter & Data URI Generator`,
    `- ${SITE.url}/developers/ — Developer Integration Guide`,
    "",
    "## Guides & FAQs",
    ...LANDINGS.flatMap((l) => [
      `### ${l.title} (${SITE.url}/${l.slug}/)`,
      l.description,
      ...l.faq.map((f) => `- Q: ${f.q} A: ${f.a}`),
      "",
    ]),
    "## Categories & Asset Index",
    ...CATEGORIES.flatMap((c) => {
      const items = ALL_ASSETS.filter((a) => a.category === c.slug);
      return [
        `### ${c.label} (${counts[c.slug] ?? items.length} assets) — ${SITE.url}/category/${c.slug}/`,
        c.description,
        items.slice(0, 60).map((a) => `- [${a.name}](${SITE.url}/asset/${a.slug}/) (${a.kind})`).join("\n"),
        items.length > 60 ? `- …and ${items.length - 60} more in ${SITE.url}/category/${c.slug}/` : "",
        "",
      ];
    }),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
