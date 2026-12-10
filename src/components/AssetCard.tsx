"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { buildPackIconSvg, buildSvgMarkup } from "@/lib/catalog";
import type { DesignStyleLevel, StudioAsset } from "@/lib/catalog/types";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

export function AssetCard({
  item,
  strokeWidth = 2,
  color = "#0f172a",
  styleLevel = "outline",
}: {
  item: StudioAsset;
  strokeWidth?: number;
  color?: string;
  styleLevel?: DesignStyleLevel;
}) {
  const [copied, setCopied] = useState(false);

  const quickCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let payload = "";
    if (item.kind === "icon") {
      payload = buildSvgMarkup(item, { size: 32, strokeWidth, color, styleLevel });
    } else if (item.kind === "pack-icon") {
      payload = buildPackIconSvg(item, 32);
    } else if (item.kind === "loader") {
      payload = `${item.html}\n<style>\n${item.cssTemplate}\n</style>`;
    } else {
      payload = item.tailwindHtml;
    }
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  };

  if (item.kind === "icon") {
    return (
      <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-2.5 transition hover:border-blue-500 hover:shadow-md hover:shadow-blue-900/5">
        <div className="flex items-center justify-between gap-1">
          <span className="truncate font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            {item.category}
          </span>
          <button
            type="button"
            onClick={quickCopy}
            title="Copy SVG"
            className="inline-flex h-6 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-1.5 text-[10px] font-semibold text-slate-600 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Done" : "SVG"}</span>
          </button>
        </div>

        <Link href={`/asset/${item.slug}/`} className="my-2.5 grid h-16 place-items-center rounded-xl bg-slate-50/70 transition group-hover:bg-blue-50/40">
          <IconGlyph nodes={item.nodes} size={36} strokeWidth={strokeWidth} color={color} styleLevel={styleLevel} />
        </Link>

        <Link href={`/asset/${item.slug}/`} className="flex items-center justify-between gap-1">
          <span className="truncate text-[11.5px] font-semibold text-slate-800 group-hover:text-blue-700">
            {item.name}
          </span>
          <ArrowUpRight className="h-3 w-3 shrink-0 text-slate-300 group-hover:text-blue-600" />
        </Link>
      </div>
    );
  }

  if (item.kind === "pack-icon") {
    return (
      <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-2.5 transition hover:border-blue-500 hover:shadow-md hover:shadow-blue-900/5">
        <div className="flex items-center justify-between gap-1">
          <span className="truncate rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-blue-700">
            {item.category}
          </span>
          <button
            type="button"
            onClick={quickCopy}
            title="Copy SVG"
            className="inline-flex h-6 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-1.5 text-[10px] font-semibold text-slate-600 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Done" : "SVG"}</span>
          </button>
        </div>

        <Link href={`/asset/${item.slug}/`} className="my-2.5 grid h-16 place-items-center rounded-xl bg-slate-50/70 transition group-hover:bg-blue-50/40">
          <PackIconGlyph item={item} size={40} />
        </Link>

        <Link href={`/asset/${item.slug}/`} className="flex items-center justify-between gap-1">
          <span className="truncate text-[11.5px] font-semibold text-slate-800 group-hover:text-blue-700">
            {item.name}
          </span>
          <ArrowUpRight className="h-3 w-3 shrink-0 text-slate-300 group-hover:text-blue-600" />
        </Link>
      </div>
    );
  }

  if (item.kind === "loader") {
    return (
      <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-400 hover:shadow-md hover:shadow-blue-900/5">
        <style dangerouslySetInnerHTML={{ __html: item.cssTemplate }} />
        <div className="flex items-center justify-between gap-1.5">
          <span className="truncate rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-slate-500">
            CSS
          </span>
          <button
            type="button"
            onClick={quickCopy}
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[10.5px] font-semibold text-slate-600 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Copied" : "CSS"}</span>
          </button>
        </div>

        <Link
          href={`/asset/${item.slug}/`}
          className="my-3 grid h-24 place-items-center rounded-xl border border-slate-100 bg-slate-50/70"
          style={
            {
              "--c": item.defaultColor,
              "--s": "34px",
              "--d": `${item.defaultSpeed}s`,
            } as React.CSSProperties
          }
          dangerouslySetInnerHTML={{ __html: item.html }}
        />

        <Link href={`/asset/${item.slug}/`} className="block">
          <div className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-700">{item.name}</div>
          <div className="mt-0.5 font-mono text-[10px] text-slate-400">{item.variantLabel}</div>
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-blue-400 hover:shadow-md hover:shadow-blue-900/5">
      <div className="flex items-center justify-between gap-1.5">
        <span className="truncate rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-blue-700">
          {item.family}
        </span>
        <button
          type="button"
          onClick={quickCopy}
          className="inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[10.5px] font-semibold text-slate-600 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? "Copied" : "HTML"}</span>
        </button>
      </div>

      <Link
        href={`/asset/${item.slug}/`}
        className="my-3 grid min-h-[112px] place-items-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50/70 p-3"
        dangerouslySetInnerHTML={{ __html: item.previewHtml }}
      />

      <Link href={`/asset/${item.slug}/`} className="flex items-center justify-between gap-1.5">
        <span className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-700">{item.name}</span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 group-hover:text-blue-600" />
      </Link>
    </div>
  );
}
