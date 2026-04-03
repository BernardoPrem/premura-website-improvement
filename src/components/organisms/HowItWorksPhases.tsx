"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Settings,
  UserSearch,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface PhaseItem {
  label: string;
  text: string;
}

interface Phase {
  number: string;
  icon: ReactNode;
  title: string;
  whatHappens: string;
  subsectionTitle: string;
  items: PhaseItem[];
  closing?: string;
}

const phases: Phase[] = [
  {
    number: "01",
    icon: <Phone size={24} />,
    title: "Strategy Call",
    whatHappens:
      "We start with a one-on-one strategy call to understand your business. This isn't a generic sales pitch — it's a working session where we map out exactly how your call center will operate.",
    subsectionTitle: "What We Cover",
    items: [
      {
        label: "Your market",
        text: "Where are you operating? Which zip codes? How competitive is your territory?",
      },
      {
        label: "Your sales team",
        text: "How many closers do you have? What languages do they speak? What's their availability?",
      },
      {
        label: "Your offer",
        text: "What product or service are your closers selling? What makes your offer unique?",
      },
      {
        label: "Your goals",
        text: "How many appointments per week do you need? What does your ideal customer look like?",
      },
    ],
    closing:
      "By the end of this call, you'll have a clear picture of how many agents your campaign needs, which territories to target first, and what your expected appointment flow will look like.",
  },
  {
    number: "02",
    icon: <Settings size={24} />,
    title: "Onboarding",
    whatHappens:
      "Once you're in, we move fast. Within 24 to 48 hours of signing, you'll have a full onboarding call with your dedicated Customer Success Manager. This is where we configure everything.",
    subsectionTitle: "What Gets Set Up",
    items: [
      {
        label: "Your CRM",
        text: "We configure GoHighLevel as your appointment hub. Every booking, every lead, and every detail lives here — accessible to you 24/7.",
      },
      {
        label: "Your calendar",
        text: "We link your Google Calendar directly. Appointments are booked in real time with no manual entry.",
      },
      {
        label: "Your communication channel",
        text: "We set up a dedicated workspace where you can communicate directly with your agents and our team.",
      },
      {
        label: "Your scripts",
        text: "We walk you through multiple proven call scripts and help you choose the approach that fits your market best.",
      },
      {
        label: "Your targeting",
        text: "We identify the highest-opportunity zip codes and homeowner segments in your service area.",
      },
    ],
  },
  {
    number: "03",
    icon: <UserSearch size={24} />,
    title: "Agent Recruitment & Training",
    whatHappens:
      "While your tech stack is being built, our hiring team is recruiting agents specifically for your campaign. This is not a pool of generic callers — these are people trained on your offer, your market, and your brand.",
    subsectionTitle: "How Hiring Works",
    items: [
      {
        label: "Screening",
        text: "Every candidate goes through a multi-stage screening process. At the final stage, you meet the top candidates and choose who will represent your company. You have the final say on who dials for you.",
      },
      {
        label: "Training",
        text: "Selected agents are trained on your specific call script, qualification criteria, appointment booking process, and objection handling. They practice with recorded simulations and live coaching before they ever make a call for your campaign.",
      },
    ],
  },
  {
    number: "04",
    icon: <Rocket size={24} />,
    title: "Launch",
    whatHappens:
      "Before your first agent makes a single call, we run a comprehensive launch verification. Your Customer Success Manager walks through every system — CRM, calendar, automations, scripts, and agent assignments — to make sure everything is perfect.",
    subsectionTitle: "What Happens Next",
    items: [
      {
        label: "Go live",
        text: "Once verified, your campaign goes live. Agents start dialing and qualified appointments start appearing in your calendar.",
      },
    ],
  },
  {
    number: "05",
    icon: <TrendingUp size={24} />,
    title: "Ongoing Management & Optimization",
    whatHappens:
      "This is where most call center services fall apart — and where Premura is built to excel. We don't launch and disappear.",
    subsectionTitle: "What We Do Every Day",
    items: [
      {
        label: "Daily monitoring",
        text: "Your Call Center Manager watches agent performance in real time, every day.",
      },
      {
        label: "Weekly check-ins",
        text: "Your CSM connects with you every week to review results, discuss feedback, and adjust strategy.",
      },
      {
        label: "Agent accountability",
        text: "Underperforming agents are coached immediately. If they don't improve, they're replaced. We maintain a standard of five qualified appointments per agent per week.",
      },
      {
        label: "Script optimization",
        text: "If market conditions change or response rates shift, we adjust the approach.",
      },
      {
        label: "Data refreshes",
        text: "We continuously source fresh, targeted homeowner data for your territory so your agents are always calling relevant prospects.",
      },
    ],
  },
];

function PhaseCard({ phase, index }: { phase: Phase; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className={`py-16 md:py-20 px-6 ${isEven ? "bg-white" : "bg-offwhite"}`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Phase header */}
        <motion.div variants={fadeUp} className="flex items-start gap-5 mb-8">
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="text-sm font-mono font-medium text-amber-600 bg-amber-500/10 px-3 py-1.5 rounded-lg">
              {phase.number}
            </span>
            <div className="text-navy-400">{phase.icon}</div>
          </div>
          <h2 className="text-2xl md:text-4xl font-display font-bold leading-tight">
            {phase.title}
          </h2>
        </motion.div>

        {/* What Happens */}
        <motion.div variants={fadeUp} className="mb-10">
          <h3 className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-amber-500 mb-3">
            What Happens
          </h3>
          <p className="text-lg text-navy-700 leading-relaxed">
            {phase.whatHappens}
          </p>
        </motion.div>

        {/* Subsection items */}
        <motion.div variants={fadeUp}>
          <h3 className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-amber-500 mb-5">
            {phase.subsectionTitle}
          </h3>
          <div className="space-y-4">
            {phase.items.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-navy-100 bg-white p-5 md:p-6"
              >
                <span className="font-display font-semibold text-navy-900">
                  {item.label}:
                </span>{" "}
                <span className="text-navy-600 leading-relaxed">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Closing paragraph */}
        {phase.closing && (
          <motion.div
            variants={fadeUp}
            className="mt-8 p-6 rounded-xl bg-navy-900 text-white"
          >
            <p className="text-white/80 leading-relaxed">{phase.closing}</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function HowItWorksPhases() {
  return (
    <div>
      {phases.map((phase, i) => (
        <PhaseCard key={phase.number} phase={phase} index={i} />
      ))}
    </div>
  );
}
