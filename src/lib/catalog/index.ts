import rawIcons from "@/data/lucide-icons.json";
import { COMPONENT_ASSETS } from "./components";
import { CUSTOM_PACK_ICONS } from "./custom-icons";
import { LOADER_ASSETS } from "./loaders";
import type {
  CategoryMeta,
  CustomPackIconAsset,
  DesignStyleLevel,
  IconAsset,
  StudioAsset,
  SvgNodeTuple,
} from "./types";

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

export { CUSTOM_PACK_ICONS, LOADER_ASSETS, COMPONENT_ASSETS };

export const ALL_ASSETS: StudioAsset[] = [
  ...CUSTOM_PACK_ICONS,
  ...ICON_ASSETS,
  ...LOADER_ASSETS,
  ...COMPONENT_ASSETS,
];

const ASSET_MAP = new Map<string, StudioAsset>(ALL_ASSETS.map((a) => [a.slug, a]));

/* ------------------------------------------------------------------ */
/* Browse order: variety first, colour variants last.                  */
/* ------------------------------------------------------------------ */

/** Well-known icons shown first so the library opens on familiar shapes. */
const FEATURED_ICON_SLUGS = [
  "sparkles", "rocket", "heart", "star", "house", "search", "settings", "bell", "camera", "guitar",
  "cloud", "zap", "shield-check", "globe", "map-pin", "calendar", "mail", "message-circle", "user", "users",
  "lock", "key", "shopping-cart", "credit-card", "wallet", "gift", "trophy", "flame", "leaf", "sun",
  "moon", "umbrella", "coffee", "pizza", "plane", "car", "ship", "anchor", "compass", "palette",
  "brush", "pen-tool", "layers", "box", "package", "cpu", "terminal", "code", "database", "server",
  "wifi", "battery-charging", "smartphone", "laptop", "monitor", "headphones", "mic", "video", "film", "image",
  "book-open", "file-text", "folder", "clipboard", "bookmark", "tag", "flag", "target", "chart-bar", "chart-pie",
  "trending-up", "activity", "heart-pulse", "atom", "dna", "flask-conical", "graduation-cap", "briefcase", "building", "store",
  "send", "share-2", "link", "download", "upload", "refresh-cw", "arrow-right", "circle-check", "lightbulb", "info",
  "eye", "thumbs-up", "cat", "ghost", "crown", "gem", "diamond", "puzzle", "gamepad-2", "dice-5",
  "brain", "bot", "telescope", "microscope", "mountain", "trees", "flower", "cake", "ice-cream-cone", "apple",
  "bird", "fish", "rabbit", "dog", "train-front", "bus", "satellite", "wand-sparkles", "magnet", "feather",
];

const PREFERRED_PALETTES = ["cobalt", "violet", "emerald", "amber", "rose", "cyan", "indigo", "orange", "teal"];
const PACK_ORDER = ["gradient", "isometric", "duotone", "pixel", "solid", "geometric"] as const;
const LOADER_COLORS = ["cobalt", "violet", "emerald", "amber", "rose"];

/** Round-robin through several lists: a0, b0, c0, a1, b1, c1 … */
function interleave<T>(lists: T[][]): T[] {
  const out: T[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i += 1) {
    for (const l of lists) if (i < l.length) out.push(l[i]);
  }
  return out;
}

/** Reorder a list by a fixed stride (i·k mod n) so consecutive items differ in colour / speed / shape. */
function spread<T>(list: T[]): T[] {
  const n = list.length;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const k = [7, 5, 4, 3, 2].find((s) => s < n && gcd(s, n) === 1);
  if (!k) return list;
  return list.map((_, i) => list[(i * k) % n]);
}

function groupBy<T>(items: T[], key: (item: T) => string): Map<string, T[]> {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    const bucket = map.get(k);
    if (bucket) bucket.push(item);
    else map.set(k, [item]);
  }
  return map;
}

function buildBrowseOrder(): StudioAsset[] {
  // Lucide icons: featured ones, then one from each topic in turn.
  const bySlug = new Map(ICON_ASSETS.map((i) => [i.slug, i]));
  const featured = FEATURED_ICON_SLUGS.map((s) => bySlug.get(s)).filter(Boolean) as IconAsset[];
  const featuredSet = new Set(featured.map((i) => i.slug));
  const rest = ICON_ASSETS.filter((i) => !featuredSet.has(i.slug));
  const icons = [...featured, ...interleave([...groupBy(rest, (i) => i.category).values()])];

  // Pack icons: one colour per (style × motif) base first, mixing styles; the other colours go last.
  // Round r, style pi uses motif (r + 3·pi) mod n, so the 6 styles of one round all show different motifs.
  const packBases = groupBy(CUSTOM_PACK_ICONS, (p) => `${p.category}|${p.tags[1]}`);
  const motifs = [...new Set(CUSTOM_PACK_ICONS.map((p) => p.tags[1]))];
  const packFirstMixed: StudioAsset[] = [];
  const packRest: StudioAsset[][] = [];
  for (let r = 0; r < motifs.length; r += 1) {
    PACK_ORDER.forEach((pack, pi) => {
      const mi = (r + pi * 3) % motifs.length;
      const variants = packBases.get(`${pack}|${motifs[mi]}`) ?? [];
      const want = PREFERRED_PALETTES[(mi * 2 + pi) % PREFERRED_PALETTES.length];
      const pick = variants.find((v) => v.tags[2] === want) ?? variants[0];
      if (!pick) return;
      packFirstMixed.push(pick);
      packRest.push(variants.filter((v) => v !== pick));
    });
  }

  // Loaders: one per animation family first.
  const loaderFamilies = [...groupBy(LOADER_ASSETS, (l) => l.family).values()];
  const loaderFirst: StudioAsset[] = [];
  const loaderRest: StudioAsset[][] = [];
  loaderFamilies.forEach((variants, i) => {
    const color = LOADER_COLORS[i % LOADER_COLORS.length];
    const pick = variants.find((v) => v.slug.includes(`-${color}-smooth`)) ?? variants[0];
    loaderFirst.push(pick);
    loaderRest.push(variants.filter((v) => v !== pick));
  });

  // UI blocks: one per component family first.
  const compFamilies = [...groupBy(COMPONENT_ASSETS, (c) => c.family).values()];
  const compFirst: StudioAsset[] = [];
  const compRest: StudioAsset[][] = [];
  compFamilies.forEach((variants, i) => {
    const pick = variants.filter((v) => v.accent !== "#0f172a")[(i * 7) % 50] ?? variants[0];
    compFirst.push(pick);
    compRest.push(variants.filter((v) => v !== pick));
  });

  // Mix: blocks of 9 vector icons + 2 pack icons + 1 loader or UI block.
  const extras = interleave([loaderFirst, compFirst]);
  const mixed: StudioAsset[] = [];
  let ii = 0;
  let pi = 0;
  let ei = 0;
  while (ii < icons.length || pi < packFirstMixed.length || ei < extras.length) {
    for (let k = 0; k < 9 && ii < icons.length; k += 1) mixed.push(icons[ii++]);
    for (let k = 0; k < 2 && pi < packFirstMixed.length; k += 1) mixed.push(packFirstMixed[pi++]);
    if (ei < extras.length) mixed.push(extras[ei++]);
  }

  // Colour / speed / shape variants at the very end, still mixed so no icon repeats back to back
  // and neighbouring cards don't share a colour.
  const variants = interleave([
    interleave(packRest.map(spread)),
    interleave(loaderRest.map(spread)),
    interleave(compRest.map(spread)),
  ]);
  return [...mixed, ...variants];
}

/** Every asset in the order the library shows it (filters keep this order). */
export const BROWSE_ASSETS: StudioAsset[] = buildBrowseOrder();

const FEATURED_SET = new Set(FEATURED_ICON_SLUGS);

/** `n` varied assets of one collection for preview cards: featured icons first, then spread across the rest. */
export function samplesFor(category: string, n: number): StudioAsset[] {
  const all = BROWSE_ASSETS.filter((a) => a.category === category);
  const out = all.filter((a) => FEATURED_SET.has(a.slug)).slice(0, n);
  const pool = all.filter((a) => !out.includes(a));
  const need = n - out.length;
  if (need <= 0) return out;
  // packs, loaders and UI blocks already start with one of each base; plain icons get spread out
  if (all[0]?.kind !== "icon" || pool.length <= need) return [...out, ...pool.slice(0, need)];
  const step = pool.length / need;
  for (let i = 0; i < need; i += 1) out.push(pool[Math.floor(i * step)]);
  return out;
}

export function getAssetBySlug(slug: string): StudioAsset | undefined {
  return ASSET_MAP.get(slug);
}

export const CATEGORIES: CategoryMeta[] = [
  { slug: "duotone", label: "Duotone Icons", description: "100 multi-layered two-tone UI & SaaS vector icons.", kind: "pack-icon" },
  { slug: "isometric", label: "Isometric 3D", description: "100 clean isometric 3D shaded cubes, stacks & tech vectors.", kind: "pack-icon" },
  { slug: "gradient", label: "Gradient Badges", description: "100 app-store style multi-stop gradient squircle badges.", kind: "pack-icon" },
  { slug: "solid", label: "Solid Glyphs", description: "100 chunky filled silhouettes built for tab bars & dark themes.", kind: "pack-icon" },
  { slug: "geometric", label: "Brand Marks", description: "100 modern geometric emblems, crests & minimalist symbols.", kind: "pack-icon" },
  { slug: "pixel", label: "Pixel Arcade", description: "100 razor-sharp retro pixel grid UI & gaming icons.", kind: "pack-icon" },
  { slug: "interface", label: "UI & Interface", description: "Essential navigation, toggles, menus & workspace controls.", kind: "icon" },
  { slug: "arrows", label: "Arrows & Flow", description: "Directional arrows, chevrons, swaps & loop glyphs.", kind: "icon" },
  { slug: "code", label: "Code & Dev", description: "Developer, Git, database, API & terminal icons.", kind: "icon" },
  { slug: "files", label: "Files & Docs", description: "Documents, folders, archives & clipboard icons.", kind: "icon" },
  { slug: "communication", label: "Social & Comms", description: "Mail, chat, notifications, signal & share icons.", kind: "icon" },
  { slug: "media", label: "Media & Audio", description: "Playback controls, mic, camera & audio waveforms.", kind: "icon" },
  { slug: "commerce", label: "Commerce", description: "Shopping carts, wallets, receipts, tags & badges.", kind: "icon" },
  { slug: "charts", label: "Charts & Data", description: "Analytics graphs, KPI gauges, tables & sliders.", kind: "icon" },
  { slug: "design", label: "Design & Shapes", description: "Brushes, layers, geometry & vector drawing tools.", kind: "icon" },
  { slug: "devices", label: "Devices & Tech", description: "Monitors, mobile phones, batteries & hardware.", kind: "icon" },
  { slug: "users", label: "Users & Security", description: "Profiles, teams, locks, shields & key icons.", kind: "icon" },
  { slug: "weather", label: "Nature & Weather", description: "Sun, clouds, leaves, waves & organic vectors.", kind: "icon" },
  { slug: "travel", label: "Maps & Travel", description: "Location pins, navigation, transit & clocks.", kind: "icon" },
  { slug: "health", label: "Health & Science", description: "Medical, atom, DNA, lab & wellness icons.", kind: "icon" },
  { slug: "typography", label: "Text & Editor", description: "Formatting, alignment, fonts & list controls.", kind: "icon" },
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

export function attrsToString(attrs: Record<string, string | number>): string {
  return Object.entries(attrs)
    .map(([k, v]) => `${k}="${String(v)}"`)
    .join(" ");
}

export function buildPackIconSvg(item: CustomPackIconAsset, size = 32): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${item.viewBox}" fill="none">\n  ${item.svgBody}\n</svg>`;
}

export function buildSvgMarkup(
  icon: IconAsset,
  opts?: { size?: number; strokeWidth?: number; color?: string; styleLevel?: DesignStyleLevel }
): string {
  const size = opts?.size ?? 24;
  const strokeWidth = opts?.strokeWidth ?? 2;
  const color = opts?.color ?? "#0f172a";
  const level = opts?.styleLevel ?? "outline";

  const inner = icon.nodes
    .map(([tag, attrs]) => `  <${tag} ${attrsToString(attrs)} />`)
    .join("\n");

  if (level === "outline") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner}\n</svg>`;
  }

  if (level === "duotone") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner}\n</svg>`;
  }

  if (level === "solid") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none">\n  <rect x="2" y="2" width="32" height="32" rx="10" fill="${color}" />\n  <g transform="translate(6 6)" stroke="#ffffff" stroke-width="${Math.max(1.75, strokeWidth)}" stroke-linecap="round" stroke-linejoin="round">\n${inner.split("\n").map((l) => `  ${l}`).join("\n")}\n  </g>\n</svg>`;
  }

  if (level === "squircle") {
    const gid = `vi_${icon.slug.replace(/[^a-z0-9]/g, "_")}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none">\n  <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>\n  <rect x="2" y="2" width="32" height="32" rx="10" fill="url(#${gid})" />\n  <g transform="translate(6 6)" stroke="#ffffff" stroke-width="${Math.max(1.75, strokeWidth)}" stroke-linecap="round" stroke-linejoin="round">\n${inner.split("\n").map((l) => `  ${l}`).join("\n")}\n  </g>\n</svg>`;
  }

  if (level === "brutal") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 38 38" fill="none">\n  <rect x="5" y="5" width="31" height="31" rx="7" fill="${color}" />\n  <rect x="2" y="2" width="31" height="31" rx="7" fill="#ffffff" stroke="${color}" stroke-width="2" />\n  <g transform="translate(5.5 5.5)" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner.split("\n").map((l) => `  ${l}`).join("\n")}\n  </g>\n</svg>`;
  }

  // terminal neon dark
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none">\n  <rect x="2" y="2" width="32" height="32" rx="8" fill="#09090b" stroke="${color}" stroke-width="1.5" />\n  <g transform="translate(6 6)" stroke="#38bdf8" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${inner.split("\n").map((l) => `  ${l}`).join("\n")}\n  </g>\n</svg>`;
}

export function buildIconReactJsx(
  icon: IconAsset,
  opts?: { size?: number; strokeWidth?: number; color?: string; styleLevel?: DesignStyleLevel }
): string {
  const compName = icon.name.replace(/[^a-zA-Z0-9]+/g, "") + "Icon";
  const svg = buildSvgMarkup(icon, opts)
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/fill-opacity=/g, "fillOpacity=")
    .replace(/stop-color=/g, "stopColor=");
  return `export function ${compName}() {\n  return (\n    ${svg.replace(/\n/g, "\n    ")}\n  );\n}`;
}

export function buildPackReactJsx(item: CustomPackIconAsset): string {
  const compName = item.name.replace(/[^a-zA-Z0-9]+/g, "") + "Icon";
  const svg = buildPackIconSvg(item, 32)
    .replace(/fill-opacity=/g, "fillOpacity=")
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/stop-color=/g, "stopColor=");
  return `export function ${compName}() {\n  return (\n    ${svg.replace(/\n/g, "\n    ")}\n  );\n}`;
}

export function buildSvgDataUri(svg: string): string {
  const encoded = encodeURIComponent(svg.replace(/\s+/g, " ").trim());
  return `url("data:image/svg+xml,${encoded}")`;
}
