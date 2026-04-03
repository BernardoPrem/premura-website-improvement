import { HeroSection } from "@/components/organisms/HeroSection";
import { HeroStatsBar } from "@/components/organisms/HeroStatsBar";
import { ProblemSection } from "@/components/organisms/ProblemSection";
import { SolutionSection } from "@/components/organisms/SolutionSection";
import { HowItWorksOverview } from "@/components/organisms/HowItWorksOverview";
import { CompetitiveAdvantageSection } from "@/components/organisms/CompetitiveAdvantageSection";
import { ConversationApproachSection } from "@/components/organisms/ConversationApproachSection";
import { TransparencySection } from "@/components/organisms/TransparencySection";
import { ResultsSection } from "@/components/organisms/ResultsSection";
import { CTABanner } from "@/components/organisms/CTABanner";
import { Button } from "@/components/atoms/Button";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection
        label="In-House Call Centers for Solar & Roofing Companies"
        title="We Build Your Call Center. You Close the Deals."
        subtitle="Premura builds and manages dedicated outbound call centers that book qualified appointments directly into your calendar. Your closers show up, sit down, and sell — we handle everything else."
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
            Book a Strategy Call
          </Button>
          <Button
            href="/how-it-works"
            variant="outline"
            size="lg"
            className="!border-white/30 !text-white hover:!bg-white/10"
          >
            See How It Works
          </Button>
        </div>

        <HeroStatsBar />
      </HeroSection>

      {/* Section 2: The Problem */}
      <ProblemSection />

      {/* Section 3: The Solution */}
      <SolutionSection />

      {/* Section 4: How It Works Overview */}
      <HowItWorksOverview />

      {/* Section 5: Competitive Advantage */}
      <CompetitiveAdvantageSection />

      {/* Section 6: Our Approach to the Conversation */}
      <ConversationApproachSection />

      {/* Section 7: Full Transparency */}
      <TransparencySection />

      {/* Section 8: Results */}
      <ResultsSection />

      {/* Section 9: Final CTA */}
      <CTABanner
        label="Let's get started"
        title="Ready to Stop Chasing Leads and Start Closing Deals?"
        subtitle="Book a free strategy call. We'll map your territory, identify your best opportunities, and show you exactly how your call center would work."
        ctaText="Book Your Strategy Call"
        ctaHref="/contact"
      />

      {/* Supporting text below final CTA */}
      <div className="bg-navy-900 text-center pb-12 -mt-10">
        <p className="text-white/40 text-sm">
          No contracts required to start the conversation. No pressure. Just a
          clear plan.
        </p>
      </div>
    </>
  );
}
