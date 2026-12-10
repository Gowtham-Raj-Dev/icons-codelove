import type { Metadata } from "next";
import { AssetExplorer } from "@/components/AssetExplorer";

export const metadata: Metadata = {
  title: "480 Pure CSS Animated Loaders & Spinners",
  description: "Browse 480 lightweight pure CSS @keyframes spinners, rings, waves, and skeleton loaders. Customize speed & color and copy HTML/CSS instantly.",
  alternates: { canonical: "/loaders/" },
};

export default function LoadersPage() {
  return (
    <div>
      <section className="blueprint-dots border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600">Pure CSS Motion · Zero JS</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            480 Animated CSS Loaders &amp; Spinners
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Lightweight `@keyframes` rings, orbital dots, equalizer waves, radar beacons, and shimmer bars with live speed and color custom properties.
          </p>
        </div>
      </section>
      <AssetExplorer initialKind="loader" initialCategory="loaders" title="CSS Animated Loaders" />
    </div>
  );
}
