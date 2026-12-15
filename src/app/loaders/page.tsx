import type { Metadata } from "next";
import { AssetExplorer } from "@/components/AssetExplorer";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "480 Pure CSS Animated Loaders & Spinners",
  description: "Browse 480 lightweight pure CSS @keyframes spinners, rings, waves, and skeleton loaders. Customize speed & color and copy HTML/CSS instantly.",
  alternates: { canonical: "/loaders/" },
};

export default function LoadersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Pure CSS Motion · Zero JS"
        title="480 Animated CSS Loaders & Spinners"
        description="Lightweight @keyframes rings, orbital dots, equalizer waves, radar beacons, and shimmer bars with live speed and color custom properties."
        crumb="CSS Loaders"
      />
      <AssetExplorer
        initialKind="loader"
        initialCategory="loaders"
        eyebrow="Loader library"
        title="CSS Animated Loaders"
        intro="Sixteen animation families in six colours and five speeds. Hover a card to copy the HTML + CSS, or open it to tune colour, size and speed."
      />
    </div>
  );
}
