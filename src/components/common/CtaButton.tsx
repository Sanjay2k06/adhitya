import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}

export function CtaLink({
  href,
  children,
  variant = "default",
  size = "lg",
  className,
}: CtaLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      <Link href={href}>
        <span>{children}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      </Link>
    </Button>
  );
}
