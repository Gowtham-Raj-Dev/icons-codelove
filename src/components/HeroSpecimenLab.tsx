"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Download, Sparkles } from "lucide-react";
import {
  ALL_ASSETS,
  buildIconReactJsx,
  buildSvgMarkup,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  ICON_ASSETS,
  LOADER_ASSETS,
} from "@/lib/catalog";
import type { DesignStyleLevel } from "@/lib/catalog/types";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

const LEVELS: { id: DesignStyleLevel; label: string; tag: string }[] = [
  { id: "outline", label: "Outline Stroke", tag: "2px Crisp" },
  { id: "duotone", label: "Duotone Layer", tag: "Soft Fill" },
  { id: "solid", label: "Solid Block", tag: "Filled" },
  { id: "squircle", label: "Gradient App", tag: "Squircle" },
  { id: "brutal", label: "Neobrutal", tag: "Hard Offset" },
  { id: "terminal", label: "Terminal Neon", tag: "Dark Glow" },
];

const FEATURED_ICONS = ["sparkles", "rocket", "shield-check", "layers", "cpu", "zap"];
const SWATCHES = ["#0f172a", "#2563eb", "#059669", "#7c3aed", "#d97706", "#e11d48"];

function exportPng(svgText: string, filename: string, px: number) {
  const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(img, 0, 0, px, px);
      const a = document.createElement("a");
      a.download = filename;
      a.href = canvas.toDataURL("image/png");
      a.click();
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export function HeroSpecimenLab({ totalCount }: { totalCount: number }) {
  const icons = useMemo(
    () =>
      (FEATURED_ICONS.map((s) => ICON_ASSETS.find((i) => i.slug === s)).filter(Boolean) as typeof ICON_ASSETS) ||
      ICON_ASSETS.slice(0, 6),
    []
  );

  const packSamples = useMemo(
    () =>
      [
        CUSTOM_PACK_ICONS.find((p) => p.category === "isometric"),
        CUSTOM_PACK_ICONS.find((p) => p.category === "gradient"),
        CUSTOM_PACK_ICONS.find((p) => p.category === "duotone"),
        CUSTOM_PACK_ICONS.find((p) => p.category === "pixel"),
      ].filter(Boolean) as typeof CUSTOM_PACK_ICONS,
    []
  );

  const [level, setLevel] = useState<DesignStyleLevel>("squircle");
  const [color, setColor] = useState("#2563eb");
  const [iconIdx, setIconIdx] = useState(0);
  const [copied, setCopied] = useState<"svg" | "jsx" | null>(null);

  const activeIcon = icons[iconIdx] ?? icons[0];

  const handleCopy = async (kind: "svg" | "jsx") => {
    if (!activeIcon) return;
    const txt =
      kind === "jsx"
        ? buildIconReactJsx(activeIcon, { size: 36, strokeWidth: 2, color, styleLevel: level })
        : buildSvgMarkup(activeIcon, { size: 36, strokeWidth: 2, color, styleLevel: level });
    try {
      await navigator.clipboard.writeText(txt);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <section className="blueprint-dots border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-16">
        {/* Top Centered Editorial Command Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-blue-700 shadow-xs sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span>{totalCount.toLocaleString("en-US")}+ free assets · MIT &amp; CC0</span>
          </div>

          <h1 className="mt-5 text-[2.1rem] font-bold text-slate-950 sm:text-5xl lg:text-[3.6rem]">
            Every icon style &amp; UI pattern in{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">one workbench</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {ICON_ASSETS.length.toLocaleString("en-US")} vector icons in 6 live styles, {CUSTOM_PACK_ICONS.length} isometric &amp; pixel pack icons, {LOADER_ASSETS.length} CSS loaders and {COMPONENT_ASSETS.length} Tailwind blocks. Copy as SVG, JSX or PNG in one click.
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
            <a
              href="#explorer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-blue-600"
            >
              Browse {ALL_ASSETS.length.toLocaleString("en-US")}+ assets
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/studio/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              SVG Optimizer
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
            <Link href="/category/isometric/" className="hover:text-blue-700">Isometric 3D</Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <Link href="/loaders/" className="hover:text-blue-700">CSS loaders</Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <Link href="/components/" className="hover:text-blue-700">UI blocks</Link>
          </div>
        </div>

        {/* 6-Level Live Design Style Switcher Strip */}
        <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-900/[0.04] sm:p-5">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-3.5 md:flex-row md:items-center md:justify-between">
            <div className="scroll-thin -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {icons.map((ic, idx) => (
                <button
                  key={ic.slug}
                  type="button"
                  onClick={() => setIconIdx(idx)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    idx === iconIdx
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <IconGlyph nodes={ic.nodes} size={14} color={idx === iconIdx ? "#ffffff" : "#475569"} />
                  <span>{ic.name}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Color ${hex}`}
                  onClick={() => setColor(hex)}
                  className={`h-6 w-6 rounded-full border-2 transition ${
                    color === hex ? "scale-110 border-slate-950 ring-2 ring-blue-500/30" : "border-white shadow-xs"
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          {/* 6 Style Level Cards Side-by-Side */}
          {activeIcon && (
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {LEVELS.map((lv) => {
                const selected = lv.id === level;
                return (
                  <button
                    key={lv.id}
                    type="button"
                    onClick={() => setLevel(lv.id)}
                    className={`group flex flex-col items-center justify-between rounded-2xl border p-3 text-center transition ${
                      selected
                        ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20"
                        : "border-slate-200 bg-slate-50/60 hover:border-blue-300 hover:bg-white"
                    }`}
                  >
                    <div className="grid h-14 w-full place-items-center">
                      <IconGlyph nodes={activeIcon.nodes} size={42} color={color} styleLevel={lv.id} />
                    </div>
                    <span className="mt-2 text-xs font-semibold text-slate-900">{lv.label}</span>
                    <span className="mt-0.5 text-[11px] text-slate-400">{lv.tag}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Action Bar + Multi-Style Original Preview Pills */}
          {activeIcon && (
            <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  Packs
                </span>
                {packSamples.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/asset/${p.slug}/`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-400"
                  >
                    <PackIconGlyph item={p} size={18} />
                    <span>{p.styleLabel}</span>
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy("svg")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  {copied === "svg" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === "svg" ? "Copied SVG" : "Copy SVG"}
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy("jsx")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-400"
                >
                  {copied === "jsx" ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === "jsx" ? "Copied JSX" : "React JSX"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportPng(
                      buildSvgMarkup(activeIcon, { size: 512, strokeWidth: 2, color, styleLevel: level }),
                      `${activeIcon.slug}-${level}.png`,
                      512
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  512px PNG
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
