import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-surface-900/90 p-6 shadow-card transition duration-200 hover:border-primary/25 hover:shadow-glow",
        className,
      )}
      {...props}
    />
  );
}
