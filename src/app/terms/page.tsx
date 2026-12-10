import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for VectorIcons (icons.codelove.in).",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <SimplePage
      eyebrow="Legal"
      title="Terms of Use"
      intro="All SVG icons, CSS loaders, and UI components on icons.codelove.in are provided as-is free of charge."
      sections={[
        {
          heading: "Permitted Use",
          body: "You may embed, customize, compile, and ship any icon, CSS spinner, or Tailwind component in unlimited personal or commercial websites, apps, templates, and client deliverables.",
        },
        {
          heading: "Disclaimer",
          body: "Assets and online browser tools are provided without warranty of any kind. Please test downloaded assets in your target browser before shipping.",
        },
      ]}
    />
  );
}
