"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";

interface IndustryProblemSectionProps {
  label: string;
  paragraphs: string[];
}

export function IndustryProblemSection({
  label,
  paragraphs,
}: IndustryProblemSectionProps) {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-950 text-white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-3xl mx-auto"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel className="mb-4">{label}</SectionLabel>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="space-y-6 text-lg text-white/70 leading-relaxed"
        >
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
