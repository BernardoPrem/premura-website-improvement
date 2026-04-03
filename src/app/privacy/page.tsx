import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "Premura's privacy policy — how we collect, use, and protect your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <HeroSection
        compact
        label="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information."
      />

      <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
        <div className="max-w-3xl mx-auto prose prose-navy">
          <p className="text-lg text-navy-600 leading-relaxed">
            This page will contain Premura&apos;s full privacy policy. Please
            contact{" "}
            <a
              href="mailto:info@premura.org"
              className="text-amber-600 hover:text-amber-700 underline"
            >
              info@premura.org
            </a>{" "}
            for any privacy-related inquiries.
          </p>
        </div>
      </section>
    </>
  );
}
