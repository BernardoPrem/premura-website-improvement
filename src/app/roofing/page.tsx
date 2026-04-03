import { Metadata } from "next";
import {
  Database,
  FileText,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import { HeroSection } from "@/components/organisms/HeroSection";
import { IndustryProblemSection } from "@/components/organisms/IndustryProblemSection";
import { IndustrySolutionSection } from "@/components/organisms/IndustrySolutionSection";
import { IndustryAudienceSection } from "@/components/organisms/IndustryAudienceSection";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "For Roofing Companies",
  description:
    "Premura builds dedicated outbound call centers for roofing companies. Consistent appointment flow without door knocking — storm damage, inspections, and replacements.",
  path: "/roofing",
});

const solutionItems = [
  {
    icon: <Database size={24} />,
    title: "Homeowner-targeted data",
    description:
      "We source records filtered by property type, ownership status, home age, roof type, and territory. We target homeowners whose roofs are in the replacement window — not random addresses.",
  },
  {
    icon: <FileText size={24} />,
    title: "Roofing-specific campaigns",
    description:
      "Our agents are trained to have conversations about roof inspections, storm damage assessments, and insurance-related opportunities — framed in a way that opens doors instead of triggering resistance.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Exclusive to your company",
    description:
      "Every appointment we book goes to you and only you. No shared leads. No competition from other roofers calling the same homeowner.",
  },
  {
    icon: <CalendarDays size={24} />,
    title: "Year-round pipeline",
    description:
      "A call center doesn't depend on storm seasons or weather events. Your agents dial every working day, keeping your pipeline full even during slow months when your competitors go quiet.",
  },
];

export default function RoofingPage() {
  return (
    <>
      <HeroSection
        compact
        label="For Roofing Companies"
        title="Fill Your Roofing Calendar Without Knocking a Single Door"
        subtitle="Premura builds dedicated call centers for roofing companies that need consistent appointment flow — especially in markets where door knocking is unreliable or unsustainable."
      />

      <IndustryProblemSection
        label="The Roofing Problem"
        paragraphs={[
          "Roofing sales are seasonal, competitive, and increasingly difficult to generate through traditional outbound methods. Storm chasers flood markets after every weather event. Homeowners are tired of unsolicited knocks. And buying shared leads means competing against four other companies for the same appointment.",
          "You need a dedicated outbound operation that delivers qualified, exclusive appointments into your calendar — consistently, every week, regardless of the season.",
        ]}
      />

      <IndustrySolutionSection
        label="The Premura Difference"
        headline="How Premura Solves It for Roofing"
        items={solutionItems}
      />

      <IndustryAudienceSection
        label="Get Started"
        body="Whether you're running a local crew or managing multiple roofing teams across territories, Premura scales to match your capacity. We build the call center around your sales team — so your closers always have appointments to run."
        ctaText="Book a Roofing Strategy Call"
        ctaHref="/contact"
      />

      <CTABanner
        variant="amber"
        title="Ready to Fill Your Roofing Pipeline?"
        subtitle="Book a strategy call and see how many qualified appointments we can deliver in your service area."
        ctaText="Book a Strategy Call"
        ctaHref="/contact"
        secondaryCtaText="See How It Works"
        secondaryCtaHref="/how-it-works"
      />
    </>
  );
}
