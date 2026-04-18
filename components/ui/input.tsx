import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground outline-none placeholder:text-slate-500 transition focus:border-primary/70 focus:ring-2 focus:ring-primary/25",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
