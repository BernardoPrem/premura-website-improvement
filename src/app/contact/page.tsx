import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { ContactContent } from "@/components/organisms/ContactContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact / Book a Call",
  description:
    "Book a free strategy call with Premura. No pressure, no contracts — just a conversation about your goals and how a dedicated call center would work for your business.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <HeroSection
        compact
        label="Get in Touch"
        title="Let's Build Your Call Center"
        subtitle="Book a free strategy call. No pressure, no contracts required just to have a conversation. We'll learn about your business, map your territory, and show you exactly how Premura would work for your company."
      />

      <ContactContent />
    </>
  );
}
