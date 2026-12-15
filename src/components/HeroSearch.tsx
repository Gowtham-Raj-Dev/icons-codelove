import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  ALL_ASSETS,
  BROWSE_ASSETS,
  CATEGORIES,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  ICON_ASSETS,
  LOADER_ASSETS,
} from "@/lib/catalog";
import type { StudioAsset } from "@/lib/catalog/types";
import { isInk, shortName } from "@/lib/display";
import { HeroSearchBox } from "./HeroSearchBox";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

const fmt = (n: number) => n.toLocaleString("en-US");
const TINTS = ["#7fa9ff", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#67e8f9"];
const ROWS = 11;
const PER_ROW = 24;

function WallGlyph({ item, tint }: { item: StudioAsset; tint?: string }) {
  if (item.kind === "icon") return <IconGlyph nodes={item.nodes} size={24} strokeWidth={1.75} color={tint ?? "currentColor"} />;
  if (item.kind === "pack-icon") return <PackIconGlyph item={item} size={28} className={isInk(item) ? "ink-flip" : ""} />;
  return null;
}

/** Centered, search-first hero over a full-bleed wall of real icons. */
export function HeroSearch() {
  const pool = BROWSE_ASSETS.filter((a) => a.kind === "icon" || a.kind === "pack-icon");
  const rows = Array.from({ length: ROWS }, (_, r) => pool.slice(r * PER_ROW, (r + 1) * PER_ROW));

  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {/* Icon wall: every tile is a link to its icon page. Dim by default, lights up on hover,
          rows pause while the pointer is over the wall. Kept out of the tab order (the library
          below has the same icons) so keyboard users reach the search box first. */}
      <div
        aria-hidden="true"
        className="hero-wall absolute inset-x-0 bottom-0 top-6 -z-10 flex flex-col justify-center gap-2.5 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_48%,transparent_22%,#000_55%,transparent_92%)] [-webkit-mask-image:radial-gradient(ellipse_80%_75%_at_50%_48%,transparent_22%,#000_55%,transparent_92%)] max-sm:[mask-image:linear-gradient(180deg,#000_0%,transparent_13%,transparent_85%,#000_100%)] max-sm:[-webkit-mask-image:linear-gradient(180deg,#000_0%,transparent_13%,transparent_85%,#000_100%)]"
      >
        {rows.map((row, ri) => (
          <div
            key={ri}
            className="relative flex w-max animate-marquee gap-2.5 self-start hover:z-10"
            style={{ animationDuration: `${110 + (ri % 3) * 30}s`, animationDirection: ri % 2 ? "reverse" : "normal" }}
          >
            {[0, 1].map((copy) =>
              row.map((item, i) => (
                <a
                  key={`${copy}-${item.slug}`}
                  href={`/asset/${item.slug}/`}
                  tabIndex={-1}
                  data-name={shortName(item)}
                  className={`wall-tile relative grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-line bg-surface/70 text-fg/70 opacity-[0.28] transition duration-200 hover:z-10 hover:scale-110 hover:border-accent hover:bg-elevated hover:text-fg hover:opacity-100 hover:shadow-[0_0_28px_-4px_rgb(79_140_255/0.7)] sm:h-16 sm:w-16 ${ri === 0 ? "wall-tip-below" : ""}`}
                >
                  <WallGlyph item={item} tint={(i + ri) % 9 === 4 ? TINTS[(i + ri) % TINTS.length] : undefined} />
                </a>
              ))
            )}
          </div>
        ))}
      </div>
      {/* soft dark pool behind the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 46% 52% at 50% 48%, rgb(7 7 11 / 0.92), rgb(7 7 11 / 0.55) 60%, transparent 100%)" }}
      />
      {/* clear gap under the header */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-bg via-bg/80 to-transparent" />

      {/* Outer box lets clicks through to the wall; the inner column blocks them so the
          heading and search never lose clicks to tiles underneath. */}
      <div className="pointer-events-none mx-auto flex max-w-[1240px] flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
        <div className="pointer-events-auto flex w-full max-w-4xl flex-col items-center max-sm:w-[calc(100%+2rem)] max-sm:max-w-none max-sm:px-4">
        <a
          href="#explorer"
          className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-bg/80 py-1 pl-1 pr-3 text-xs text-muted backdrop-blur transition hover:border-line-strong hover:text-fg"
        >
          <span className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 font-semibold text-accent">100% free</span>
          <span className="truncate">
            {fmt(ALL_ASSETS.length)} assets · {CATEGORIES.length} collections · MIT &amp; CC0
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </a>

        <h1 className="mt-7 max-w-4xl text-[2.5rem] font-extrabold text-fg sm:text-6xl lg:text-[4.5rem]">
          Every icon style &amp; UI pattern <span className="text-gradient">in one workbench.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {fmt(ICON_ASSETS.length)} vector icons in 6 live styles, {CUSTOM_PACK_ICONS.length} pack icons, {LOADER_ASSETS.length} CSS loaders and{" "}
          {COMPONENT_ASSETS.length} Tailwind blocks. Copy as SVG, JSX or PNG in one click.
        </p>

        <div className="mt-9 w-full">
          <HeroSearchBox total={fmt(ALL_ASSETS.length)} />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium">
          <a href="#explorer" className="inline-flex items-center gap-1.5 text-fg transition hover:text-accent">
            Browse all {fmt(ALL_ASSETS.length)}+ assets
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link href="/studio/" className="inline-flex items-center gap-1.5 text-muted transition hover:text-fg">
            SVG Optimizer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-muted">
          {["SVG · React JSX · PNG", "MIT & CC0 licence", "No sign-up"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-accent" />
              {t}
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
