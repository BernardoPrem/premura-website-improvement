"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";

export function OurStorySection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-3xl mx-auto"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel className="mb-4">Our Story</SectionLabel>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="space-y-6 text-lg text-navy-700 leading-relaxed"
        >
          <p>
            Premura started because we saw the same problem everywhere in the
            solar and roofing industry: great closers with empty calendars.
            Companies were spending thousands on lead generation services that
            delivered recycled contacts, shared leads, and appointments with
            people who had no idea someone was coming to their house.
          </p>
          <p>
            The alternative — building an in-house call center — was even worse
            for most companies. Hiring and training cold callers, managing dialer
            software, buying data, writing scripts, handling payroll, dealing
            with no-shows and turnover. It&apos;s a full-time operation that
            pulls business owners away from what they do best: closing deals and
            growing their company.
          </p>
          <p>
            We built Premura to be the third option. A dedicated call center
            operation that&apos;s built specifically for your company, managed
            entirely by a professional team, and measured by real results — not
            promises. Your agents, your scripts, your territory. Our
            infrastructure, our management, our accountability.
          </p>
          <p>
            Today, we manage call center campaigns for solar and roofing
            companies across the United States, with a growing team of over 160
            trained agents and a track record of thousands of qualified
            appointments booked.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
