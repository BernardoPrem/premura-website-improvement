"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/atoms/SectionLabel";
import { Button } from "@/components/atoms/Button";

import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface CTABannerProps {
  label?: string;
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  variant?: "dark" | "amber";
  className?: string;
}

export function CTABanner({
  label = "Ready to grow?",
  title,
  subtitle,
  ctaText = "Book a Strategy Call",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  variant = "dark",
  className,
}: CTABannerProps) {
  return (
    <section
      className={cn(
        "py-20 md:py-28 px-6",
        variant === "dark" ? "bg-navy-900 text-white" : "bg-amber-500 text-navy-900",
        className
      )}
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel
            className={variant === "amber" ? "!text-navy-900/60" : undefined}
          >
            {label}
          </SectionLabel>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="mt-4 text-3xl md:text-5xl font-display font-bold text-balance leading-tight"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            variants={fadeUp}
            className={cn(
              "mt-4 text-lg max-w-2xl mx-auto",
              variant === "dark" ? "text-white/70" : "text-navy-900/70"
            )}
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            href={ctaHref}
            variant={variant === "dark" ? "primary" : "secondary"}
            size="lg"
            icon={<ArrowRight size={18} />}
          >
            {ctaText}
          </Button>
          {secondaryCtaText && secondaryCtaHref && (
            <Button
              href={secondaryCtaHref}
              variant={variant === "dark" ? "outline" : "ghost"}
              size="lg"
              className={variant === "dark" ? "!border-white/30 !text-white hover:!bg-white/10" : undefined}
            >
              {secondaryCtaText}
            </Button>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
