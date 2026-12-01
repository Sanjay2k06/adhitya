import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97732] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#D97732] text-[#FFFFFF] hover:bg-[#A64B27] active:bg-[#A64B27] shadow-none",
        dark:
          "bg-[#20201D] text-[#FFFFFF] hover:bg-[#D97732] active:bg-[#A64B27]",
        outline:
          "border border-[#20201D]/25 bg-transparent text-[#20201D] hover:border-[#D97732] hover:text-[#A64B27]",
        outlineLight:
          "border border-[#FFFFFF]/35 bg-transparent text-[#FFFFFF] hover:border-[#D97732] hover:bg-[#D97732] hover:text-[#FFFFFF]",
        ghost:
          "bg-transparent text-[#20201D] hover:bg-[#F5EFE3] hover:text-[#A64B27]",
        link:
          "bg-transparent p-0 text-[#20201D] underline-offset-4 hover:text-[#D97732]",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
