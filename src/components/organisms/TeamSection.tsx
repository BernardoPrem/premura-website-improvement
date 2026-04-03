"use client";

import { motion } from "framer-motion";
import { UserCircle, Headphones, UserSearch, Wrench } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface TeamRole {
  icon: ReactNode;
  title: string;
  description: string;
}

const teamRoles: TeamRole[] = [
  {
    icon: <UserCircle size={28} />,
    title: "Customer Success Manager (CSM)",
    description:
      "Your single point of contact. Runs your onboarding, manages your campaign, delivers weekly check-ins, and makes sure every moving piece is aligned with your goals.",
  },
  {
    icon: <Headphones size={28} />,
    title: "Call Center Manager",
    description:
      "Oversees your agents day-to-day. Monitors live performance, handles coaching, listens to calls, and keeps the dialer running at peak efficiency.",
  },
  {
    icon: <UserSearch size={28} />,
    title: "Hiring Manager",
    description:
      "Recruits and screens every agent candidate. You meet the top picks at the final interview stage so you choose who represents your brand.",
  },
  {
    icon: <Wrench size={28} />,
    title: "Operations & Tech Support",
    description:
      "Handles backend configuration, CRM setup, dialer administration, data sourcing, automation management, and technical issue resolution.",
  },
];

export function TeamSection() {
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
        <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto mb-6">
          <SectionLabel className="mb-4">Your Team</SectionLabel>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-balance leading-tight">
            The Team Behind Your Campaign
          </h2>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-center text-lg text-white/60 max-w-2xl mx-auto mb-14 leading-relaxed"
        >
          Every client gets a full team — not just one account rep. Here&apos;s
          who&apos;s working behind the scenes on your campaign:
        </motion.p>

        {/* Role cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {teamRoles.map((role) => (
            <motion.div
              key={role.title}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-navy-800/50 p-8 md:p-10"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-500/10 text-amber-500 mb-6">
                {role.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">
                {role.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {role.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
