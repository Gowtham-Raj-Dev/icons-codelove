import type { AssetKind } from "./catalog/types";

export interface LandingSpec {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  badge: string;
  kindFilter: AssetKind | "all";
  categoryFilter?: string;
  keywords: string[];
  faq: { q: string; a: string }[];
}

export const LANDINGS: LandingSpec[] = [
  {
    slug: "free-svg-icons-download",
    title: "Free SVG Icons Download for React, Tailwind & Web",
    metaTitle: "2,500+ Free SVG Icons Download (MIT / CC0)",
    description: "Download crisp minimalist SVG vector icons or copy clean React JSX, Vue SFC, and CSS Data URI code with live stroke weight & color customization.",
    badge: "SVG Icon Pack · 1,890+ Icons",
    kindFilter: "icon",
    keywords: ["free svg icons", "react svg icons", "tailwind icons", "svg copy paste"],
    faq: [
      { q: "Are these SVG icons free for commercial apps?", a: "Yes. Every icon in VectorIcons is open-source / MIT licensed and ready for personal, SaaS, and client work without attribution." },
      { q: "Can I export icons as transparent PNGs?", a: "Yes. Open any icon page to customize pixel size, stroke width, and color, then download crisp PNGs directly in your browser." },
    ],
  },
  {
    slug: "css-loading-spinners",
    title: "Pure CSS Loading Spinners & Animated Loaders",
    metaTitle: "480+ Pure CSS Loaders & Spinners (Zero JS)",
    description: "Copy lightweight pure CSS @keyframes loading spinners, skeleton pills, equalizer waves, and dual-ring loaders with zero JavaScript dependencies.",
    badge: "Pure CSS · 480 Loaders",
    kindFilter: "loader",
    keywords: ["css loader", "css loading spinner", "html css spinner", "skeleton loader css"],
    faq: [
      { q: "Do these CSS loaders need JavaScript?", a: "No. Every loader is pure HTML + CSS @keyframes using CSS custom properties (--c color, --s size, --d speed)." },
      { q: "Can I change loader speed and color?", a: "Yes. Adjust color swatches and duration sliders on any loader page and copy the updated CSS immediately." },
    ],
  },
  {
    slug: "tailwind-ui-components",
    title: "Copy-Paste Tailwind CSS & React UI Components",
    metaTitle: "840+ Free Tailwind UI Components & React Blocks",
    description: "Browse buttons, KPI cards, status badges, toggles, pricing tiers, alerts, and navigation tabs in clean Tailwind CSS and React JSX.",
    badge: "UI Blocks · 840 Components",
    kindFilter: "component",
    keywords: ["tailwind ui components", "free tailwind blocks", "react ui snippets", "tailwind buttons"],
    faq: [
      { q: "Are React JSX and HTML versions both included?", a: "Yes. Every component card gives you one-click copy for both standard HTML + Tailwind classes and React JSX." },
      { q: "Can I customize colors and radius?", a: "Every pattern includes multiple curated color themes and corner styles (pill, rounded, crisp blueprint, elevated)." },
    ],
  },
  {
    slug: "svg-to-react-jsx-converter",
    title: "Online SVG Optimizer, React JSX & Data URI Converter",
    metaTitle: "Free SVG to React JSX & CSS Data URI Converter",
    description: "Minify raw SVG files, convert attributes to camelCase React JSX, generate CSS background Data URIs, and export crisp PNGs completely client-side.",
    badge: "SVG Converter & Optimizer",
    kindFilter: "icon",
    keywords: ["svg to react jsx", "svg optimizer online", "svg to data uri", "svg to png"],
    faq: [
      { q: "Is my SVG code uploaded to a server?", a: "Never. All SVG minification, JSX transforms, and PNG rasterization run locally in your browser." },
      { q: "What JSX attributes are converted automatically?", a: "Attributes like stroke-width, stroke-linecap, stroke-linejoin, fill-rule, and class are automatically transformed to valid React JSX." },
    ],
  },
];

export const LANDING_MAP = new Map<string, LandingSpec>(LANDINGS.map((l) => [l.slug, l]));
