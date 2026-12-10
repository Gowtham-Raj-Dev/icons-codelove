import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for icons.codelove.in.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <SimplePage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="VectorIcons (icons.codelove.in) operates client-side without user accounts, tracking pixels, or server-side file storage."
      sections={[
        {
          heading: "Client-Side SVG Processing",
          body: "Any SVG code pasted or uploaded into the SVG Optimizer Studio runs locally in your browser memory and is never transmitted to our servers.",
        },
        {
          heading: "Analytics & Advertising",
          body: "We may display non-intrusive ads (such as Google AdSense) to support free public hosting. Third-party ad networks may use standard cookies according to their respective privacy policies.",
        },
      ]}
    />
  );
}
