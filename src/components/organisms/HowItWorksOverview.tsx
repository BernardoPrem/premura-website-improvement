"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Wrench, Rocket, TrendingUp } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { Button } from "@/components/atoms/Button";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface Step {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    icon: <Phone size={24} />,
    title: "Strategy Call",
    description:
      "We learn about your business, your market, your sales team, and your goals. We map your service area and identify the best targeting strategies for your territory.",
  },
  {
    number: "02",
    icon: <Wrench size={24} />,
    title: "We Build Your Campaign",
    description:
      "We recruit and train dedicated agents for your account, develop customized call scripts, source targeted homeowner data for your zip codes, and configure your entire tech stack — CRM, dialer, calendar, and communication channels.",
  },
  {
    number: "03",
    icon: <Rocket size={24} />,
    title: "Your Call Center Goes Live",
    description:
      "Agents start dialing. Qualified homeowners are booked directly into your calendar. You get real-time visibility into every call, every agent, and every appointment.",
  },
  {
    number: "04",
    icon: <TrendingUp size={24} />,
    title: "Ongoing Optimization",
    description:
      "We don't launch and disappear. Your dedicated team monitors performance daily, replaces underperforming agents, refines scripts, adjusts targeting, and keeps your pipeline full.",
  },
];

export function HowItWorksOverview() {
  return (
    <section className="py-20 md:py-28 px-6 bg-offwhite text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center mb-16">
          <SectionLabel className="mb-4">How It Works</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            From Signup to Appointments in Your Calendar
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              className="relative"
            >
              {/* Connector line (desktop only, not on last item) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(50%+32px)] w-[calc(100%-32px)] h-px bg-navy-200" />
              )}

              <div className="relative rounded-2xl border border-navy-100 bg-white p-8 h-full flex flex-col">
                {/* Step number + icon row */}
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-sm font-mono font-medium text-amber-600 bg-amber-500/10 px-3 py-1 rounded-lg">
                    {step.number}
                  </span>
                  <div className="text-navy-400">{step.icon}</div>
                </div>

                <h3 className="text-lg font-display font-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-navy-600 leading-relaxed text-sm flex-1">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href="/contact" size="lg" icon={<ArrowRight size={18} />}>
            Book a Strategy Call
          </Button>
          <Button href="/how-it-works" variant="secondary" size="lg">
            See the Full Process
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
