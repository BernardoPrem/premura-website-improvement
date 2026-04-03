"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface SolutionItem {
  icon: ReactNode;
  title: string;
  description: string;
}

interface IndustrySolutionSectionProps {
  label: string;
  headline: string;
  items: SolutionItem[];
}

export function IndustrySolutionSection({
  label,
  headline,
  items,
}: IndustrySolutionSectionProps) {
  return (
    <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeUp} className="max-w-3xl mb-14">
          <SectionLabel className="mb-4">{label}</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            {headline}
          </h2>
        </motion.div>

        <div className="space-y-6">
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="flex gap-6 rounded-2xl border border-navy-100 bg-offwhite p-6 md:p-8"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mt-1">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-display font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
