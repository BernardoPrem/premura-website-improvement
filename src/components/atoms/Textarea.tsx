import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full px-4 py-3 rounded-xl border bg-white font-body text-navy-900 placeholder:text-navy-300",
          "focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500",
          "transition-colors duration-200 resize-y min-h-[120px]",
          error ? "border-red-400" : "border-navy-200",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
