import { AdSlot } from "@/components/AdSlot";
import { AssetExplorer } from "@/components/AssetExplorer";
import { HeroSearch } from "@/components/HeroSearch";
import { StyleLab } from "@/components/HeroSpecimenLab";
import { CollectionsSection, SisterSites, StatsStrip, WhySection } from "@/components/HomeSections";
import { ADSENSE_SLOTS } from "@/lib/adsense";

export default function HomePage() {
  return (
    <>
      <HeroSearch />

      <StatsStrip />

      <StyleLab />

      <AdSlot slot={ADSENSE_SLOTS.topBanner} format="horizontal" className="mx-auto max-w-[1240px] px-4 sm:px-6" />

      <CollectionsSection />

      <AssetExplorer />

      <WhySection />

      <SisterSites />
    </>
  );
}
