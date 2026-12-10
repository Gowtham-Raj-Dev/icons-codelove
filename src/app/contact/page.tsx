import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description: "Contact CodeLove / VectorIcons support.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <SimplePage
      eyebrow="Support"
      title="Contact VectorIcons"
      intro="Have a bug report, missing icon request, or partnership inquiry for CodeLove?"
      sections={[
        {
          heading: "Direct Email",
          body: `Reach Gowtham directly at ${SITE.email} for technical questions, takedown requests, or enterprise integration inquiries.`,
        },
        {
          heading: "CodeLove Network",
          body: "Explore our sister free developer & 3D creator tools at codelove.in, hdri.codelove.in, pbr-textures.codelove.in, and models.codelove.in.",
        },
      ]}
    />
  );
}
