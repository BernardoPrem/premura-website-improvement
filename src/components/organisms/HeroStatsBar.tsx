"use client";

import { motion } from "framer-motion";
import { StatNumber } from "@/components/atoms/StatNumber";
import { fadeUp, staggerContainer } from "@/lib/animations";

import { MapPin } from "lucide-react";

const stats = [
  { value: 28, suffix: "+", label: "Active Campaigns" },
  { value: 4800, suffix: "+", label: "Appointments Booked" },
  { value: 168, suffix: "+", label: "Trained Agents" },
] as const;

export function HeroStatsBar() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/10"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={fadeUp}
          className="md:px-8 first:md:pl-0 last:md:pr-0"
        >
          <StatNumber
            value={stat.value}
            suffix={stat.suffix}
            className="text-3xl md:text-4xl text-white"
          />
          <p className="mt-1 text-sm text-white/50 font-mono uppercase tracking-wider">
            {stat.label}
          </p>
        </motion.div>
      ))}

      <motion.div variants={fadeUp} className="md:px-8 last:md:pr-0">
        <div className="flex items-center gap-2 text-3xl md:text-4xl text-white font-mono font-medium">
          <MapPin size={28} className="text-amber-500" />
          U.S.
        </div>
        <p className="mt-1 text-sm text-white/50 font-mono uppercase tracking-wider">
          Serving Companies Nationwide
        </p>
      </motion.div>
    </motion.div>
  );
}
