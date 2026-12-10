import type { Metadata } from "next";
import { AssetExplorer } from "@/components/AssetExplorer";

export const metadata: Metadata = {
  title: "840 Free Tailwind CSS & React UI Components",
  description: "Copy-paste Tailwind CSS & React JSX buttons, KPI cards, pricing tiles, alerts, toggles, and navbars without installing dependencies.",
  alternates: { canonical: "/components/" },
};

export default function ComponentsPage() {
  return (
    <div>
      <section className="blueprint-dots border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600">Tailwind CSS &amp; React JSX</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            840 Copy-Paste UI Micro-Components
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Production-ready buttons, KPI metric cards, status badges, search inputs, alerts, and tabs ready for Tailwind v3/v4 and Next.js.
          </p>
        </div>
      </section>
      <AssetExplorer initialKind="component" initialCategory="components" title="UI Micro-Components" />
    </div>
  );
}
