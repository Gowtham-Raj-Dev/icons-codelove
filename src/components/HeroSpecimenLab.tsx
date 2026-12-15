"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Download, LayoutGrid } from "lucide-react";
import {
  ALL_ASSETS,
  buildIconReactJsx,
  buildSvgMarkup,
  CATEGORIES,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  ICON_ASSETS,
  LOADER_ASSETS,
} from "@/lib/catalog";
import type { DesignStyleLevel } from "@/lib/catalog/types";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

const LEVELS: { id: DesignStyleLevel; label: string; tag: string }[] = [
  { id: "outline", label: "Outline", tag: "2px Crisp" },
  { id: "duotone", label: "Duotone", tag: "Soft Fill" },
  { id: "solid", label: "Solid Block", tag: "Filled" },
  { id: "squircle", label: "Gradient App", tag: "Squircle" },
  { id: "brutal", label: "Neobrutal", tag: "Hard Offset" },
  { id: "terminal", label: "Terminal Neon", tag: "Dark Glow" },
];

const FEATURED_ICONS = ["sparkles", "rocket", "heart", "shield-check", "camera", "layers", "cpu", "zap"];
const SWATCHES = [
  { hex: "#4f8cff", name: "Electric blue" },
  { hex: "#8b5cf6", name: "Violet" },
  { hex: "#10b981", name: "Emerald" },
  { hex: "#f59e0b", name: "Amber" },
  { hex: "#f43f5e", name: "Crimson" },
  { hex: "#ededf3", name: "Snow" },
];

const fmt = (n: number) => n.toLocaleString("en-US");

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

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5">
      <Check className="h-3.5 w-3.5 text-accent" />
      {children}
    </li>
  );
}

export function HeroSpecimenLab({ totalCount }: { totalCount: number }) {
  const icons = useMemo(
    () => FEATURED_ICONS.map((s) => ICON_ASSETS.find((i) => i.slug === s)).filter(Boolean) as typeof ICON_ASSETS,
    []
  );

  const packSamples = useMemo(
    () =>
      [
        CUSTOM_PACK_ICONS.find((p) => p.slug === "isometric-layers-stack-violet"),
        CUSTOM_PACK_ICONS.find((p) => p.slug === "gradient-spark-bolt-cobalt"),
        CUSTOM_PACK_ICONS.find((p) => p.slug === "duotone-vault-emerald"),
        CUSTOM_PACK_ICONS.find((p) => p.slug === "pixel-prism-gem-rose"),
      ].filter(Boolean) as typeof CUSTOM_PACK_ICONS,
    []
  );

  const [level, setLevel] = useState<DesignStyleLevel>("squircle");
  const [color, setColor] = useState("#4f8cff");
  const [iconIdx, setIconIdx] = useState(0);
  const [copied, setCopied] = useState<"svg" | "jsx" | null>(null);

  const activeIcon = icons[iconIdx] ?? icons[0];
  const activeLevel = LEVELS.find((l) => l.id === level) ?? LEVELS[0];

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

  const btn =
    "inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-semibold text-fg transition hover:border-accent hover:bg-white/5";

  return (
    <section className="relative">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-12 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-16">
        {/* Left: pitch */}
        <div className="min-w-0">
          <a
            href="#explorer"
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1 pl-1 pr-3 text-xs text-muted transition hover:border-line-strong hover:text-fg"
          >
            <span className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 font-semibold text-accent">100% free</span>
            <span className="truncate">
              {fmt(totalCount)} assets · {CATEGORIES.length} collections · MIT &amp; CC0
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </a>

          <h1 className="mt-6 text-[2.6rem] font-extrabold text-fg sm:text-6xl lg:text-[4.1rem]">
            Every icon style
            <br />
            &amp; UI pattern in
            <br />
            <span className="text-gradient">one workbench.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            {fmt(ICON_ASSETS.length)} vector icons in 6 live styles, {CUSTOM_PACK_ICONS.length} isometric &amp; pixel pack icons,{" "}
            {LOADER_ASSETS.length} CSS loaders and {COMPONENT_ASSETS.length} Tailwind blocks. Copy as SVG, JSX or PNG in one click.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#explorer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-bg transition hover:bg-white/90"
            >
              <LayoutGrid className="h-4 w-4" />
              Browse {fmt(ALL_ASSETS.length)}+ assets
            </a>
            <Link
              href="/studio/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-sm font-semibold text-fg transition hover:bg-white/5"
            >
              SVG Optimizer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted">
            <CheckItem>SVG · React JSX · PNG</CheckItem>
            <CheckItem>MIT &amp; CC0 licence</CheckItem>
            <CheckItem>No sign-up</CheckItem>
          </ul>
        </div>

        {/* Right: live style lab */}
        <div className="min-w-0 rounded-2xl border border-line bg-surface/90 p-3 sm:p-4">
          <div className="scroll-thin -mx-3 flex items-center gap-1.5 overflow-x-auto px-3 pb-1 sm:-mx-4 sm:px-4">
            {icons.map((ic, idx) => (
              <button
                key={ic.slug}
                type="button"
                onClick={() => setIconIdx(idx)}
                aria-pressed={idx === iconIdx}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                  idx === iconIdx ? "bg-white text-bg" : "bg-white/[0.05] text-muted hover:bg-white/10 hover:text-fg"
                }`}
              >
                <IconGlyph nodes={ic.nodes} size={14} color="currentColor" />
                <span>{ic.name}</span>
              </button>
            ))}
          </div>

          {activeIcon && (
            <>
              <div className="grid-fade relative mt-3 grid h-48 place-items-center overflow-hidden rounded-xl border border-line bg-bg sm:h-56">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(14rem 10rem at 50% 50%, ${color}26, transparent 70%)` }}
                />
                <IconGlyph nodes={activeIcon.nodes} size={112} color={color} styleLevel={level} className="relative" />
                <span className="absolute bottom-3 left-3 font-mono text-[11px] text-subtle">
                  {activeIcon.slug} · {activeLevel.label}
                </span>
                <div className="absolute right-3 top-3 flex items-center gap-1.5">
                  {SWATCHES.map((s) => (
                    <button
                      key={s.hex}
                      type="button"
                      aria-label={`Colour ${s.name}`}
                      aria-pressed={color === s.hex}
                      onClick={() => setColor(s.hex)}
                      className={`h-6 w-6 rounded-full border-2 transition ${
                        color === s.hex ? "scale-110 border-white" : "border-transparent hover:scale-105"
                      }`}
                      style={{ backgroundColor: s.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {LEVELS.map((lv) => {
                  const selected = lv.id === level;
                  return (
                    <button
                      key={lv.id}
                      type="button"
                      onClick={() => setLevel(lv.id)}
                      aria-pressed={selected}
                      className={`flex flex-col items-center rounded-xl border px-1 py-2.5 text-center transition ${
                        selected ? "border-accent/70 bg-accent/10" : "border-line bg-white/[0.02] hover:border-line-strong"
                      }`}
                    >
                      <span className="grid h-9 place-items-center">
                        <IconGlyph nodes={activeIcon.nodes} size={30} color={color} styleLevel={lv.id} />
                      </span>
                      <span className="mt-1.5 text-[11px] font-semibold text-fg">{lv.label}</span>
                      <span className="text-[10px] text-subtle">{lv.tag}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-3 border-t border-line pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopy("svg")}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-semibold text-white transition hover:bg-accent/90"
                  >
                    {copied === "svg" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied === "svg" ? "Copied SVG" : "Copy SVG"}
                  </button>
                  <button type="button" onClick={() => void handleCopy("jsx")} className={btn}>
                    {copied === "jsx" ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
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
                    className={btn}
                  >
                    <Download className="h-3.5 w-3.5" />
                    512px PNG
                  </button>
                </div>

                <div className="ml-auto flex items-center gap-1.5">
                  <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-subtle xl:hidden">Packs</span>
                  {packSamples.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/asset/${p.slug}/`}
                      title={`${p.styleLabel} pack`}
                      aria-label={`${p.styleLabel} pack icon`}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.03] transition hover:border-accent/60"
                    >
                      <PackIconGlyph item={p} size={22} />
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
