import rawIcons from "@/data/lucide-icons.json";
import { LOADER_ASSETS } from "./loaders";
import { COMPONENT_ASSETS } from "./components";
import type { CategoryMeta, IconAsset, StudioAsset, SvgNodeTuple } from "./types";

interface RawIconEntry {
  s: string;
  n: string;
  c: string;
  g: SvgNodeTuple[];
}

export const ICON_ASSETS: IconAsset[] = (rawIcons as RawIconEntry[]).map((row) => ({
  kind: "icon",
  slug: row.s,
  name: row.n,
  category: row.c,
  nodes: row.g,
  tags: [row.s.replace(/-/g, " "), row.c, "svg icon", "vector"],
}));

export { LOADER_ASSETS } from "./loaders";
export { COMPONENT_ASSETS } from "./components";
export const ALL_ASSETS: StudioAsset[] = [...ICON_ASSETS, ...LOADER_ASSETS, ...COMPONENT_ASSETS];

const ASSET_MAP = new Map<string, StudioAsset>(ALL_ASSETS.map((a) => [a.slug, a]));

export function getAssetBySlug(slug: string): StudioAsset | undefined {
  return ASSET_MAP.get(slug);
}

export const CATEGORIES: CategoryMeta[] = [
  { slug: "interface", label: "UI & Interface", description: "Essential navigation, toggles, menus, and workspace controls.", kind: "icon" },
  { slug: "arrows", label: "Arrows & Flow", description: "Directional arrows, chevrons, swaps, and loop glyphs.", kind: "icon" },
  { slug: "code", label: "Code & Dev", description: "Developer, Git, database, API, and terminal icons.", kind: "icon" },
  { slug: "files", label: "Files & Docs", description: "Documents, folders, archives, and clipboard icons.", kind: "icon" },
  { slug: "communication", label: "Social & Comms", description: "Mail, chat, notifications, signal, and share icons.", kind: "icon" },
  { slug: "media", label: "Media & Audio", description: "Playback controls, mic, camera, and audio waveforms.", kind: "icon" },
  { slug: "commerce", label: "Commerce", description: "Shopping carts, wallets, receipts, tags, and badges.", kind: "icon" },
  { slug: "charts", label: "Charts & Data", description: "Analytics graphs, KPI gauges, tables, and sliders.", kind: "icon" },
  { slug: "design", label: "Design & Shapes", description: "Brushes, layers, geometry, and vector drawing tools.", kind: "icon" },
  { slug: "devices", label: "Devices & Tech", description: "Monitors, mobile phones, batteries, and hardware.", kind: "icon" },
  { slug: "users", label: "Users & Security", description: "Profiles, teams, locks, shields, and key icons.", kind: "icon" },
  { slug: "weather", label: "Nature & Weather", description: "Sun, clouds, leaves, waves, and organic vectors.", kind: "icon" },
  { slug: "travel", label: "Maps & Travel", description: "Location pins, navigation, transit, and clocks.", kind: "icon" },
  { slug: "health", label: "Health & Science", description: "Medical, atom, DNA, lab, and wellness icons.", kind: "icon" },
  { slug: "typography", label: "Text & Editor", description: "Formatting, alignment, fonts, and list controls.", kind: "icon" },
  { slug: "loaders", label: "CSS Loaders", description: "480 pure CSS animated spinners, rings, waves & skeletons.", kind: "loader" },
  { slug: "components", label: "UI Blocks", description: "840 Tailwind HTML & React micro-components ready to copy.", kind: "component" },
];

export const CATEGORY_MAP = new Map<string, CategoryMeta>(CATEGORIES.map((c) => [c.slug, c]));

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of ALL_ASSETS) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }
  return counts;
}

export type IconFrameMode = "bare" | "square" | "circle" | "tinted";

export function attrsToString(attrs: Record<string, string | number>): string {
  return Object.entries(attrs)
    .map(([k, v]) => `${k}="${String(v)}"`)
    .join(" ");
}

export function buildSvgMarkup(
  icon: IconAsset,
  opts?: { size?: number; strokeWidth?: number; color?: string; frame?: IconFrameMode }
): string {
  const size = opts?.size ?? 24;
  const strokeWidth = opts?.strokeWidth ?? 2;
  const color = opts?.color ?? "currentColor";
  const frame = opts?.frame ?? "bare";

  const inner = icon.nodes
    .map(([tag, attrs]) => `  <${tag} ${attrsToString(attrs)} />`)
    .join("\n");

  if (frame === "bare") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner}\n</svg>`;
  }

  const strokeBg = frame === "tinted" ? `${color}18` : "#ffffff";
  const bgShape =
    frame === "circle"
      ? `<circle cx="18" cy="18" r="17" fill="${strokeBg}" stroke="${color}" stroke-opacity="0.2" stroke-width="1.2" />`
      : `<rect x="1" y="1" width="34" height="34" rx="9" fill="${strokeBg}" stroke="${color}" stroke-opacity="0.22" stroke-width="1.2" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none">\n  ${bgShape}\n  <g transform="translate(6 6)" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner
    .split("\n")
    .map((l) => `  ${l}`)
    .join("\n")}\n  </g>\n</svg>`;
}

export function buildIconReactJsx(
  icon: IconAsset,
  opts?: { size?: number; strokeWidth?: number; color?: string; frame?: IconFrameMode }
): string {
  const compName =
    icon.name.replace(/[^a-zA-Z0-9]+/g, "") + "Icon";
  const svg = buildSvgMarkup(icon, opts)
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/stroke-opacity=/g, "strokeOpacity=");
  return `export function ${compName}() {\n  return (\n    ${svg.replace(/\n/g, "\n    ")}\n  );\n}`;
}

export function buildIconVueSfc(
  icon: IconAsset,
  opts?: { size?: number; strokeWidth?: number; color?: string; frame?: IconFrameMode }
): string {
  const svg = buildSvgMarkup(icon, opts);
  return `<template>\n  ${svg.replace(/\n/g, "\n  ")}\n</template>`;
}

export function buildSvgDataUri(svg: string): string {
  const encoded = encodeURIComponent(svg.replace(/\s+/g, " ").trim());
  return `url("data:image/svg+xml,${encoded}")`;
}
