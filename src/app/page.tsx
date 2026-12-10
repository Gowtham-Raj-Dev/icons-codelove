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
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-950">Browse by Collection</h2>
          <p className="mt-1 text-xs text-slate-500">
            Direct collection pages optimized for quick developer workflows &amp; bundle treeshaking.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}/`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-blue-400 hover:bg-blue-50/40"
              >
                <span className="text-xs font-bold text-slate-900">{cat.label}</span>
                <span className="mt-1 font-mono text-[11px] font-semibold text-blue-600">
                  {(counts[cat.slug] ?? 0).toLocaleString("en-US")} assets
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sister 3D Ecosystem Cross-Link */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-900 bg-slate-950 p-6 text-white sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-400">
              CodeLove 3D &amp; Creative Suite
            </span>
            <h2 className="mt-1 text-lg font-extrabold">Building 3D scenes too?</h2>
            <p className="mt-1 text-xs text-slate-300">
              Pair crisp UI icons with free CC0 HDRI lighting skies, 1,080+ PBR textures, and downloadable `.GLB` 3D models.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="https://hdri.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500">
              3D HDRI Skies
            </a>
            <a href="https://pbr-textures.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500">
              PBR Textures
            </a>
            <a href="https://models.codelove.in" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500">
              3D Models
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
