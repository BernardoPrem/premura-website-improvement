import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { TechToolsSection } from "@/components/organisms/TechToolsSection";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Technology & Tools",
  description:
    "Explore the technology stack powering Premura — GoHighLevel CRM, ReadyMode dialer, direct agent communication, and calendar integration. Full visibility, zero complexity.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <HeroSection
        compact
        label="Technology & Tools"
        title="Enterprise Tools. Zero Learning Curve."
        subtitle="Every Premura client gets access to a complete technology stack — configured, managed, and optimized by our team. You get the visibility. We handle the complexity."
      />

      <TechToolsSection />

      <CTABanner
        title="See Our Tech in Action."
        subtitle="Book a demo and see how Premura's technology integrates with your existing sales stack."
        ctaText="Book a Demo"
        ctaHref="/contact"
        secondaryCtaText="Learn How It Works"
        secondaryCtaHref="/how-it-works"
      />
    </>
  );
}
