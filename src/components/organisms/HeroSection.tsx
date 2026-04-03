"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HeroSectionProps {
  label?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  compact?: boolean;
  className?: string;
}

export function HeroSection({
  label,
  title,
  subtitle,
  children,
  compact = false,
  className,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={containerRef}
      className={cn(
        "relative overflow-hidden bg-navy-900 text-white",
        compact ? "pt-32 pb-16 md:pt-36 md:pb-20" : "pt-36 pb-20 md:pt-44 md:pb-28",
        className
      )}
    >
      {/* Parallax background pattern */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-900" />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-6"
      >
        {label && (
          <motion.div variants={fadeUp}>
            <SectionLabel className="mb-6">{label}</SectionLabel>
          </motion.div>
        )}

        <motion.h1
          variants={fadeUp}
          className={cn(
            "font-display font-bold text-balance leading-[1.1] tracking-tight",
            compact
              ? "text-4xl md:text-5xl max-w-3xl"
              : "text-5xl md:text-6xl lg:text-7xl max-w-4xl"
          )}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {children && (
          <motion.div variants={fadeUp} className="mt-10">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
