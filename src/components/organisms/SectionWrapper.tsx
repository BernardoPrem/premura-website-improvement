"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionVariant = "light" | "dark" | "offwhite";

interface SectionWrapperProps {
  children: ReactNode;
  variant?: SectionVariant;
  className?: string;
  id?: string;
  stagger?: boolean;
}

const variantStyles: Record<SectionVariant, string> = {
  light: "bg-white text-navy-900",
  dark: "bg-navy-900 text-white",
  offwhite: "bg-offwhite text-navy-900",
};

export function SectionWrapper({
  children,
  variant = "offwhite",
  className,
  id,
  stagger = false,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      variants={stagger ? staggerContainer : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={cn(
        "py-20 md:py-28 px-6",
        variantStyles[variant],
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </motion.section>
  );
}
