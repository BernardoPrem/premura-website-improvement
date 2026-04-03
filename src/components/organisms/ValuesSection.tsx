"use client";

import { motion } from "framer-motion";
import { Eye, CalendarCheck, Users, MessageSquareMore } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Value {
  icon: ReactNode;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    icon: <Eye size={28} />,
    title: "Transparency Over Everything",
    description:
      "You see every call, every stat, and every agent's performance. No black boxes. No monthly reports that hide the truth. Real-time access, always.",
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Appointments, Not Excuses",
    description:
      "We don't sell leads. We book qualified appointments. If performance drops, we fix it the same day — not the same quarter.",
  },
  {
    icon: <Users size={28} />,
    title: "Your Call Center, Not Ours",
    description:
      "This is not a shared call floor. Your agents work exclusively on your campaign. They know your brand, your offer, and your territory.",
  },
  {
    icon: <MessageSquareMore size={28} />,
    title: "Proactive Communication",
    description:
      "Silence is the enemy. Every client has a dedicated success manager who reaches out before problems become crises. You'll never have to chase us for an update.",
  },
];

export function ValuesSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-offwhite text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-14">
          <SectionLabel className="mb-4">What We Believe</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            Our Values
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              className="rounded-2xl border border-navy-100 bg-white p-8 md:p-10"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-600 mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">
                {value.title}
              </h3>
              <p className="text-navy-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
