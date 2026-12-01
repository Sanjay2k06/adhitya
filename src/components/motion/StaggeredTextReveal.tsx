"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StaggeredTextRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export function StaggeredTextReveal({
  lines,
  as = "h1",
  className,
  lineClassName,
  delay = 0,
  immediate = false,
}: StaggeredTextRevealProps) {
  const Tag = as;

  return (
    <Tag className={cn(className)}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ opacity: 0, y: "88%" }}
            {...(immediate
              ? { animate: { opacity: 1, y: "0%" } }
              : {
                  whileInView: { opacity: 1, y: "0%" },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: 0.78,
              delay: delay + index * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
