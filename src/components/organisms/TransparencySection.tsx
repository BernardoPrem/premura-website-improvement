"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Radio,
  MessageCircle,
  CalendarDays,
} from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <LayoutDashboard size={24} />,
    title: "Your CRM Dashboard",
    description:
      "See every appointment, every lead, and every detail about your pipeline. Appointments are booked directly into your system with full contact information and qualification notes.",
  },
  {
    icon: <Radio size={24} />,
    title: "Real-Time Dialer Access",
    description:
      "Watch your agents work in real time. See how many calls are being made, connect rates, conversion rates, and individual agent performance — whenever you want.",
  },
  {
    icon: <MessageCircle size={24} />,
    title: "Direct Agent Communication",
    description:
      "You have a direct line to your agents. Send feedback, training materials, or instructions. Your agents are required to be responsive during work hours.",
  },
  {
    icon: <CalendarDays size={24} />,
    title: "Calendar Integration",
    description:
      "Appointments are booked directly into your Google Calendar. Your closers see exactly who they're meeting, when, and all the qualification details — no manual entry, no spreadsheets.",
  },
];

export function TransparencySection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-navy-950 text-white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel className="mb-4">Full Transparency</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            See Everything. Control Everything.
          </h2>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">
            You will never wonder what&apos;s happening with your campaign.
            Every client gets full access to the tools and dashboards that power
            their call center.
          </p>
        </motion.div>

        {/* Feature cards in 2x2 grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              className="group rounded-2xl border border-white/10 bg-navy-900/60 p-8 md:p-10 hover:border-amber-500/30 transition-colors duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 mb-5 group-hover:bg-amber-500/20 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
