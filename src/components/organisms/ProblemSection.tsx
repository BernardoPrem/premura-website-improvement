"use client";

import { motion } from "framer-motion";
import { Clock, CloudRain, Flame, Headphones } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface PainPoint {
  icon: ReactNode;
  headline: string;
  description: string;
}

const painPoints: PainPoint[] = [
  {
    icon: <Clock size={28} />,
    headline: "Your closers are sitting around waiting for appointments",
    description:
      "You have a great sales team, but they spend half their time prospecting instead of closing. Their talent is being wasted on cold outreach.",
  },
  {
    icon: <CloudRain size={28} />,
    headline: "Door knocking is inconsistent and burning out your reps",
    description:
      "Some weeks are great, some weeks are empty. You can't build a predictable business on a pipeline that depends on weather, willpower, and shoe leather.",
  },
  {
    icon: <Flame size={28} />,
    headline: "You've tried lead gen companies and got burned",
    description:
      "Shared leads, recycled data, no-shows, and appointments with people who never agreed to meet. You paid for leads that never turned into revenue.",
  },
  {
    icon: <Headphones size={28} />,
    headline: "Hiring and managing your own cold callers is a full-time job",
    description:
      "You tried building it in-house. Hiring, training, managing dialers, buying data, writing scripts — it pulled you away from actually running your business.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-950 text-white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-14">
          <SectionLabel className="mb-4">The Problem</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance">
            Sound Familiar?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {painPoints.map((point) => (
            <motion.div
              key={point.headline}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-navy-900/60 p-8 md:p-10"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 mb-5">
                {point.icon}
              </div>
              <h3 className="text-lg md:text-xl font-display font-semibold leading-snug mb-3">
                {point.headline}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
