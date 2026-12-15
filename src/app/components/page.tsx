import type { Metadata } from "next";
import { AssetExplorer } from "@/components/AssetExplorer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "840 Free Tailwind CSS & React UI Components",
  description: "Copy-paste Tailwind CSS & React JSX buttons, KPI cards, pricing tiles, alerts, toggles, and navbars without installing dependencies.",
  alternates: { canonical: "/components/" },
};

export default function ComponentsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Tailwind CSS & React JSX"
        title="840 Copy-Paste UI Micro-Components"
        description="Production-ready buttons, KPI metric cards, status badges, search inputs, alerts, and tabs ready for Tailwind v3/v4 and Next.js."
        crumb="UI Blocks"
      />
      <AssetExplorer
        initialKind="component"
        initialCategory="components"
        eyebrow="Block library"
        title="UI Micro-Components"
        intro="Fourteen component families in ten colour themes and six shapes. Hover to copy the Tailwind HTML, or open a block for React JSX."
      />
    </div>
  );
}
