import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Developers & CLI Integration Guide",
  description: "How to drop VectorIcons SVG markup, React JSX components, CSS loaders, and Data URIs directly into production apps.",
  alternates: { canonical: "/developers/" },
};

export default function DevelopersPage() {
  return (
    <SimplePage
      eyebrow="Developer Guide"
      title="Using VectorIcons in React, Vue & Static Sites"
      intro="Zero npm lock-in required. Every icon, CSS loader, and Tailwind UI component outputs clean standalone code you own."
      sections={[
        {
          heading: "1. Direct SVG & React JSX Copy",
          body: "Open any asset page, tweak strokeWidth (1px to 3px), color swatch, or corner frame, then click React JSX to copy an SSR-safe TypeScript functional component.",
        },
        {
          heading: "2. Pure CSS Loader Custom Properties",
          body: "Every spinner respects --c (primary color), --s (size in px), and --d (animation duration in seconds) so you can theme multiple spinners globally from your CSS root tokens.",
        },
        {
          heading: "3. SVG Optimizer & Data URI Pipeline",
          body: "Use /studio/ to compress Illustrator/Figma SVGs, swap hex colors to currentColor, strip metadata tags, and generate CSS background-image url() data strings.",
        },
      ]}
    />
  );
}
