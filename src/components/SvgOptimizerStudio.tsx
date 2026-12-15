"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, FileUp, Sparkles } from "lucide-react";

const SAMPLE_SVG = `<!-- Sample Vector Mark -->
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" rx="4" />
  <path d="M8 12l2.5 2.5L16 9" />
</svg>`;

function optimizeSvg(raw: string, opts: { currentColor: boolean; stripComments: boolean; compactNumbers: boolean }) {
  let out = raw.trim();
  if (opts.stripComments) {
    out = out.replace(/<!--[\s\S]*?-->/g, "").replace(/<\?xml[\s\S]*?\?>/gi, "");
    out = out.replace(/<metadata[\s\S]*?<\/metadata>/gi, "");
  }
  // Safe sanitization for preview & clean export
  out = out.replace(/<script[\s\S]*?<\/script>/gi, "");
  out = out.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "");
  if (opts.compactNumbers) {
    out = out.replace(/(\d+\.\d{2})\d+/g, "$1");
  }
  if (opts.currentColor) {
    out = out.replace(/(stroke|fill)="(#[0-9a-fA-F]{3,8})"/g, '$1="currentColor"');
  }
  out = out.replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
  return out;
}

function toReactJsx(svg: string): string {
  const jsx = svg
    .replace(/\bclass=/g, "className=")
    .replace(/\bstroke-width=/g, "strokeWidth=")
    .replace(/\bstroke-linecap=/g, "strokeLinecap=")
    .replace(/\bstroke-linejoin=/g, "strokeLinejoin=")
    .replace(/\bfill-rule=/g, "fillRule=")
    .replace(/\bclip-rule=/g, "clipRule=")
    .replace(/\bxmlns:xlink=/g, "xmlnsXlink=");
  return `export function CustomIcon(props: React.SVGProps<SVGSVGElement>) {\n  return (\n    ${jsx.replace("<svg ", "<svg {...props} ")}\n  );\n}`;
}

export function SvgOptimizerStudio() {
  const [input, setInput] = useState(SAMPLE_SVG);
  const [currentColor, setCurrentColor] = useState(false);
  const [stripComments, setStripComments] = useState(true);
  const [compactNumbers, setCompactNumbers] = useState(true);
  const [tab, setTab] = useState<"svg" | "jsx" | "uri">("svg");
  const [copied, setCopied] = useState(false);

  const optimized = useMemo(
    () => optimizeSvg(input, { currentColor, stripComments, compactNumbers }),
    [input, currentColor, stripComments, compactNumbers]
  );

  const outputText = useMemo(() => {
    if (tab === "jsx") return toReactJsx(optimized);
    if (tab === "uri") return `background-image: url("data:image/svg+xml,${encodeURIComponent(optimized)}");`;
    return optimized;
  }, [optimized, tab]);

  const rawBytes = new TextEncoder().encode(input).length;
  const minBytes = new TextEncoder().encode(optimized).length;
  const savedPct = rawBytes > 0 ? Math.max(0, Math.round(((rawBytes - minBytes) / rawBytes) * 100)) : 0;

  const onFile = async (file: File) => {
    const text = await file.text();
    setInput(text);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const downloadPng = (px: number) => {
    const blob = new Blob([optimized], { type: "image/svg+xml;charset=utf-8" });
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
        a.download = `optimized-icon-${px}px.png`;
        a.href = canvas.toDataURL("image/png");
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs font-semibold text-accent">
          <Sparkles className="h-3.5 w-3.5" />
          100% Client-Side Vector Studio
        </span>
        <h1 className="mt-5 text-[2.1rem] font-extrabold text-fg sm:text-5xl">
          SVG Optimizer, React JSX &amp; Data URI Studio
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Paste any Figma/Illustrator SVG markup or upload a .svg file to strip bloat, convert camelCase React JSX, generate CSS background Data URIs, and export crisp PNGs.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-subtle">
              Input SVG ({rawBytes} B)
            </span>
            <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-semibold text-fg transition hover:border-accent hover:bg-white/5">
              <FileUp className="h-3.5 w-3.5 text-accent" />
              Upload .SVG
              <input
                type="file"
                accept=".svg,image/svg+xml"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void onFile(f);
                }}
              />
            </label>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={14}
            spellCheck={false}
            className="w-full scroll-thin rounded-xl border border-line bg-bg p-3.5 font-mono text-xs leading-relaxed text-muted focus:border-accent focus:text-fg focus:outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-muted">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={stripComments} onChange={(e) => setStripComments(e.target.checked)} className="h-4 w-4 accent-[#4f8cff]" />
              Strip XML &amp; metadata
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={compactNumbers} onChange={(e) => setCompactNumbers(e.target.checked)} className="h-4 w-4 accent-[#4f8cff]" />
              Trim coordinates (2dp)
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={currentColor} onChange={(e) => setCurrentColor(e.target.checked)} className="h-4 w-4 accent-[#4f8cff]" />
              Use currentColor
            </label>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex items-center justify-between pb-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-subtle">Live Render</span>
              <span className="rounded-full bg-ok/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ok">
                {minBytes} B ({savedPct}% smaller)
              </span>
            </div>
            <div
              className="grid h-44 place-items-center rounded-xl border border-line bg-artboard [&>svg]:max-h-24 [&>svg]:max-w-24"
              dangerouslySetInnerHTML={{ __html: optimized }}
            />
          </div>

          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div className="flex gap-1 rounded-full border border-line bg-bg/60 p-0.5">
                {(
                  [
                    ["svg", "Minified SVG"],
                    ["jsx", "React JSX"],
                    ["uri", "CSS Data URI"],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTab(k)}
                    className={`h-8 rounded-full px-3 text-xs font-semibold transition ${
                      tab === k ? "bg-white text-bg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white transition hover:bg-accent/90"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="scroll-thin max-h-48 overflow-auto rounded-xl border border-line bg-bg p-3.5 font-mono text-xs text-muted">
              {outputText}
            </pre>

            <div className="mt-3 flex flex-wrap gap-2">
              {[256, 512, 1024].map((px) => (
                <button
                  key={px}
                  type="button"
                  onClick={() => downloadPng(px)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-semibold text-fg transition hover:border-accent hover:bg-white/5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export {px}px PNG
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
