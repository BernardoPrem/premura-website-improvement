import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { HowItWorksPhases } from "@/components/organisms/HowItWorksPhases";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "How It Works",
  description:
    "See how Premura's outbound call center process works — from strategy call to booked appointments. A proven 5-phase system for solar and roofing lead conversion.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <HeroSection
        compact
        label="How It Works"
        title="Here's Exactly What Happens When You Work With Us"
        subtitle="No surprises. No guesswork. A structured process designed to get your call center live and booking appointments as fast as possible."
      />

      <HowItWorksPhases />

      <CTABanner
        title="Ready to Get Started?"
        subtitle="Book a strategy call and we'll walk you through the entire process — step by step."
        ctaText="Book a Strategy Call"
        ctaHref="/contact"
        secondaryCtaText="See Results"
        secondaryCtaHref="/about"
      />
    </>
  );
}
