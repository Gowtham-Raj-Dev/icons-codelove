import type { Metadata } from "next";
import { SvgOptimizerStudio } from "@/components/SvgOptimizerStudio";

export const metadata: Metadata = {
  title: "SVG Optimizer, React JSX & PNG Exporter",
  description: "Minify raw SVG code, convert SVG to camelCase React JSX or CSS Data URI, and export high-DPI PNG icons in your browser.",
  alternates: { canonical: "/studio/" },
};

export default function StudioPage() {
  return <SvgOptimizerStudio />;
}
