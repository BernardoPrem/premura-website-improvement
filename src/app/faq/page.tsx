import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { FAQAccordion } from "@/components/organisms/FAQAccordion";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Premura's outbound call center services for solar and roofing companies. Pricing, process, onboarding, and more.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <HeroSection
        compact
        label="FAQ"
        title="Questions? We've Got Answers."
        subtitle="Everything you need to know about working with Premura — from onboarding to results."
      />

      <FAQAccordion />

      <CTABanner
        title="Still Have Questions?"
        subtitle="Our team is ready to walk you through everything. No pressure, no pitch — just answers."
        ctaText="Book a Call"
        ctaHref="/contact"
        secondaryCtaText="Email Us"
        secondaryCtaHref="mailto:info@premura.org"
      />
    </>
  );
}
