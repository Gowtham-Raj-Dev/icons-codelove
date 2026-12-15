"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { buildIconReactJsx, buildSvgMarkup, CUSTOM_PACK_ICONS, ICON_ASSETS } from "@/lib/catalog";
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

const FEATURED_ICONS = ["sparkles", "rocket", "heart", "shield-check", "camera", "layers", "cpu", "zap", "globe", "bell"];
const SWATCHES = [
  { hex: "#4f8cff", name: "Electric blue" },
  { hex: "#8b5cf6", name: "Violet" },
  { hex: "#10b981", name: "Emerald" },
  { hex: "#f59e0b", name: "Amber" },
  { hex: "#f43f5e", name: "Crimson" },
  { hex: "#ededf3", name: "Snow" },
];
const PACK_SLUGS = [
  "isometric-layers-stack-violet",
  "gradient-spark-bolt-cobalt",
  "duotone-vault-emerald",
  "pixel-prism-gem-rose",
  "solid-compass-pin-amber",
  "geometric-orbital-atom-cyan",
];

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

/** "One icon, six styles": the live style lab (was in the hero). */
export function StyleLab() {
  const icons = useMemo(
    () => FEATURED_ICONS.map((s) => ICON_ASSETS.find((i) => i.slug === s)).filter(Boolean) as typeof ICON_ASSETS,
    []
  );
  const packSamples = useMemo(
    () => PACK_SLUGS.map((s) => CUSTOM_PACK_ICONS.find((p) => p.slug === s)).filter(Boolean) as typeof CUSTOM_PACK_ICONS,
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
    "inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-xs font-semibold text-fg transition hover:border-accent hover:bg-white/5";

  if (!activeIcon) return null;

  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Style lab</span>
        <h2 className="mt-3 text-[1.75rem] font-bold leading-tight text-fg sm:text-4xl">One icon, six styles.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Pick an icon and a colour and every style updates live. Copy the SVG or a React component, or save a 512px PNG.
        </p>
      </div>

      <div className="mt-10 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
        {/* Stage */}
        <div className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-3 sm:p-4">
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

          <div className="grid-fade relative mt-3 grid min-h-72 flex-1 place-items-center overflow-hidden rounded-xl border border-line bg-bg sm:min-h-[23rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: `radial-gradient(18rem 13rem at 50% 50%, ${color}2e, transparent 70%)` }}
            />
            <IconGlyph nodes={activeIcon.nodes} size={168} color={color} styleLevel={level} className="relative h-36 w-36 sm:h-[168px] sm:w-[168px]" />
            <span className="absolute bottom-3 left-4 font-mono text-[11px] text-subtle">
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
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    color === s.hex ? "scale-110 border-white" : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy("svg")}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white transition hover:bg-accent/90"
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
            <Link href={`/asset/${activeIcon.slug}/`} className="ml-auto text-xs font-medium text-muted transition hover:text-fg">
              Open in editor →
            </Link>
          </div>
        </div>

        {/* Styles + packs */}
        <div className="flex min-w-0 flex-col gap-3">
          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {LEVELS.map((lv) => {
              const selected = lv.id === level;
              return (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => setLevel(lv.id)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center justify-center rounded-2xl border px-2 py-5 text-center transition ${
                    selected ? "border-accent/70 bg-accent/10" : "border-line bg-surface hover:border-line-strong"
                  }`}
                >
                  <span className="grid h-14 place-items-center">
                    <IconGlyph nodes={activeIcon.nodes} size={50} color={color} styleLevel={lv.id} />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-fg">{lv.label}</span>
                  <span className="text-[11px] text-subtle">{lv.tag}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-3">
            <span className="mr-1 hidden text-[11px] font-semibold uppercase tracking-wider text-subtle sm:inline">Plus 6 packs</span>
            {packSamples.map((p) => (
              <Link
                key={p.slug}
                href={`/asset/${p.slug}/`}
                title={`${p.styleLabel} pack`}
                aria-label={`${p.styleLabel} pack icon`}
                className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white/[0.03] transition hover:border-accent/60"
              >
                <PackIconGlyph item={p} size={24} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
