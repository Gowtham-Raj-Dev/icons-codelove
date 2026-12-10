import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { AssetExplorer } from "@/components/AssetExplorer";
import { HeroSpecimenLab } from "@/components/HeroSpecimenLab";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { ALL_ASSETS, CATEGORIES, getCategoryCounts } from "@/lib/catalog";

export default function HomePage() {
  const counts = getCategoryCounts();

  return (
    <>
      <HeroSpecimenLab totalCount={ALL_ASSETS.length} />

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" className="mx-auto max-w-7xl px-4 sm:px-6" />

      <AssetExplorer />

      {/* Category Directory Grid for clean SEO internal linking */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950 sm:text-2xl">Browse by collection</h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Every collection has its own page, ready to bookmark.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}/`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white"
              >
                <span className="truncate text-sm font-medium text-slate-800 group-hover:text-blue-700">{cat.label}</span>
                <span className="shrink-0 rounded-full bg-white px-2 py-0.5 font-mono text-[11px] text-slate-500 ring-1 ring-slate-200">
                  {(counts[cat.slug] ?? 0).toLocaleString("en-US")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sister 3D Ecosystem Cross-Link */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.25),_transparent_60%),#020617] p-6 text-white sm:p-8 md:flex-row md:items-center">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-400">
              CodeLove 3D &amp; Creative Suite
            </span>
            <h2 className="mt-2 text-xl font-bold sm:text-2xl">Building 3D scenes too?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Pair crisp UI icons with free CC0 HDRI skies, 1,080+ PBR textures and downloadable .glb 3D models.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a href="https://hdri.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">
              3D HDRI Skies
            </a>
            <a href="https://pbr-textures.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500">
              PBR Textures
            </a>
            <a href="https://models.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500">
              3D Models
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
