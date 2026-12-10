"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  ALL_ASSETS,
  CATEGORIES,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  ICON_ASSETS,
  LOADER_ASSETS,
} from "@/lib/catalog";
import type { AssetKind, DesignStyleLevel } from "@/lib/catalog/types";
import { AssetCard } from "./AssetCard";
import { CustomSelect } from "./CustomSelect";

const PAGE_SIZE = 72;
const COLOR_OPTIONS = [
  { value: "#0f172a", label: "Slate Ink (#0F172A)" },
  { value: "#2563eb", label: "Blueprint Blue (#2563EB)" },
  { value: "#059669", label: "Emerald (#059669)" },
  { value: "#7c3aed", label: "Violet (#7C3AED)" },
  { value: "#d97706", label: "Amber (#D97706)" },
  { value: "#e11d48", label: "Crimson (#E11D48)" },
];

export function AssetExplorer({
  initialKind = "all",
  initialCategory = "all",
  title = `Explore ${ALL_ASSETS.length.toLocaleString("en-US")}+ Free Icons, Multi-Style Packs & UI Blocks`,
}: {
  initialKind?: AssetKind | "all";
  initialCategory?: string;
  title?: string;
}) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<AssetKind | "all">(initialKind);
  const [category, setCategory] = useState(initialCategory);
  const [stroke, setStroke] = useState(2);
  const [color, setColor] = useState("#0f172a");
  const [styleLevel, setStyleLevel] = useState<DesignStyleLevel>("outline");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ASSETS.filter((item) => {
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

  const visible = filtered.slice(0, limit);

  const handleKindChange = (next: AssetKind | "all") => {
    setKind(next);
    setCategory("all");
    setLimit(PAGE_SIZE);
  };

  return (
    <section id="explorer" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="min-w-0">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-blue-600">
            Asset library
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-[2rem]">
            {title}
          </h2>
        </div>
        <p className="shrink-0 font-mono text-xs text-slate-500">
          <span className="text-slate-900">{visible.length.toLocaleString("en-US")}</span> of {filtered.length.toLocaleString("en-US")} assets
        </p>
      </div>

      {/* Sticky Full-Width Command Dock */}
      <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm shadow-slate-900/[0.03] backdrop-blur sm:p-4 lg:sticky lg:top-[4.5rem] lg:z-30">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="Search icons, loaders, buttons..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-7">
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
                { value: "outline", label: "Level: Outline" },
                { value: "duotone", label: "Level: Duotone" },
                { value: "solid", label: "Level: Solid Block" },
                { value: "squircle", label: "Level: Gradient App" },
                { value: "brutal", label: "Level: Neobrutal" },
                { value: "terminal", label: "Level: Terminal Neon" },
              ]}
            />
            <CustomSelect
              value={color}
              onChange={setColor}
              options={COLOR_OPTIONS}
            />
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

        {/* Horizontal scrollable Kind + Style Pack Pills */}
        <div className="scroll-thin -mx-3.5 mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-3.5 pb-1 pt-3 sm:-mx-4 sm:px-4">
          <span className="inline-flex shrink-0 items-center gap-1 pr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <SlidersHorizontal className="h-3 w-3" />
            Type
          </span>
          {(
            [
              ["all", `All (${ALL_ASSETS.length.toLocaleString("en-US")})`],
              ["pack-icon", `Multi-Style Packs (${CUSTOM_PACK_ICONS.length})`],
              ["icon", `Vector Icons (${ICON_ASSETS.length.toLocaleString("en-US")})`],
              ["loader", `CSS Loaders (${LOADER_ASSETS.length})`],
              ["component", `UI Blocks (${COMPONENT_ASSETS.length})`],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleKindChange(val)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                kind === val
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {label}
            </button>
          ))}

          {CATEGORIES.filter((c) => kind === "all" || c.kind === kind)
            .slice(0, 12)
            .map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.slug);
                  setLimit(PAGE_SIZE);
                }}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  category === cat.slug
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
        </div>
      </div>

      {/* Cards Bento Matrix */}
      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-bold text-slate-900">No assets matched &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setKind("all");
              setCategory("all");
            }}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={`mt-6 grid gap-2.5 sm:gap-3.5 ${
            kind === "component"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6"
          }`}
        >
          {visible.map((item) => (
            <AssetCard
              key={item.slug}
              item={item}
              strokeWidth={stroke}
              color={color}
              styleLevel={styleLevel}
            />
          ))}
        </div>
      )}

      {visible.length < filtered.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-xs transition hover:border-blue-500 hover:text-blue-700"
          >
            Load more <span className="ml-1 font-mono text-xs text-slate-400">+{(filtered.length - visible.length).toLocaleString("en-US")}</span>
          </button>
        </div>
      )}
    </section>
  );
}
