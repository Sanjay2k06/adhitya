"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

const SCATTER_POSES = [
  { rotate: -3.2, y: 12 },
  { rotate: 2.6, y: -14 },
  { rotate: -2.1, y: 18 },
  { rotate: 3.1, y: -8 },
  { rotate: -2.8, y: 14 },
  { rotate: 2.2, y: -12 },
] as const;

export function HowWeWorkSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4] overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-[0.16em] text-[#D97732] mb-3">
              HOW WE WORK
            </p>
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Ideas to impact. In six thoughtful steps."
              lines={["Ideas to impact.", "In six thoughtful steps."]}
              className="editorial-h2 text-[#20201D]"
            />
          </div>

          <CtaLink href="/process" variant="outline">
            Explore Our Process
          </CtaLink>
        </div>

        {/* Scattered Editorial Step Cards Grid (Always 100% visible, spring settle on hover/scroll) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9 py-4">
          {HOW_WE_WORK_STEPS.map((step, idx) => {
            const pose = SCATTER_POSES[idx % SCATTER_POSES.length];
            const isActive = idx === activeIndex;

            return (
              <motion.article
                key={step.number}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                initial={{
                  opacity: 1,
                  rotate: pose.rotate,
                  y: pose.y,
                }}
                whileInView={{
                  opacity: 1,
                  rotate: pose.rotate * 0.65,
                  y: pose.y * 0.65,
                }}
                whileHover={{
                  rotate: 0,
                  y: -10,
                  scale: 1.03,
                }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 20,
                }}
                className={cn(
                  "relative border p-7 sm:p-8 transition-colors duration-300 cursor-pointer will-change-transform",
                  isActive
                    ? "bg-[#FFFFFF] border-[#D97732] shadow-xl z-10"
                    : "bg-[#F5EFE3]/85 border-[#E8E0D4] shadow-md hover:bg-[#FFFFFF] hover:border-[#D97732]"
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={cn(
                      "font-heading text-sm font-bold uppercase tracking-[0.18em]",
                      isActive ? "text-[#D97732]" : "text-[#69665F]"
                    )}
                  >
                    {step.number}
                  </span>
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      isActive ? "bg-[#D97732]" : "bg-[#E8E0D4]"
                    )}
                  />
                </div>

                <h3 className="font-heading text-xl font-bold text-[#20201D] mb-2.5 leading-snug">
                  {step.title}
                </h3>

                <p className="text-sm text-[#69665F] leading-relaxed">
                  {step.shortNote}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
