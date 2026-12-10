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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 ring-1 ring-blue-200">
          <Sparkles className="h-3.5 w-3.5" />
          100% Client-Side Vector Studio
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          SVG Optimizer, React JSX &amp; Data URI Studio
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Paste any Figma/Illustrator SVG markup or upload a `.svg` file to strip bloat, convert camelCase React JSX, generate CSS background Data URIs, and export crisp PNGs.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <span className="font-mono text-xs font-bold uppercase text-slate-500">
              Input SVG ({rawBytes} B)
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
              <FileUp className="h-3.5 w-3.5 text-blue-600" />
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
            rows={10}
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-200 focus:border-blue-600 focus:outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={stripComments} onChange={(e) => setStripComments(e.target.checked)} className="accent-blue-600" />
              Strip XML &amp; metadata
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={compactNumbers} onChange={(e) => setCompactNumbers(e.target.checked)} className="accent-blue-600" />
              Trim coordinates (2dp)
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={currentColor} onChange={(e) => setCurrentColor(e.target.checked)} className="accent-blue-600" />
              Use currentColor
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between pb-3">
              <span className="font-mono text-xs font-bold uppercase text-slate-500">Live Render</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                {minBytes} B ({savedPct}% smaller)
              </span>
            </div>
            <div
              className="grid h-40 place-items-center rounded-xl border border-slate-200 bg-slate-50 [&>svg]:max-h-24 [&>svg]:max-w-24"
              dangerouslySetInnerHTML={{ __html: optimized }}
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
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
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      tab === k ? "bg-white text-slate-950 shadow-2xs" : "text-slate-600"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <pre className="max-h-40 overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-200">
              {outputText}
            </pre>

            <div className="mt-3 flex flex-wrap gap-2">
              {[256, 512, 1024].map((px) => (
                <button
                  key={px}
                  type="button"
                  onClick={() => downloadPng(px)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-400"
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
