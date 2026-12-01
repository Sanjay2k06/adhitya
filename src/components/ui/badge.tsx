import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "dark" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "bg-[#F5EFE3] text-[#20201D] border border-[#E8E0D4]",
    accent: "bg-[#D97732]/12 text-[#A64B27] border border-[#D97732]/30",
    dark: "bg-[#24231F] text-[#FFFFFF] border border-[#24231F]",
    outline: "bg-transparent text-[#69665F] border border-[#E8E0D4]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
