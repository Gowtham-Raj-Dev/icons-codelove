"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_ASSETS,
  BROWSE_ASSETS,
  CATEGORIES,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  ICON_ASSETS,
  LOADER_ASSETS,
} from "@/lib/catalog";
import type { AssetKind, DesignStyleLevel } from "@/lib/catalog/types";
import { AssetCard } from "./AssetCard";
import { CustomSelect } from "./CustomSelect";
import { SEARCH_EVENT } from "./HeroSearchBox";

const PAGE_SIZE = 240;
const BLOCK_PAGE_SIZE = 48;
const COLOR_OPTIONS = [
  { value: "currentColor", label: "Color: currentColor" },
  { value: "#4f8cff", label: "Electric Blue (#4F8CFF)" },
  { value: "#8b5cf6", label: "Violet (#8B5CF6)" },
  { value: "#10b981", label: "Emerald (#10B981)" },
  { value: "#f59e0b", label: "Amber (#F59E0B)" },
  { value: "#f43f5e", label: "Crimson (#F43F5E)" },
];

const fmt = (n: number) => n.toLocaleString("en-US");

export function AssetExplorer({
  initialKind = "all",
  initialCategory = "all",
  eyebrow = "Asset library",
  title = `Explore ${fmt(ALL_ASSETS.length)}+ Free Icons, Multi-Style Packs & UI Blocks`,
  intro = "Pick a style, colour and stroke once and the whole grid follows. Click any icon to open it, or hover to copy.",
}: {
  initialKind?: AssetKind | "all";
  initialCategory?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<AssetKind | "all">(initialKind);
  const [category, setCategory] = useState(initialCategory);
  const [stroke, setStroke] = useState(2);
  const [color, setColor] = useState("currentColor");
  const [styleLevel, setStyleLevel] = useState<DesignStyleLevel>("outline");
  const [limit, setLimit] = useState(PAGE_SIZE);

  // ?q= in the URL (shareable searches) and the home hero search box both feed the library query.
  useEffect(() => {
    const apply = (q: string) => {
      setQuery(q);
      setKind(initialKind);
      setCategory(initialCategory);
      setLimit(PAGE_SIZE);
    };
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) {
      apply(fromUrl);
      requestAnimationFrame(() => document.getElementById("explorer")?.scrollIntoView({ block: "start" }));
    }
    const onSearch = (e: Event) => apply(String((e as CustomEvent<string>).detail ?? ""));
    window.addEventListener(SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(SEARCH_EVENT, onSearch);
  }, [initialKind, initialCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BROWSE_ASSETS.filter((item) => {
      if (kind !== "all" && item.kind !== kind) return false;
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.slug.includes(q) ||
        item.category.includes(q) ||
        item.tags.some((t) => t.includes(q))
      );
    });
  }, [query, kind, category]);

  const blocksOnly = kind === "component" || category === "components";
  const pageSize = blocksOnly ? BLOCK_PAGE_SIZE : PAGE_SIZE;
  const visible = filtered.slice(0, blocksOnly ? Math.min(limit, Math.ceil(limit / PAGE_SIZE) * BLOCK_PAGE_SIZE) : limit);

  const handleKindChange = (next: AssetKind | "all") => {
    setKind(next);
    setCategory("all");
    setLimit(PAGE_SIZE);
  };

  const reset = () => {
    setQuery("");
    setKind("all");
    setCategory("all");
    setLimit(PAGE_SIZE);
  };

  return (
    <section id="explorer" className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="min-w-0 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</span>
          <h2 className="mt-3 text-[1.75rem] font-bold leading-tight text-fg sm:text-4xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{intro}</p>
        </div>
        <p className="shrink-0 font-mono text-xs text-subtle">
          <span className="text-fg">{fmt(visible.length)}</span> of {fmt(filtered.length)} assets
        </p>
      </div>

      {/* Filter bar */}
      <div className="mt-8 rounded-2xl border border-line bg-surface/90 p-3 backdrop-blur-md sm:p-3.5 lg:sticky lg:top-[4.75rem] lg:z-30">
        <div className="grid gap-2.5 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder={`Search ${fmt(ALL_ASSETS.length)} icons, loaders, buttons…`}
              aria-label="Search assets"
              className="h-10 w-full rounded-xl border border-line bg-bg/60 pl-10 pr-4 text-sm text-fg placeholder:text-subtle focus:border-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-8">
            <CustomSelect
              value={category}
              onChange={(v) => {
                setCategory(v);
                setLimit(PAGE_SIZE);
              }}
              options={[
                { value: "all", label: "All Collections", meta: `${ALL_ASSETS.length}` },
                ...CATEGORIES.map((c) => ({ value: c.slug, label: c.label })),
              ]}
            />
            <CustomSelect
              value={styleLevel}
              onChange={(v) => setStyleLevel(v as DesignStyleLevel)}
              options={[
                { value: "outline", label: "Style: Outline" },
                { value: "duotone", label: "Style: Duotone" },
                { value: "solid", label: "Style: Solid Block" },
                { value: "squircle", label: "Style: Gradient App" },
                { value: "brutal", label: "Style: Neobrutal" },
                { value: "terminal", label: "Style: Terminal Neon" },
              ]}
            />
            <CustomSelect value={color} onChange={setColor} options={COLOR_OPTIONS} />
            <CustomSelect
              value={String(stroke)}
              onChange={(v) => setStroke(Number(v))}
              options={[
                { value: "1.25", label: "Stroke: 1.25px" },
                { value: "1.5", label: "Stroke: 1.5px" },
                { value: "2", label: "Stroke: 2.0px" },
                { value: "2.5", label: "Stroke: 2.5px" },
              ]}
            />
          </div>
        </div>

        {/* Type + collection chips */}
        <div className="scroll-thin -mx-3 mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-line px-3 pb-1 pt-3 sm:-mx-3.5 sm:px-3.5">
          <span className="inline-flex shrink-0 items-center gap-1 pr-1 text-[11px] font-semibold uppercase tracking-wider text-subtle">
            <SlidersHorizontal className="h-3 w-3" />
            Type
          </span>
          {(
            [
              ["all", `All (${fmt(ALL_ASSETS.length)})`],
              ["icon", `Vector Icons (${fmt(ICON_ASSETS.length)})`],
              ["pack-icon", `Multi-Style Packs (${CUSTOM_PACK_ICONS.length})`],
              ["loader", `CSS Loaders (${LOADER_ASSETS.length})`],
              ["component", `UI Blocks (${COMPONENT_ASSETS.length})`],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleKindChange(val)}
              className={`h-8 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
                kind === val ? "bg-white text-bg" : "bg-white/[0.05] text-muted hover:bg-white/10 hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}

          <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-line-strong" />

          {CATEGORIES.filter((c) => kind === "all" || c.kind === kind)
            .slice(0, 16)
            .map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(category === cat.slug ? "all" : cat.slug);
                  setLimit(PAGE_SIZE);
                }}
                className={`h-8 shrink-0 rounded-full border px-3 text-xs font-medium transition ${
                  category === cat.slug
                    ? "border-accent/70 bg-accent/15 text-fg"
                    : "border-line bg-transparent text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {cat.label}
              </button>
            ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line-strong bg-surface/60 p-12 text-center">
          <p className="text-sm font-semibold text-fg">No assets matched &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-bg hover:bg-white/90"
          >
            <X className="h-3.5 w-3.5" />
            Reset filters
          </button>
        </div>
      ) : (
        <div
          className={`mt-5 grid ${
            blocksOnly
              ? "grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-flow-row-dense grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10"
          }`}
        >
          {visible.map((item) => (
            <AssetCard
              key={item.slug}
              item={item}
              strokeWidth={stroke}
              color={color}
              styleLevel={styleLevel}
              large={blocksOnly}
            />
          ))}
        </div>
      )}

      {visible.length < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-7 text-sm font-semibold text-fg transition hover:border-accent hover:bg-elevated"
          >
            Load {fmt(Math.min(pageSize, filtered.length - visible.length))} more
            <span className="font-mono text-xs text-subtle">{fmt(filtered.length - visible.length)} left</span>
          </button>
        </div>
      )}
    </section>
  );
}
