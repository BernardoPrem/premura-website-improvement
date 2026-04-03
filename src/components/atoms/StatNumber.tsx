"use client";

import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";

interface StatNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function StatNumber({
  value,
  prefix = "",
  suffix = "",
  className,
}: StatNumberProps) {
  const { ref, isInView } = useInView(0.3);
  const count = useAnimatedCounter(value, isInView);

  return (
    <div ref={ref} className={cn("font-mono font-medium tabular-nums", className)}>
      {prefix}
      {formatNumber(count)}
      {suffix}
    </div>
  );
}
