"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { buildPackIconSvg, buildSvgMarkup } from "@/lib/catalog";
import type { DesignStyleLevel, StudioAsset } from "@/lib/catalog/types";
import { isInk, shortName } from "@/lib/display";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

function CopyChip({ copied, label, onClick }: { copied: boolean; label: string; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={`Copy ${label}`}
      aria-label={`Copy ${label}`}
      className={`absolute right-1.5 top-1.5 z-10 hidden h-7 w-7 place-items-center rounded-lg border transition lg:grid lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 ${
        copied
          ? "border-ok/60 bg-ok/15 text-ok lg:opacity-100"
          : "border-line-strong bg-bg/80 text-muted hover:border-accent hover:bg-accent hover:text-white"
      }`}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

export function AssetCard({
  item,
  strokeWidth = 2,
  color = "currentColor",
  styleLevel = "outline",
  large = false,
  variantLabel = false,
}: {
  item: StudioAsset;
  strokeWidth?: number;
  color?: string;
  styleLevel?: DesignStyleLevel;
  /** UI blocks in their own roomy grid (instead of 2-column tiles in the mixed grid). */
  large?: boolean;
  /** Label by colour / speed / shape instead of the design name (variant rows on detail pages). */
  variantLabel?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const quickCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    let payload = "";
    if (item.kind === "icon") {
      payload = buildSvgMarkup(item, { size: 24, strokeWidth, color, styleLevel });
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

  const href = `/asset/${item.slug}/`;
  const label = variantLabel
    ? item.kind === "pack-icon"
      ? item.name.split(" ")[0]
      : item.kind === "loader"
        ? `${item.name.split(" ")[0]} · ${item.defaultSpeed}s`
        : item.name
    : shortName(item);
  const tile =
    "flex flex-col items-center rounded-xl border border-line bg-surface/80 text-fg transition duration-200 hover:border-accent/50 hover:bg-elevated";

  if (item.kind === "component") {
    return (
      <div className={`group relative min-w-0 ${large ? "" : "col-span-2"}`}>
        <CopyChip copied={copied} label="HTML" onClick={quickCopy} />
        <Link href={href} title={item.name} className={`${tile} h-full gap-2 p-1.5 pb-2`}>
          <span
            className={`grid w-full flex-1 place-items-center overflow-hidden rounded-lg bg-artboard ${
              large ? "min-h-[150px] p-4" : "min-h-0 p-1 [zoom:0.62] sm:[zoom:0.7]"
            }`}
            dangerouslySetInnerHTML={{ __html: item.previewHtml }}
          />
          <span className="w-full truncate px-1 text-center text-[11px] text-muted group-hover:text-fg">
            {large || variantLabel ? item.name : item.family}
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="group relative min-w-0">
      <CopyChip copied={copied} label={item.kind === "loader" ? "CSS" : "SVG"} onClick={quickCopy} />
      <Link href={href} title={item.name} className={`${tile} aspect-square justify-between px-1.5 pb-2 pt-3`}>
        <span className="grid w-full flex-1 place-items-center">
          {item.kind === "icon" ? (
            <IconGlyph
              nodes={item.nodes}
              size={styleLevel === "outline" || styleLevel === "duotone" ? 28 : 34}
              strokeWidth={strokeWidth}
              color={color === "currentColor" && (styleLevel === "solid" || styleLevel === "squircle") ? "#4f8cff" : color}
              styleLevel={styleLevel}
              className="transition-transform duration-200 group-hover:scale-110"
            />
          ) : item.kind === "pack-icon" ? (
            <PackIconGlyph
              item={item}
              size={34}
              className={`transition-transform duration-200 group-hover:scale-110 ${isInk(item) ? "ink-flip" : ""}`}
            />
          ) : (
            <>
              <style dangerouslySetInnerHTML={{ __html: item.cssTemplate }} />
              <span
                className="grid place-items-center"
                style={
                  {
                    "--c": isInk(item) ? "#ededf3" : item.defaultColor,
                    "--s": "28px",
                    "--d": `${item.defaultSpeed}s`,
                  } as React.CSSProperties
                }
                dangerouslySetInnerHTML={{ __html: item.html }}
              />
            </>
          )}
        </span>
        <span className="mt-1.5 w-full truncate text-center text-[11px] leading-tight text-muted group-hover:text-fg">{label}</span>
      </Link>
    </div>
  );
}
