"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TreePine, Languages } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Strategy {
  icon: ReactNode;
  title: string;
  description: string;
}

const strategies: Strategy[] = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Gated Communities",
    description:
      "Door-to-door reps can't get past the gate. We can. Gated communities are full of high-value homeowners who have never been approached about solar or roofing — because nobody could reach them. Until now.",
  },
  {
    icon: <TreePine size={28} />,
    title: "Rural Territories",
    description:
      "Large lots. Long driveways. No foot traffic. Rural zip codes are a dead zone for door knockers, which means these homeowners have rarely — if ever — been approached. For call centers, this is virgin territory with almost zero competition.",
  },
  {
    icon: <Languages size={28} />,
    title: "Spanish-Speaking Households",
    description:
      "Communities with high Hispanic population density are consistently under-targeted by English-only sales teams. If your closers speak Spanish or Portuguese, this becomes a massive competitive edge. We build bilingual campaigns that reach these homeowners directly.",
  },
];

export function CompetitiveAdvantageSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-900 text-white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel className="mb-4">Your Competitive Advantage</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            We Go Where Your Competition Can&apos;t
          </h2>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">
            Our data-driven targeting strategies reach homeowners that
            door-to-door reps and generic lead companies completely miss.
          </p>
        </motion.div>

        {/* Three strategy cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {strategies.map((strategy) => (
            <motion.div
              key={strategy.title}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-navy-800/50 p-8 md:p-10"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-500 mb-6">
                {strategy.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-4">
                {strategy.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {strategy.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
