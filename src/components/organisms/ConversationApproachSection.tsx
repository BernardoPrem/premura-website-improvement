"use client";

import { motion } from "framer-motion";
import { MessageSquare, TrendingUp, ShieldCheck } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";

const highlights = [
  {
    icon: <MessageSquare size={22} />,
    text: "Higher pick-up rates",
  },
  {
    icon: <TrendingUp size={22} />,
    text: "Longer conversations",
  },
  {
    icon: <ShieldCheck size={22} />,
    text: "Better-qualified appointments",
  },
];

export function ConversationApproachSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-offwhite text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div>
            <motion.div variants={fadeUp}>
              <SectionLabel className="mb-4">Our Approach</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
                Cold Calling, Reinvented
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 space-y-6 text-lg text-navy-700 leading-relaxed"
            >
              <p>
                Most call centers pitch solar the same way door knockers do —
                and get the same resistance. Homeowners are tired of hearing
                about solar panels. They hang up in seconds.
              </p>
              <p>
                We take a different approach. Our proprietary scripts are
                designed to open conversations, not trigger objections. Instead
                of leading with a product, we lead with value — energy
                evaluations, utility savings programs, and financial benefits
                that homeowners actually want to hear about.
              </p>
              <p>
                Every client gets to choose their script approach and customize
                it to match their brand and offer. We provide expert guidance on
                what works best for your specific market.
              </p>
            </motion.div>
          </div>

          {/* Right: Result highlights */}
          <motion.div variants={fadeUp} className="lg:mt-20">
            <div className="rounded-2xl border border-navy-100 bg-white p-8 md:p-10">
              <p className="text-lg font-display font-semibold mb-6">
                The result: closers who walk into homes where the homeowner is
                already interested — not defensive.
              </p>

              <div className="space-y-4">
                {highlights.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-4 rounded-xl bg-offwhite p-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="font-medium text-navy-800">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
