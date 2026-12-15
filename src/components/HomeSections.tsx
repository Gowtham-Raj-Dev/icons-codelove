import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Code, Layers, Zap } from "lucide-react";
import {
  BROWSE_ASSETS,
  CATEGORIES,
  COMPONENT_ASSETS,
  CUSTOM_PACK_ICONS,
  getCategoryCounts,
  ICON_ASSETS,
  LOADER_ASSETS,
  samplesFor,
} from "@/lib/catalog";
import type { CategoryMeta, StudioAsset } from "@/lib/catalog/types";
import { isInk } from "@/lib/display";
import { IconGlyph, PackIconGlyph } from "./IconGlyph";

const fmt = (n: number) => n.toLocaleString("en-US");
const TINTS = ["#7fa9ff", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#67e8f9"];

/** One small glyph for any icon-like asset (no loaders / blocks). */
function Glyph({ item, size, color }: { item: StudioAsset; size: number; color?: string }) {
  if (item.kind === "icon") return <IconGlyph nodes={item.nodes} size={size} color={color ?? "currentColor"} strokeWidth={1.75} />;
  if (item.kind === "pack-icon") return <PackIconGlyph item={item} size={size + 4} className={isInk(item) ? "ink-flip" : ""} />;
  return null;
}

function SectionHead({
  eyebrow,
  title,
  intro,
  link,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{eyebrow}</span>
        <h2 className="mt-3 text-[1.75rem] font-bold leading-tight text-fg sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{intro}</p>}
      </div>
      {link && (
        <a href={link.href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition hover:text-fg">
          {link.label}
          <ArrowRight className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Icon wall: three slow rows of real icons right under the hero.       */
/* ------------------------------------------------------------------ */

export function IconWall() {
  const pool = BROWSE_ASSETS.filter((a) => a.kind === "icon" || a.kind === "pack-icon");
  const rows = [pool.slice(0, 44), pool.slice(44, 88), pool.slice(88, 132)];

  return (
    <section aria-label="A few of the icons" className="mask-fade-x relative space-y-2.5 overflow-hidden py-2">
      {rows.map((row, ri) => (
        <div key={ri} className="marquee-row overflow-hidden">
          <div
            className="flex w-max animate-marquee gap-2.5"
            style={{ animationDuration: `${90 + ri * 20}s`, animationDirection: ri === 1 ? "reverse" : "normal" }}
          >
            {[0, 1].map((copy) =>
              row.map((item, i) => (
                <Link
                  key={`${copy}-${item.slug}`}
                  href={`/asset/${item.slug}/`}
                  title={item.name}
                  aria-hidden={copy === 1 ? true : undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-line bg-surface/80 text-fg/80 transition hover:border-accent/60 hover:text-fg sm:h-16 sm:w-16"
                >
                  <Glyph item={item} size={26} color={i % 7 === 3 ? TINTS[(i + ri) % TINTS.length] : undefined} />
                </Link>
              ))
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats strip                                                          */
/* ------------------------------------------------------------------ */

export function StatsStrip() {
  const stats = [
    ["Vector icons", ICON_ASSETS.length],
    ["Multi-style pack icons", CUSTOM_PACK_ICONS.length],
    ["CSS loaders", LOADER_ASSETS.length],
    ["Tailwind UI blocks", COMPONENT_ASSETS.length],
    ["Collections", CATEGORIES.length],
  ] as const;
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-10 sm:px-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-5">
        {stats.map(([label, value], i) => (
          <div key={label} className={`bg-bg px-5 py-4 sm:py-5 ${i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
            <dt className="text-xs text-subtle">{label}</dt>
            <dd className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-fg sm:text-[1.75rem]">{fmt(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Collections: big preview cards                                       */
/* ------------------------------------------------------------------ */

function CollectionCard({
  href,
  title,
  description,
  count,
  children,
  className = "",
  previewClass = "min-h-[190px]",
}: {
  href: string;
  title: string;
  description: string;
  count: number;
  children: React.ReactNode;
  className?: string;
  previewClass?: string;
}) {
  return (
    <Link
      href={href}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-line-strong ${className}`}
    >
      <div className={`grid-fade relative grid flex-1 place-items-center overflow-hidden p-5 ${previewClass}`}>{children}</div>
      <div className="flex items-end justify-between gap-3 border-t border-line px-4 py-3.5">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-fg">{title}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{description}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-subtle transition group-hover:text-fg">
          {fmt(count)}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

function IconGrid({ items, cols, size, tint }: { items: StudioAsset[]; cols: string; size: number; tint?: string }) {
  return (
    <div className={`grid ${cols} gap-x-5 gap-y-4 text-fg/85`}>
      {items.map((item, i) => (
        <span key={item.slug} className="grid place-items-center transition-transform duration-300 group-hover:scale-105">
          <Glyph item={item} size={size} color={tint && i % 3 === 0 ? tint : undefined} />
        </span>
      ))}
    </div>
  );
}

export function CollectionsSection() {
  const counts = getCategoryCounts();
  const byKind = (kind: CategoryMeta["kind"]) => CATEGORIES.filter((c) => c.kind === kind);
  const loaders = samplesFor("loaders", 6);
  const blocks = COMPONENT_ASSETS.filter((c) => /kpi-tile-cobalt-elevated|action-button-violet-pill-solid|status-badge-emerald-rounded-soft/.test(c.slug));
  const vectorSamples = BROWSE_ASSETS.filter((a) => a.kind === "icon").slice(0, 24);

  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHead
        eyebrow="Collections"
        title="Find exactly what you need."
        intro="Line icons, six multi-style packs, animated CSS loaders and Tailwind blocks. Every collection has its own page, ready to bookmark."
        link={{ href: "#explorer", label: "All assets" }}
      />

      {/* Main libraries */}
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CollectionCard
          href="/free-svg-icons-download/"
          title="Vector Icons"
          description="Clean 24px line icons in 6 live styles, any colour and stroke."
          count={ICON_ASSETS.length}
          className="sm:col-span-2"
          previewClass="min-h-[220px]"
        >
          <IconGrid items={vectorSamples} cols="grid-cols-6 sm:grid-cols-8" size={26} tint="#7fa9ff" />
        </CollectionCard>

        <CollectionCard
          href="/loaders/"
          title="CSS Loaders"
          description="Pure CSS spinners, rings, waves and skeletons. Zero JavaScript."
          count={LOADER_ASSETS.length}
          previewClass="min-h-[220px]"
        >
          <div className="grid grid-cols-3 gap-x-7 gap-y-6">
            {loaders.map((l) =>
              l.kind === "loader" ? (
                <span key={l.slug} className="grid h-10 w-10 place-items-center">
                  <style dangerouslySetInnerHTML={{ __html: l.cssTemplate }} />
                  <span
                    className="grid place-items-center"
                    style={{ "--c": isInk(l) ? "#ededf3" : l.defaultColor, "--s": "30px", "--d": `${l.defaultSpeed}s` } as React.CSSProperties}
                    dangerouslySetInnerHTML={{ __html: l.html }}
                  />
                </span>
              ) : null
            )}
          </div>
        </CollectionCard>

        <CollectionCard
          href="/components/"
          title="UI Blocks"
          description="Tailwind HTML & React buttons, KPI cards, badges and alerts."
          count={COMPONENT_ASSETS.length}
          previewClass="min-h-[220px]"
        >
          <div className="flex w-full flex-col items-center gap-2.5 rounded-xl bg-artboard p-4 [zoom:0.85]">
            {blocks.map((b) =>
              b.kind === "component" ? <span key={b.slug} dangerouslySetInnerHTML={{ __html: b.previewHtml }} /> : null
            )}
          </div>
        </CollectionCard>
      </div>

      {/* Multi-style packs */}
      <h3 className="mt-16 text-lg font-semibold text-fg">Multi-style icon packs</h3>
      <p className="mt-1 text-sm text-muted">Ten motifs drawn six ways, each in ten colour palettes.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {byKind("pack-icon").map((cat) => (
          <CollectionCard
            key={cat.slug}
            href={`/category/${cat.slug}/`}
            title={cat.label}
            description={cat.description}
            count={counts[cat.slug] ?? 0}
            previewClass="min-h-[140px] sm:min-h-[170px]"
          >
            <IconGrid items={samplesFor(cat.slug, 10)} cols="grid-cols-5" size={32} />
          </CollectionCard>
        ))}
      </div>

      {/* Icon topics */}
      <h3 className="mt-16 text-lg font-semibold text-fg">Icons by topic</h3>
      <p className="mt-1 text-sm text-muted">Fifteen topics, from interface controls to weather and travel.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {byKind("icon").map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}/`}
            className="group flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-line-strong"
          >
            <div className="grid grid-cols-4 gap-2.5 text-fg/85">
              {samplesFor(cat.slug, 8).map((item, k) => (
                <span key={item.slug} className="grid h-8 place-items-center">
                  <Glyph item={item} size={22} color={k === 0 ? TINTS[i % TINTS.length] : undefined} />
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
              <span className="truncate text-sm font-semibold text-fg">{cat.label}</span>
              <span className="shrink-0 font-mono text-[11px] text-subtle">{fmt(counts[cat.slug] ?? 0)}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why                                                                  */
/* ------------------------------------------------------------------ */

export function WhySection() {
  const items = [
    {
      icon: Layers,
      title: "Six styles, one click",
      body: "Switch every icon between outline, duotone, solid, gradient app, neobrutal and terminal neon. Colour and stroke follow along.",
    },
    {
      icon: Code,
      title: "Copy SVG, JSX or PNG",
      body: "Clean SVG markup, a typed React component, a CSS data URI or a crisp PNG up to 512px, straight from the card.",
    },
    {
      icon: BadgeCheck,
      title: "MIT & CC0, no attribution",
      body: "Use the icons, loaders and blocks in client work and commercial products. No paywall and no account.",
    },
    {
      icon: Zap,
      title: "Runs in your browser",
      body: "Nothing to install. Search, style and export everything locally; the SVG optimizer never uploads your files.",
    },
  ];
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-8 sm:px-6">
      <SectionHead eyebrow="Why VectorIcons" title="Built for designers and developers." intro="A small, fast workbench for the pieces every interface needs." />
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-line bg-surface p-6">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-white/[0.04] text-accent">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-base font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sister sites                                                         */
/* ------------------------------------------------------------------ */

export function SisterSites() {
  const links = [
    ["https://hdri.codelove.in", "3D HDRI Skies"],
    ["https://pbr-textures.codelove.in", "PBR Textures"],
    ["https://models.codelove.in", "3D Models"],
  ] as const;
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-10 md:flex-row md:items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-0"
          style={{ background: "radial-gradient(40rem 20rem at 100% 0%, rgb(139 92 246 / 0.16), transparent 60%)" }}
        />
        <div className="relative">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">CodeLove 3D &amp; Creative Suite</span>
          <h2 className="mt-3 text-2xl font-bold text-fg sm:text-3xl">Building 3D scenes too?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Pair crisp UI icons with free CC0 HDRI skies, 1,080+ PBR textures and downloadable .glb 3D models.
          </p>
        </div>
        <div className="relative flex shrink-0 flex-wrap gap-2">
          {links.map(([href, label], i) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition ${
                i === 0 ? "bg-white text-bg hover:bg-white/90" : "border border-line-strong text-fg hover:bg-white/5"
              }`}
            >
              {label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
