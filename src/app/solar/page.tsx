import { Metadata } from "next";
import {
  Database,
  FileText,
  ClipboardCheck,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { HeroSection } from "@/components/organisms/HeroSection";
import { IndustryProblemSection } from "@/components/organisms/IndustryProblemSection";
import { IndustrySolutionSection } from "@/components/organisms/IndustrySolutionSection";
import { IndustryAudienceSection } from "@/components/organisms/IndustryAudienceSection";
import { CTABanner } from "@/components/organisms/CTABanner";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "For Solar Companies",
  description:
    "Premura builds dedicated outbound call centers for solar companies. We book qualified homeowner appointments so your closers close — not prospect.",
  path: "/solar",
});

const solutionItems = [
  {
    icon: <Database size={24} />,
    title: "Targeted homeowner data",
    description:
      "We source fresh homeowner records filtered by property type, home ownership status, existing solar panels, home value, and territory. We don't call random people — we call homeowners who are likely to qualify.",
  },
  {
    icon: <FileText size={24} />,
    title: "Solar-specific scripts",
    description:
      "Our call scripts are built specifically for the solar conversation. We've tested multiple approaches — from direct solar pitches to energy evaluation programs — and we know what works in competitive markets, rural markets, and bilingual markets.",
  },
  {
    icon: <ClipboardCheck size={24} />,
    title: "Qualification built in",
    description:
      "Every appointment is qualified before it's booked. Homeownership confirmed. No existing solar. Credit range verified. Roof condition discussed. Your closers walk into a home that's already pre-screened.",
  },
  {
    icon: <CalendarDays size={24} />,
    title: "Calendar-ready appointments",
    description:
      "No spreadsheets. No lead lists to sort through. Qualified appointments appear directly in your calendar with the homeowner's name, address, phone number, and qualification details.",
  },
  {
    icon: <MapPin size={24} />,
    title: "Territories your competition can't reach",
    description:
      "Our call center reaches gated communities, rural areas, and Spanish-speaking households that door-to-door reps consistently miss. These are high-value, low-competition segments that most solar companies ignore.",
  },
];

export default function SolarPage() {
  return (
    <>
      <HeroSection
        compact
        label="For Solar Companies"
        title="The Solar Industry's Appointment Machine"
        subtitle="We build dedicated call centers for solar companies that need a consistent, predictable pipeline of qualified homeowner appointments — without the headaches of managing it yourself."
      />

      <IndustryProblemSection
        label="The Solar Problem"
        paragraphs={[
          "The solar industry has a pipeline problem. There are more installers than ever, homeowners are more skeptical than ever, and the old playbook — door knocking, buying shared leads, running Facebook ads to unqualified audiences — is producing worse results every year.",
          "Meanwhile, your closers are expensive. Every hour they spend prospecting instead of sitting across from a qualified homeowner is revenue you're leaving on the table.",
        ]}
      />

      <IndustrySolutionSection
        label="The Premura Difference"
        headline="How Premura Solves It for Solar"
        items={solutionItems}
      />

      <IndustryAudienceSection
        label="Is This Right for You?"
        body="Premura works best for solar companies that have at least one or two closers ready to run appointments and want to scale their pipeline without building an internal outbound team. Whether you have 2 closers or 20, we size the call center to match your sales capacity."
        ctaText="Book a Solar Strategy Call"
        ctaHref="/contact"
      />

      <CTABanner
        variant="amber"
        title="Ready to Fill Your Solar Pipeline?"
        subtitle="Book a strategy call and see how many qualified appointments we can deliver in your market."
        ctaText="Book a Strategy Call"
        ctaHref="/contact"
        secondaryCtaText="See How It Works"
        secondaryCtaHref="/how-it-works"
      />
    </>
  );
}
