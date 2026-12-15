import { AdSlot } from "@/components/AdSlot";
import { AssetExplorer } from "@/components/AssetExplorer";
import { HeroSpecimenLab } from "@/components/HeroSpecimenLab";
import { CollectionsSection, IconWall, SisterSites, StatsStrip, WhySection } from "@/components/HomeSections";
import { ADSENSE_SLOTS } from "@/lib/adsense";
import { ALL_ASSETS } from "@/lib/catalog";

export default function HomePage() {
  return (
    <>
      <HeroSpecimenLab totalCount={ALL_ASSETS.length} />

      <IconWall />

      <StatsStrip />

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" className="mx-auto max-w-[1240px] px-4 sm:px-6" />

      <CollectionsSection />

      <AssetExplorer />

      <WhySection />

      <SisterSites />
    </>
  );
}
