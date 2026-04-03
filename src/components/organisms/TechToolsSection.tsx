"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Phone,
  MessageCircle,
  CalendarDays,
  User,
  History,
  Bell,
  Activity,
  BarChart3,
  Users,
  Hash,
  BellRing,
} from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import type { ReactNode } from "react";

interface ToolFeature {
  icon: ReactNode;
  label: string;
  text: string;
}

interface Tool {
  number: string;
  icon: ReactNode;
  name: string;
  subtitle: string;
  whatItDoes: string;
  sectionLabel: string;
  features: ToolFeature[];
  note?: string;
}

const tools: Tool[] = [
  {
    number: "01",
    icon: <LayoutDashboard size={24} />,
    name: "Your CRM — GoHighLevel",
    subtitle: "Your command center",
    whatItDoes:
      "GoHighLevel is your command center. Every lead, every appointment, every interaction lives here. It's where you see your entire pipeline at a glance and where your closers go to prepare for their next meeting.",
    sectionLabel: "What You See",
    features: [
      {
        icon: <User size={20} />,
        label: "Appointment details",
        text: "Name, phone, address, qualification notes, and booking time for every appointment.",
      },
      {
        icon: <History size={20} />,
        label: "Lead history",
        text: "Full timeline of every interaction — from the first call to the booked appointment.",
      },
      {
        icon: <Bell size={20} />,
        label: "Automated notifications",
        text: "Instant alerts when a new appointment is booked so your closers can prepare immediately.",
      },
    ],
    note: "Screenshot of the GHL dashboard coming soon.",
  },
  {
    number: "02",
    icon: <Phone size={24} />,
    name: "Your Dialer Dashboard — ReadyMode",
    subtitle: "The engine that powers your call center",
    whatItDoes:
      "ReadyMode is the engine that powers your call center. It's a professional-grade predictive dialer that maximizes the number of live conversations your agents have per hour.",
    sectionLabel: "What You See",
    features: [
      {
        icon: <Activity size={20} />,
        label: "Live agent activity",
        text: "See exactly how many agents are on the phone, in wrap-up, or waiting for the next call — right now.",
      },
      {
        icon: <BarChart3 size={20} />,
        label: "Call volume and connect rates",
        text: "Track how many calls are going out and how many homeowners are picking up.",
      },
      {
        icon: <Users size={20} />,
        label: "Individual agent stats",
        text: "Compare performance across your agents and identify your top performers.",
      },
    ],
    note: "Screenshot of the ReadyMode dashboard coming soon.",
  },
  {
    number: "03",
    icon: <MessageCircle size={24} />,
    name: "Direct Agent Communication",
    subtitle: "Talk to your team directly",
    whatItDoes:
      "You have a direct communication channel with your agents. This isn't a request-through-support system — you can message your agents directly, send them feedback on calls, share training recordings, and give them real-time instruction.",
    sectionLabel: "What You See",
    features: [
      {
        icon: <Hash size={20} />,
        label: "Dedicated workspace",
        text: "A private channel for your campaign where you, your agents, and the Premura management team can communicate.",
      },
      {
        icon: <BellRing size={20} />,
        label: "Instant notifications",
        text: "Real-time alerts when appointments are booked, with all qualifying details visible to the whole team.",
      },
    ],
  },
  {
    number: "04",
    icon: <CalendarDays size={24} />,
    name: "Calendar Integration",
    subtitle: "Appointments appear automatically",
    whatItDoes:
      "Your Google Calendar is linked directly to the booking system. When an agent books an appointment, it appears in your calendar immediately — with all the details your closers need.",
    sectionLabel: "How It Works",
    features: [
      {
        icon: <CalendarDays size={20} />,
        label: "Automatic sync",
        text: "Your calendar availability is synced automatically. Agents can only book into open slots. No double-bookings. No manual data entry. No phone tag to confirm times.",
      },
    ],
  },
];

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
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
        {/* Tool header */}
        <motion.div variants={fadeUp} className="flex items-start gap-5 mb-6">
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="text-sm font-mono font-medium text-amber-600 bg-amber-500/10 px-3 py-1.5 rounded-lg">
              {tool.number}
            </span>
            <div className="text-navy-400">{tool.icon}</div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight">
              {tool.name}
            </h2>
            <p className="text-navy-500 text-sm mt-1">{tool.subtitle}</p>
          </div>
        </motion.div>

        {/* What It Does */}
        <motion.p
          variants={fadeUp}
          className="text-lg text-navy-700 leading-relaxed mb-10"
        >
          {tool.whatItDoes}
        </motion.p>

        {/* Features */}
        <motion.div variants={fadeUp}>
          <h3 className="text-xs font-mono font-medium uppercase tracking-[0.2em] text-amber-500 mb-5">
            {tool.sectionLabel}
          </h3>
          <div className="space-y-4">
            {tool.features.map((feature) => (
              <div
                key={feature.label}
                className="flex gap-4 rounded-xl border border-navy-100 bg-white p-5 md:p-6"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center mt-0.5">
                  {feature.icon}
                </div>
                <div>
                  <span className="font-display font-semibold text-navy-900">
                    {feature.label}:
                  </span>{" "}
                  <span className="text-navy-600 leading-relaxed">
                    {feature.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Screenshot placeholder */}
        {tool.note && (
          <motion.div
            variants={fadeUp}
            className="mt-8 rounded-xl border border-dashed border-navy-200 bg-offwhite p-6 text-center"
          >
            <p className="text-navy-400 text-sm italic">{tool.note}</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function TechToolsSection() {
  return (
    <div>
      {tools.map((tool, i) => (
        <ToolCard key={tool.number} tool={tool} index={i} />
      ))}
    </div>
  );
}
