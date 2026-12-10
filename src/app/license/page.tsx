import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "MIT & CC0 License",
  description: "Open-source MIT & CC0 license terms for icons.codelove.in.",
  alternates: { canonical: "/license/" },
};

export default function LicensePage() {
  return (
    <SimplePage
      eyebrow="Open Source"
      title="MIT & CC0 Public Domain License"
      intro="Zero paywalls and zero attribution required across all 3,212+ assets on VectorIcons."
      sections={[
        {
          heading: "Lucide Vector Icons (ISC / MIT)",
          body: "Vector icons derived from Lucide icon definitions are licensed under the permissive ISC / MIT license, allowing unrestricted commercial use, modification, and redistribution.",
        },
        {
          heading: "CSS Loaders & UI Micro-Components (CC0)",
          body: "All CSS @keyframes loaders and Tailwind UI micro-component patterns on VectorIcons are released under CC0 1.0 Public Domain.",
        },
      ]}
    />
  );
}
