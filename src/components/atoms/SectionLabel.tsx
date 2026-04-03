import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-mono font-medium uppercase tracking-[0.2em] text-amber-500",
        className
      )}
    >
      {children}
    </span>
  );
}
