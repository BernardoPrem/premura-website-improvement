import { Metadata } from "next";
import { HeroSection } from "@/components/organisms/HeroSection";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description: "Premura's terms of service — the terms and conditions governing your use of our services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <HeroSection
        compact
        label="Legal"
        title="Terms of Service"
        subtitle="The terms and conditions governing your use of our services."
      />

      <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
        <div className="max-w-3xl mx-auto prose prose-navy">
          <p className="text-lg text-navy-600 leading-relaxed">
            This page will contain Premura&apos;s full terms of service. Please
            contact{" "}
            <a
              href="mailto:info@premura.org"
              className="text-amber-600 hover:text-amber-700 underline"
            >
              info@premura.org
            </a>{" "}
            for any legal inquiries.
          </p>
        </div>
      </section>
    </>
  );
}
