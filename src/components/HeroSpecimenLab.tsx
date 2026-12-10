"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Download, Grid3X3, Sparkles } from "lucide-react";
import { buildIconReactJsx, buildSvgDataUri, buildSvgMarkup, COMPONENT_ASSETS, ICON_ASSETS, LOADER_ASSETS, type IconFrameMode } from "@/lib/catalog";
import { IconGlyph } from "./IconGlyph";
import { CustomSelect } from "./CustomSelect";

const FEATURED_SLUGS = ["sparkles", "layers", "rocket", "shield-check", "cpu", "compass"];
const SWATCHES = ["#0f172a", "#2563eb", "#059669", "#7c3aed", "#d97706", "#e11d48"];

function exportPngFromSvg(svgText: string, filename: string, px: number) {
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
  const featured = useMemo(() => {
    const picked = FEATURED_SLUGS.map((s) => ICON_ASSETS.find((i) => i.slug === s)).filter(Boolean);
    return (picked.length > 0 ? picked : ICON_ASSETS.slice(0, 6)) as typeof ICON_ASSETS;
  }, []);

  const [activeIdx, setActiveIdx] = useState(0);
  const [color, setColor] = useState("#2563eb");
  const [stroke, setStroke] = useState(2);
  const [frame, setFrame] = useState<IconFrameMode>("bare");
  const [showGrid, setShowGrid] = useState(true);
  const [format, setFormat] = useState<"svg" | "jsx" | "uri">("svg");
  const [copied, setCopied] = useState(false);

  const icon = featured[activeIdx] ?? featured[0];

  const snippet = useMemo(() => {
    if (!icon) return "";
    if (format === "jsx") return buildIconReactJsx(icon, { size: 24, strokeWidth: stroke, color, frame });
    const svg = buildSvgMarkup(icon, { size: 24, strokeWidth: stroke, color, frame });
    if (format === "uri") return buildSvgDataUri(svg);
    return svg;
  }, [icon, format, stroke, color, frame]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="blueprint-dots border-b border-slate-200">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            <span>{totalCount.toLocaleString("en-US")}+ Free Open-Source UI Assets · MIT &amp; CC0</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
            SVG Icons, CSS Loaders &amp; <span className="text-blue-600">UI Blocks</span> Ready to Copy
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Customize stroke width, color, and container framing live, then copy crisp SVG, React JSX, Vue SFC, CSS Data URIs, Tailwind components, or transparent PNGs without creating an account.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#explorer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
            >
              Browse {totalCount.toLocaleString("en-US")}+ Assets
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/loaders/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
            >
              480 CSS Loaders
            </Link>
            <Link
              href="/studio/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-300 hover:text-blue-700"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              SVG Optimizer
            </Link>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-6">
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">SVG Icons</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">{ICON_ASSETS.length.toLocaleString("en-US")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">CSS Loaders</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">{LOADER_ASSETS.length.toLocaleString("en-US")}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">UI Blocks</dt>
              <dd className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">{COMPONENT_ASSETS.length.toLocaleString("en-US")}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/5 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex flex-wrap gap-1.5">
                {featured.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      idx === activeIdx
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowGrid((g) => !g)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  showGrid ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                Grid
              </button>
            </div>

            {icon && (
              <>
                <div className="mt-4 grid gap-4 sm:grid-cols-12">
                  <div
                    className="relative grid h-48 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:col-span-5"
                    style={
                      showGrid
                        ? {
                            backgroundImage:
                              "linear-gradient(to right, rgba(148,163,184,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,.16) 1px, transparent 1px)",
                            backgroundSize: "16px 16px",
                          }
                        : undefined
                    }
                  >
                    <IconGlyph nodes={icon.nodes} size={92} strokeWidth={stroke} color={color} frame={frame} />
                    <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">
                      {frame === "bare" ? "24×24 viewBox" : "36×36 framed"}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between gap-3 sm:col-span-7">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Color Swatch
                      </span>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        {SWATCHES.map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            aria-label={`Color ${hex}`}
                            onClick={() => setColor(hex)}
                            className={`h-7 w-7 rounded-full border-2 transition ${
                              color === hex ? "scale-110 border-slate-950 ring-2 ring-blue-500/30" : "border-white shadow-xs"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <span>Stroke Weight</span>
                        <span className="text-slate-900">{stroke.toFixed(2)}px</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.25}
                        value={stroke}
                        onChange={(e) => setStroke(Number(e.target.value))}
                        className="mt-1.5 w-full accent-blue-600"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <CustomSelect
                        label="Frame"
                        value={frame}
                        onChange={(v) => setFrame(v as IconFrameMode)}
                        options={[
                          { value: "bare", label: "Bare Vector" },
                          { value: "square", label: "White Tile" },
                          { value: "circle", label: "Circle Badge" },
                          { value: "tinted", label: "Tinted Pill" },
                        ]}
                      />
                      <CustomSelect
                        label="Code Format"
                        value={format}
                        onChange={(v) => setFormat(v as "svg" | "jsx" | "uri")}
                        options={[
                          { value: "svg", label: "Raw SVG" },
                          { value: "jsx", label: "React JSX" },
                          { value: "uri", label: "CSS Data URI" },
                        ]}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-950 p-3">
                  <div className="flex items-center justify-between gap-2 pb-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {format === "svg" ? "SVG Markup" : format === "jsx" ? "React Component" : "CSS url(...)"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-500"
                      >
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          exportPngFromSvg(
                            buildSvgMarkup(icon, { size: 512, strokeWidth: stroke, color, frame }),
                            `${icon.slug}.png`,
                            512
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                      >
                        <Download className="h-3 w-3" />
                        PNG
                      </button>
                      <Link
                        href={`/asset/${icon.slug}/`}
                        className="rounded-lg border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
                      >
                        Open Page
                      </Link>
                    </div>
                  </div>
                  <pre className="max-h-24 overflow-auto font-mono text-[11px] leading-relaxed text-slate-300">
                    {snippet}
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
