"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { Button } from "@/components/atoms/Button";

import { fadeUp, staggerContainer } from "@/lib/animations";

interface IndustryAudienceSectionProps {
  label: string;
  body: string;
  ctaText: string;
  ctaHref: string;
}

export function IndustryAudienceSection({
  label,
  body,
  ctaText,
  ctaHref,
}: IndustryAudienceSectionProps) {
  return (
    <section className="py-20 md:py-28 px-6 bg-offwhite text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-3xl mx-auto text-center"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel className="mb-4">{label}</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-balance leading-tight mb-6">
            Who This Is For
          </h2>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-lg text-navy-600 leading-relaxed mb-10"
        >
          {body}
        </motion.p>

        <motion.div variants={fadeUp}>
          <Button href={ctaHref} size="lg" icon={<ArrowRight size={18} />}>
            {ctaText}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
