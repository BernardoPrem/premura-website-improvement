"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";

import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  label: string;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    label: "General Questions",
    items: [
      {
        question: "What exactly does Premura do?",
        answer:
          "We build and manage dedicated in-house call centers for solar and roofing companies. Our trained agents call homeowners in your service area, qualify them, and book confirmed appointments directly into your calendar. We handle everything — recruitment, training, scripts, technology, data sourcing, and daily management.",
      },
      {
        question: "How is this different from buying leads?",
        answer:
          "When you buy leads, you get a list of names — often shared with multiple competitors — and you're responsible for chasing them down. With Premura, we don't sell leads at all. We book qualified appointments with homeowners who have agreed to meet your closer at a specific time. Your agents work exclusively for you, and every appointment goes to your calendar only.",
      },
      {
        question: "Are the agents dedicated to my company?",
        answer:
          "Yes. Your agents are recruited, trained, and assigned specifically to your campaign. They learn your brand, your offer, your territory, and your qualification criteria. They do not work on other clients' campaigns simultaneously.",
      },
      {
        question: "How many agents will I have?",
        answer:
          "The number of agents is tailored to your sales capacity and appointment goals. During your strategy call, we'll determine the right number based on how many closers you have, how many appointments per week you need, and the size of your territory.",
      },
      {
        question: "Do I get to choose my agents?",
        answer:
          "Yes. Every agent candidate goes through our multi-stage screening process. At the final interview stage, you meet the top candidates and make the final decision on who represents your company.",
      },
      {
        question: "What happens if an agent isn't performing?",
        answer:
          "We monitor agent performance daily. If an agent is underperforming, they receive immediate coaching from our Call Center Manager. If they don't improve within a short window, they are replaced. We maintain a standard of five qualified appointments per agent per week.",
      },
    ],
  },
  {
    label: "Technology & Access",
    items: [
      {
        question: "What technology do I need?",
        answer:
          "Nothing beyond a computer and an internet connection. We configure and manage all the technology for you — CRM, dialer, calendar integration, and communication tools. You'll receive login credentials and a walkthrough during onboarding.",
      },
      {
        question: "Can I see my agents' calls in real time?",
        answer:
          "Absolutely. You have full access to the dialer dashboard where you can see live agent activity, call volume, connect rates, and individual performance metrics at any time.",
      },
      {
        question: "How do appointments get into my calendar?",
        answer:
          "We integrate your Google Calendar directly with our CRM. When an agent books a qualified appointment, it appears instantly in your calendar with the homeowner's name, phone number, address, and all qualification details. Your closers see exactly who they're meeting and when.",
      },
    ],
  },
  {
    label: "Process & Timeline",
    items: [
      {
        question: "How long does it take to get started?",
        answer:
          "From your strategy call to your first live campaign, the process typically takes one to two weeks. This includes onboarding, technology setup, agent recruitment, training, and launch verification.",
      },
      {
        question: "What if I'm in a very competitive market?",
        answer:
          "Competitive markets are exactly where we provide the most value. Our targeting strategies — gated communities, rural zip codes, bilingual campaigns — are specifically designed to reach homeowners that your competition can't. We'll build a territory plan during your strategy call.",
      },
      {
        question: "Do you work in my state?",
        answer:
          "We serve solar and roofing companies across the United States. During your strategy call, we'll confirm your service area and start building your territory map.",
      },
      {
        question: "What's expected of me after launch?",
        answer:
          "Your primary job is to close deals. We manage the call center operation day-to-day. You'll have a weekly check-in with your Customer Success Manager, access to all dashboards and tools, and the ability to communicate with your agents directly. We also encourage you to share feedback on appointment quality so we can continuously refine targeting and qualification.",
      },
    ],
  },
];

function AccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-navy-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-offwhite transition-colors"
      >
        <span className="font-display font-semibold text-navy-900 text-base md:text-lg leading-snug">
          {item.question}
        </span>
        <ChevronDown
          size={20}
          className={cn(
            "flex-shrink-0 text-amber-500 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
              <p className="text-navy-600 leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQCategoryBlock({ category }: { category: FAQCategory }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className="mb-14 last:mb-0"
    >
      <motion.div variants={fadeUp}>
        <SectionLabel className="mb-6">{category.label}</SectionLabel>
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-3">
        {category.items.map((item) => (
          <AccordionItem key={item.question} item={item} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export function FAQAccordion() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white text-navy-900">
      <div className="max-w-3xl mx-auto">
        {faqCategories.map((category) => (
          <FAQCategoryBlock key={category.label} category={category} />
        ))}
      </div>
    </section>
  );
}
