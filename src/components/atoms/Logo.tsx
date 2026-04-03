import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className }: LogoProps) {
  const textColor = variant === "dark" ? "text-navy-900" : "text-white";
  const accentColor = "text-amber-500";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        className={cn("flex-shrink-0", accentColor)}
      >
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M8 16L14 10L20 16L14 22Z"
          fill={variant === "dark" ? "#0D1B2A" : "#FFFFFF"}
        />
        <path
          d="M14 16L20 10L26 16L20 22Z"
          fill={variant === "dark" ? "#0D1B2A" : "#FFFFFF"}
          opacity="0.6"
        />
      </svg>
      <span
        className={cn(
          "text-xl font-display font-bold tracking-tight",
          textColor
        )}
      >
        Premura
      </span>
    </div>
  );
}
