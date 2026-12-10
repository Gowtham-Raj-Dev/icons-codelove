"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";
import {
  buildIconReactJsx,
  buildPackIconSvg,
  buildPackReactJsx,
  buildSvgDataUri,
  buildSvgMarkup,
} from "@/lib/catalog";
import type { DesignStyleLevel, StudioAsset } from "@/lib/catalog/types";
import { CustomSelect } from "./CustomSelect";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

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

export function AssetDetailStudio({
  assetItem,
  related,
}: {
  assetItem: StudioAsset;
  related: StudioAsset[];
}) {
  const [surface, setSurface] = useState<"grid" | "light" | "dark">("grid");
  const [color, setColor] = useState(
    assetItem.kind === "loader"
      ? assetItem.defaultColor
      : assetItem.kind === "component" || assetItem.kind === "pack-icon"
        ? assetItem.accent
        : "#0f172a"
  );
  const [stroke, setStroke] = useState(2);
  const [size, setSize] = useState(48);
  const [styleLevel, setStyleLevel] = useState<DesignStyleLevel>("outline");
  const [speed, setSpeed] = useState(assetItem.kind === "loader" ? assetItem.defaultSpeed : 1);
  const [tab, setTab] = useState<"primary" | "secondary" | "tertiary">("primary");
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Catalog
        </Link>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <Link href={`/category/${assetItem.category}/`} className="rounded-md bg-slate-100 px-2 py-0.5 uppercase hover:text-blue-600">
            {assetItem.category}
          </Link>
          <span>/</span>
          <span className="text-slate-900">{assetItem.slug}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between pb-3">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-950">{assetItem.name}</h1>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold">
                {(["grid", "light", "dark"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSurface(s)}
                    className={`rounded-md px-2.5 py-1 capitalize ${
                      surface === s ? "bg-white text-slate-950 shadow-2xs" : "text-slate-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid h-72 place-items-center overflow-hidden rounded-xl border transition ${
                surface === "dark"
                  ? "border-slate-800 bg-slate-950 text-white"
                  : surface === "light"
                    ? "border-slate-200 bg-white"
                    : "border-slate-200 bg-slate-50"
              }`}
              style={
                surface === "grid"
                  ? {
                      backgroundImage:
                        "linear-gradient(to right, rgba(148,163,184,.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,.18) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }
                  : undefined
              }
            >
              {assetItem.kind === "icon" && (
                <IconGlyph
                  nodes={assetItem.nodes}
                  size={Math.max(88, Math.min(160, size * 2))}
                  strokeWidth={stroke}
                  color={surface === "dark" && color === "#0f172a" ? "#ffffff" : color}
                  styleLevel={styleLevel}
                />
              )}

              {assetItem.kind === "pack-icon" && (
                <PackIconGlyph item={assetItem} size={136} />
              )}

              {assetItem.kind === "loader" && (
                <>
                  <style dangerouslySetInnerHTML={{ __html: assetItem.cssTemplate }} />
                  <div
                    style={
                      {
                        "--c": color,
                        "--s": `${Math.max(28, size)}px`,
                        "--d": `${speed}s`,
                      } as React.CSSProperties
                    }
                    dangerouslySetInnerHTML={{ __html: assetItem.html }}
                  />
                </>
              )}

              {assetItem.kind === "component" && (
                <div className="p-4" dangerouslySetInnerHTML={{ __html: assetItem.previewHtml }} />
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {(assetItem.kind === "icon" || assetItem.kind === "loader") && (
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">Color</span>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {["#0f172a", "#2563eb", "#059669", "#7c3aed", "#d97706", "#e11d48"].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Color ${hex}`}
                        onClick={() => setColor(hex)}
                        className={`h-6 w-6 rounded-full border-2 ${color === hex ? "border-blue-600 scale-110" : "border-white shadow-2xs"}`}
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
                    <div className="flex justify-between font-mono text-[10px] font-semibold uppercase text-slate-400">
                      <span>Stroke</span>
                      <span className="text-slate-900">{stroke}px</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={0.25}
                      value={stroke}
                      onChange={(e) => setStroke(Number(e.target.value))}
                      className="mt-2.5 w-full accent-blue-600"
                    />
                  </div>
                </>
              )}

              {assetItem.kind === "loader" && (
                <>
                  <div>
                    <div className="flex justify-between font-mono text-[10px] font-semibold uppercase text-slate-400">
                      <span>Speed</span>
                      <span className="text-slate-900">{speed}s</span>
                    </div>
                    <input
                      type="range"
                      min={0.4}
                      max={2.4}
                      step={0.1}
                      value={speed}
                      onChange={(e) => setSpeed(Number(e.target.value))}
                      className="mt-2.5 w-full accent-blue-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[10px] font-semibold uppercase text-slate-400">
                      <span>Size</span>
                      <span className="text-slate-900">{size}px</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={96}
                      step={4}
                      value={size}
                      onChange={(e) => setSize(Number(e.target.value))}
                      className="mt-2.5 w-full accent-blue-600"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                {(["primary", "secondary", "tertiary"] as const).map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      tab === t ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                    }`}
                  >
                    {codeSnippets.labels[i]}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied Code" : "Copy Snippet"}
              </button>
            </div>

            <pre className="max-h-72 overflow-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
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
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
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
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-blue-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PNG {px}px
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-lg font-extrabold text-slate-950">Related Assets</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/asset/${r.slug}/`}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-center transition hover:border-blue-400"
              >
                {r.kind === "icon" ? (
                  <IconGlyph nodes={r.nodes} size={28} color="#0f172a" />
                ) : r.kind === "pack-icon" ? (
                  <PackIconGlyph item={r} size={30} />
                ) : (
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-blue-700">
                    {r.kind}
                  </span>
                )}
                <span className="w-full truncate text-xs font-semibold text-slate-800">{r.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
