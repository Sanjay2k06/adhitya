import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[136px] w-full rounded-sm border border-[#E8E0D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#20201D] transition-colors duration-200 placeholder:text-[#69665F]/70 focus-visible:border-[#D97732] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D97732] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
