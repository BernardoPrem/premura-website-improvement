import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "default" | "success" | "amber";

const variantStyles: Record<Variant, string> = {
  default: "bg-navy-100 text-navy-900",
  success: "bg-green-100 text-green-800",
  amber: "bg-amber-100 text-amber-800",
};

interface BadgeProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium font-mono",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
