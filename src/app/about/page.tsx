import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { OurStorySection } from "@/components/organisms/OurStorySection";
import { ValuesSection } from "@/components/organisms/ValuesSection";
import { TeamSection } from "@/components/organisms/TeamSection";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Premura — the dedicated outbound call center built exclusively for solar and roofing companies. Real conversations, real appointments, real growth.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <HeroSection
        compact
        label="About Premura"
        title="We Build Call Centers That Actually Work"
        subtitle="Premura was founded on a simple idea: solar and roofing companies shouldn't have to choose between unreliable lead gen and the nightmare of building their own call center. So we built a better option."
      />

      <OurStorySection />

      <ValuesSection />

      <TeamSection />

      <CTABanner
        title="Ready to Meet the Team Behind Your Growth?"
        subtitle="Book a strategy call and see how Premura can become an extension of your sales team."
        ctaText="Book a Strategy Call"
        ctaHref="/contact"
        secondaryCtaText="See How It Works"
        secondaryCtaHref="/how-it-works"
      />
    </>
  );
}
