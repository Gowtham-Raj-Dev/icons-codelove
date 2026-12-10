"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { buildPackIconSvg, buildSvgMarkup } from "@/lib/catalog";
import type { DesignStyleLevel, StudioAsset } from "@/lib/catalog/types";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

function splitName(name: string): [string, string | null] {
  const m = name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? [m[1], m[2]] : [name, null];
}

function CopyChip({ copied, label, onClick }: { copied: boolean; label: string; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={`Copy ${label}`}
      className={`absolute right-2 top-2 z-10 inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold shadow-xs transition lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 ${
        copied
          ? "border-emerald-500 bg-emerald-500 text-white lg:opacity-100"
          : "border-slate-200 bg-white text-slate-600 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
      }`}
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}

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

  const [title, sub] = splitName(item.name);
  const cardShell =
    "group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-900/[0.06]";

  if (item.kind === "icon" || item.kind === "pack-icon") {
    return (
      <div className={cardShell}>
        <CopyChip copied={copied} label="SVG" onClick={quickCopy} />
        <Link
          href={`/asset/${item.slug}/`}
          className="grid h-24 place-items-center bg-[radial-gradient(circle_at_center,_#f8fafc,_#f1f5f9)] transition group-hover:bg-[radial-gradient(circle_at_center,_#ffffff,_#eff6ff)] sm:h-28"
        >
          {item.kind === "icon" ? (
            <IconGlyph nodes={item.nodes} size={40} strokeWidth={strokeWidth} color={color} styleLevel={styleLevel} />
          ) : (
            <PackIconGlyph item={item} size={46} />
          )}
        </Link>

        <Link href={`/asset/${item.slug}/`} className="block border-t border-slate-100 px-3 py-2.5">
          <span className="block truncate text-[13px] font-semibold text-slate-900 group-hover:text-blue-700">{title}</span>
          <span className="mt-0.5 block truncate text-[11px] text-slate-500">{sub ?? item.category}</span>
        </Link>
      </div>
    );
  }

  if (item.kind === "loader") {
    return (
      <div className={cardShell}>
        <style dangerouslySetInnerHTML={{ __html: item.cssTemplate }} />
        <CopyChip copied={copied} label="CSS" onClick={quickCopy} />

        <Link
          href={`/asset/${item.slug}/`}
          className="grid h-28 place-items-center bg-[radial-gradient(circle_at_center,_#f8fafc,_#f1f5f9)]"
          style={
            {
              "--c": item.defaultColor,
              "--s": "34px",
              "--d": `${item.defaultSpeed}s`,
            } as React.CSSProperties
          }
          dangerouslySetInnerHTML={{ __html: item.html }}
        />

        <Link href={`/asset/${item.slug}/`} className="block border-t border-slate-100 px-3 py-2.5">
          <div className="truncate text-[13px] font-semibold text-slate-900 group-hover:text-blue-700">{title}</div>
          <div className="mt-0.5 truncate text-[11px] text-slate-500">{item.variantLabel}</div>
        </Link>
      </div>
    );
  }

  return (
    <div className={cardShell}>
      <CopyChip copied={copied} label="HTML" onClick={quickCopy} />

      <Link
        href={`/asset/${item.slug}/`}
        className="grid min-h-[140px] place-items-center overflow-hidden bg-[radial-gradient(circle_at_center,_#f8fafc,_#f1f5f9)] p-4 pt-10"
        dangerouslySetInnerHTML={{ __html: item.previewHtml }}
      />

      <Link href={`/asset/${item.slug}/`} className="flex items-center justify-between gap-2 border-t border-slate-100 px-3.5 py-3">
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-slate-900 group-hover:text-blue-700">{item.name}</span>
          <span className="mt-0.5 block truncate text-[11px] text-slate-500">{item.family}</span>
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition group-hover:text-blue-600" />
      </Link>
    </div>
  );
}
