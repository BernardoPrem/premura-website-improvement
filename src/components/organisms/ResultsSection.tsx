"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  BarChart3,
  UserCheck,
  Activity,
} from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { StatNumber } from "@/components/atoms/StatNumber";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Metric {
  icon: ReactNode;
  stat: string;
  label: string;
  hasAnimatedNumber?: boolean;
  animatedValue?: number;
  animatedSuffix?: string;
}

const metrics: Metric[] = [
  {
    icon: <CalendarCheck size={24} />,
    stat: "5+",
    label: "Qualified Appointments Per Agent Per Week",
    hasAnimatedNumber: true,
    animatedValue: 5,
    animatedSuffix: "+",
  },
  {
    icon: <BarChart3 size={24} />,
    stat: "Real-Time",
    label: "Performance Dashboards for Every Client",
  },
  {
    icon: <UserCheck size={24} />,
    stat: "Trained & Tested",
    label: "Agents Replaced Until They Perform",
  },
  {
    icon: <Activity size={24} />,
    stat: "Daily",
    label: "Campaign Monitoring — Not Monthly Reports",
  },
];

export function ResultsSection() {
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
        <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-8">
          <SectionLabel className="mb-4">Results</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            Built for Performance. Measured Every Day.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-lg text-navy-600 leading-relaxed">
            Every campaign is tracked against clear KPIs. We don&apos;t hide
            behind vanity metrics — we measure what actually matters to your
            business: appointments booked, show rates, and the quality of every
            conversation.
          </p>
          <p className="mt-4 text-lg text-navy-600 leading-relaxed">
            Our agents are held to a minimum standard of one qualified
            appointment per working day. Campaigns that exceed this target are
            common. Campaigns that fall short get immediate attention — agents
            are coached, retrained, or replaced until performance meets the
            standard.
          </p>
        </motion.div>

        {/* Metric cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={fadeUp}
              className="rounded-2xl border border-navy-100 bg-offwhite p-8 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 mb-5">
                {metric.icon}
              </div>

              {metric.hasAnimatedNumber ? (
                <StatNumber
                  value={metric.animatedValue!}
                  suffix={metric.animatedSuffix}
                  className="text-3xl md:text-4xl text-navy-900 mb-2"
                />
              ) : (
                <div className="text-2xl md:text-3xl font-mono font-medium text-navy-900 mb-2">
                  {metric.stat}
                </div>
              )}

              <p className="text-sm text-navy-500 font-medium leading-snug">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Testimonial placeholder */}
        <motion.div
          variants={fadeUp}
          className="mt-16 rounded-2xl border border-dashed border-navy-200 bg-offwhite p-10 text-center"
        >
          <p className="text-navy-400 italic">
            Client testimonials coming soon — real names, real companies, real
            results.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
