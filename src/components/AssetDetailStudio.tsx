"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, ChevronRight, Copy, Download } from "lucide-react";
import {
  buildIconReactJsx,
  buildPackIconSvg,
  buildPackReactJsx,
  buildSvgDataUri,
  buildSvgMarkup,
  CATEGORY_MAP,
} from "@/lib/catalog";
import type { DesignStyleLevel, StudioAsset } from "@/lib/catalog/types";
import { isInk } from "@/lib/display";
import { AssetCard } from "./AssetCard";
import { CustomSelect } from "./CustomSelect";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

const INK = "#0f172a";
const SWATCHES = ["#0f172a", "#2563eb", "#059669", "#7c3aed", "#d97706", "#e11d48", "#4f8cff", "#8b5cf6"];

function downloadText(text: string, filename: string, mime: string) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadPng(svgText: string, filename: string, px: number) {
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

const label = "text-[11px] font-semibold uppercase tracking-wider text-subtle";
const ghostBtn =
  "inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-xs font-semibold text-fg transition hover:border-accent hover:bg-white/5";

export function AssetDetailStudio({
  assetItem,
  related,
  variants = [],
}: {
  assetItem: StudioAsset;
  related: StudioAsset[];
  variants?: StudioAsset[];
}) {
  const [surface, setSurface] = useState<"grid" | "light" | "dark">("grid");
  const [color, setColor] = useState(
    assetItem.kind === "loader"
      ? assetItem.defaultColor
      : assetItem.kind === "component" || assetItem.kind === "pack-icon"
        ? assetItem.accent
        : INK
  );
  const [stroke, setStroke] = useState(2);
  const [size, setSize] = useState(48);
  const [styleLevel, setStyleLevel] = useState<DesignStyleLevel>("outline");
  const [speed, setSpeed] = useState(assetItem.kind === "loader" ? assetItem.defaultSpeed : 1);
  const [tab, setTab] = useState<"primary" | "secondary" | "tertiary">("primary");
  const [copied, setCopied] = useState(false);

  // Dark ink stays dark in the code, but is shown light on the dark stages.
  const onDark = surface !== "light";
  const shownColor = onDark && color === INK ? "#ededf3" : color;
  const category = CATEGORY_MAP.get(assetItem.category);

  const codeSnippets = useMemo(() => {
    if (assetItem.kind === "icon") {
      const svg = buildSvgMarkup(assetItem, { size, strokeWidth: stroke, color, styleLevel });
      return {
        labels: ["SVG", "React JSX", "CSS Data URI"] as const,
        code:
          tab === "primary"
            ? svg
            : tab === "secondary"
              ? buildIconReactJsx(assetItem, { size, strokeWidth: stroke, color, styleLevel })
              : `background-image: ${buildSvgDataUri(svg)};`,
      };
    }
    if (assetItem.kind === "pack-icon") {
      const svg = buildPackIconSvg(assetItem, size);
      return {
        labels: ["SVG", "React JSX", "CSS Data URI"] as const,
        code:
          tab === "primary"
            ? svg
            : tab === "secondary"
              ? buildPackReactJsx(assetItem)
              : `background-image: ${buildSvgDataUri(svg)};`,
      };
    }
    if (assetItem.kind === "loader") {
      const customCss = `${assetItem.cssTemplate}\n/* Overrides */\n.vi-custom { --c: ${color}; --s: ${size}px; --d: ${speed}s; }`;
      return {
        labels: ["CSS Keyframes", "HTML + Style", "React JSX"] as const,
        code:
          tab === "primary"
            ? customCss
            : tab === "secondary"
              ? `<div class="vi-custom">\n  ${assetItem.html}\n</div>\n<style>\n${customCss}\n</style>`
              : `export function Loader() {\n  return (\n    <div style={{ "--c": "${color}", "--s": "${size}px", "--d": "${speed}s" } as React.CSSProperties}>\n      ${assetItem.html.replace(/class="/g, 'className="')}\n    </div>\n  );\n}`,
      };
    }
    return {
      labels: ["Tailwind HTML", "React JSX", "Inline Preview HTML"] as const,
      code:
        tab === "primary"
          ? assetItem.tailwindHtml
          : tab === "secondary"
            ? assetItem.reactJsx
            : assetItem.previewHtml,
    };
  }, [assetItem, tab, size, stroke, color, styleLevel, speed]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippets.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const stageClass =
    surface === "light"
      ? "border-line bg-artboard"
      : surface === "dark"
        ? "border-line bg-bg"
        : "grid-fade border-line bg-bg";

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-8 pt-8 sm:px-6 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-subtle">
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5">
          <Link href="/" className="inline-flex items-center gap-1.5 font-medium text-muted transition hover:text-fg">
            <ArrowLeft className="h-3.5 w-3.5" />
            Catalog
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <Link href={`/category/${assetItem.category}/`} className="shrink-0 text-muted transition hover:text-fg">
            {category?.label ?? assetItem.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-mono text-fg">{assetItem.slug}</span>
        </nav>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        {/* Preview + controls */}
        <div className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
            <h1 className="min-w-0 text-2xl font-extrabold text-fg sm:text-[1.75rem]">{assetItem.name}</h1>
            <div className="flex rounded-full border border-line bg-bg/60 p-0.5 text-[11px] font-semibold">
              {(["grid", "light", "dark"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSurface(s)}
                  aria-pressed={surface === s}
                  className={`h-8 rounded-full px-3 capitalize transition ${
                    surface === s ? "bg-white text-bg" : "text-muted hover:text-fg"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className={`grid h-72 place-items-center overflow-hidden rounded-xl border transition sm:h-80 ${stageClass}`}>
            {assetItem.kind === "icon" && (
              <IconGlyph
                nodes={assetItem.nodes}
                size={Math.max(88, Math.min(160, size * 2))}
                strokeWidth={stroke}
                color={shownColor}
                styleLevel={styleLevel}
              />
            )}

            {assetItem.kind === "pack-icon" && (
              <PackIconGlyph item={assetItem} size={136} className={onDark && isInk(assetItem) ? "ink-flip" : ""} />
            )}

            {assetItem.kind === "loader" && (
              <>
                <style dangerouslySetInnerHTML={{ __html: assetItem.cssTemplate }} />
                <div
                  style={
                    {
                      "--c": shownColor,
                      "--s": `${Math.max(28, size)}px`,
                      "--d": `${speed}s`,
                    } as React.CSSProperties
                  }
                  dangerouslySetInnerHTML={{ __html: assetItem.html }}
                />
              </>
            )}

            {assetItem.kind === "component" && (
              <div
                className={`rounded-xl p-6 ${surface === "light" ? "" : "bg-artboard"}`}
                dangerouslySetInnerHTML={{ __html: assetItem.previewHtml }}
              />
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(assetItem.kind === "icon" || assetItem.kind === "loader") && (
              <div className="sm:col-span-3">
                <span className={label}>Color</span>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Color ${hex}`}
                      aria-pressed={color === hex}
                      onClick={() => setColor(hex)}
                      className={`h-8 w-8 rounded-full border-2 transition ${
                        color === hex ? "scale-110 border-white" : "border-line-strong hover:scale-105"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {assetItem.kind === "icon" && (
              <>
                <CustomSelect
                  label="Design Level"
                  value={styleLevel}
                  onChange={(v) => setStyleLevel(v as DesignStyleLevel)}
                  options={[
                    { value: "outline", label: "Outline Stroke" },
                    { value: "duotone", label: "Duotone Layer" },
                    { value: "solid", label: "Solid Block" },
                    { value: "squircle", label: "Gradient App" },
                    { value: "brutal", label: "Neobrutal Offset" },
                    { value: "terminal", label: "Terminal Neon" },
                  ]}
                />
                <div>
                  <div className={`flex justify-between ${label}`}>
                    <span>Stroke</span>
                    <span className="font-mono text-fg">{stroke}px</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.25}
                    value={stroke}
                    onChange={(e) => setStroke(Number(e.target.value))}
                    className="mt-4 w-full accent-[#4f8cff]"
                  />
                </div>
                <div>
                  <div className={`flex justify-between ${label}`}>
                    <span>Size</span>
                    <span className="font-mono text-fg">{size}px</span>
                  </div>
                  <input
                    type="range"
                    min={16}
                    max={96}
                    step={4}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="mt-4 w-full accent-[#4f8cff]"
                  />
                </div>
              </>
            )}

            {assetItem.kind === "loader" && (
              <>
                <div>
                  <div className={`flex justify-between ${label}`}>
                    <span>Speed</span>
                    <span className="font-mono text-fg">{speed}s</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.1}
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                    className="mt-4 w-full accent-[#4f8cff]"
                  />
                </div>
                <div>
                  <div className={`flex justify-between ${label}`}>
                    <span>Size</span>
                    <span className="font-mono text-fg">{size}px</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={96}
                    step={4}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="mt-4 w-full accent-[#4f8cff]"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Code + downloads */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <div className="scroll-thin flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-bg/60 p-0.5">
                {(["primary", "secondary", "tertiary"] as const).map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    aria-pressed={tab === t}
                    className={`h-8 shrink-0 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition ${
                      tab === t ? "bg-white text-bg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {codeSnippets.labels[i]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white transition hover:bg-accent/90"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied Code" : "Copy Snippet"}
              </button>
            </div>

            <pre className="scroll-thin max-h-80 overflow-auto rounded-xl border border-line bg-bg p-4 font-mono text-xs leading-relaxed text-muted">
              {codeSnippets.code}
            </pre>

            {(assetItem.kind === "icon" || assetItem.kind === "pack-icon") && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const svgText =
                      assetItem.kind === "icon"
                        ? buildSvgMarkup(assetItem, { size, strokeWidth: stroke, color, styleLevel })
                        : buildPackIconSvg(assetItem, size);
                    downloadText(svgText, `${assetItem.slug}.svg`, "image/svg+xml");
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-bg transition hover:bg-white/90"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download .SVG
                </button>
                {[128, 256, 512].map((px) => (
                  <button
                    key={px}
                    type="button"
                    onClick={() => {
                      const svgText =
                        assetItem.kind === "icon"
                          ? buildSvgMarkup(assetItem, { size: px, strokeWidth: stroke, color, styleLevel })
                          : buildPackIconSvg(assetItem, px);
                      downloadPng(svgText, `${assetItem.slug}-${px}px.png`, px);
                    }}
                    className={ghostBtn}
                  >
                    <Download className="h-3.5 w-3.5" />
                    PNG {px}px
                  </button>
                ))}
              </div>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-xs sm:grid-cols-3">
            <div className="bg-surface p-4">
              <dt className="text-subtle">Collection</dt>
              <dd className="mt-1 truncate font-medium text-fg">{category?.label ?? assetItem.category}</dd>
            </div>
            <div className="bg-surface p-4">
              <dt className="text-subtle">Format</dt>
              <dd className="mt-1 font-medium text-fg">
                {assetItem.kind === "loader" ? "HTML + CSS" : assetItem.kind === "component" ? "Tailwind / JSX" : "SVG / JSX / PNG"}
              </dd>
            </div>
            <div className="col-span-2 bg-surface p-4 sm:col-span-1">
              <dt className="text-subtle">Licence</dt>
              <dd className="mt-1 font-medium text-fg">{assetItem.kind === "icon" ? "ISC / MIT" : "CC0 1.0"}</dd>
            </div>
          </dl>
        </div>
      </div>

      {variants.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-fg">Other colours &amp; variants</h2>
          <p className="mt-1 text-sm text-muted">The same design in every palette, speed or shape.</p>
          <div className="mt-5 grid grid-flow-row-dense grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10">
            {variants.map((r) => (
              <AssetCard key={r.slug} item={r} variantLabel />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-fg">Related Assets</h2>
          <p className="mt-1 text-sm text-muted">
            {assetItem.kind === "pack-icon"
              ? `The same motif in other styles, then more from ${category?.label ?? "this pack"}.`
              : `More from ${category?.label ?? "this collection"}.`}
          </p>
          <div className="mt-5 grid grid-flow-row-dense grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10">
            {related.map((r) => (
              <AssetCard key={r.slug} item={r} />
            ))}
          </div>
          <div className="mt-6">
            <Link href={`/category/${assetItem.category}/`} className={ghostBtn}>
              All {category?.label ?? "assets"}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
