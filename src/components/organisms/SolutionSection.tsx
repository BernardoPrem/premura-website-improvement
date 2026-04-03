"use client";

import { motion } from "framer-motion";
import { Users, CalendarCheck, Settings } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Differentiator {
  icon: ReactNode;
  title: string;
  description: string;
}

const differentiators: Differentiator[] = [
  {
    icon: <Users size={28} />,
    title: "Dedicated — Not Shared",
    description:
      "Your agents only call for you. They learn your brand, your offer, and your territory. This is not a call center that juggles 50 clients on the same dialer.",
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Appointments — Not Leads",
    description:
      "We don't send you a spreadsheet of names. We book real, qualified homeowners into your calendar with a confirmed time slot. Your closers show up and close.",
  },
  {
    icon: <Settings size={28} />,
    title: "Fully Managed — Not DIY",
    description:
      "We handle recruitment, training, scripts, dialer technology, data sourcing, performance management, and ongoing optimization. You focus on selling.",
  },
];

export function SolutionSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="max-w-3xl mb-14">
          <SectionLabel className="mb-4">The Solution</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            We Don&apos;t Sell You Leads. We Build You a Call Center.
          </h2>
        </motion.div>

        {/* Body copy */}
        <motion.div
          variants={fadeUp}
          className="max-w-3xl space-y-6 text-lg text-navy-700 leading-relaxed mb-20"
        >
          <p>
            Premura builds a dedicated, in-house call center for your company.
            Not shared. Not outsourced to a random overseas team. Your agents,
            your scripts, your territory — managed entirely by us.
          </p>
          <p>
            Our trained agents call homeowners in your service area every single
            day, qualify them against your specific criteria, and book confirmed
            appointments directly into your calendar. Your closers open their
            schedule each morning and see exactly who they&apos;re meeting that
            day.
          </p>
          <p>
            You get full transparency. You can see every call being made, every
            agent&apos;s performance, and every appointment booked — in real
            time. No black boxes. No guesswork.
          </p>
        </motion.div>

        {/* Three differentiator cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {differentiators.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="rounded-2xl border border-navy-100 bg-offwhite p-8 md:p-10"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-600 mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">
                {item.title}
              </h3>
              <p className="text-navy-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
