"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Compass, Factory, Layers, Truck } from "lucide-react";
import { INTEGRATED_MODEL } from "@/lib/data";
import { cn } from "@/lib/utils";

const STAGE_ICONS = [Compass, Layers, Factory, Truck] as const;

export function IntegratedModelSequence() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  // Living chain-of-custody animation stepping smoothly across all 4 divisions
  React.useEffect(() => {
    if (paused) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INTEGRATED_MODEL.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative pt-4"
    >
      {/* Synchronized Top Progress Beam */}
      <div className="hidden lg:block mb-8 h-[2px] w-full bg-[#E8E0D4] overflow-hidden">
        <div
          className="h-full w-full origin-left bg-[#D97732] transition-transform duration-700 ease-out"
          style={{
            transform: `scaleX(${(activeIdx + 1) / INTEGRATED_MODEL.length})`,
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {INTEGRATED_MODEL.map((node, idx) => {
          const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
          const isActive = idx === activeIdx;

          return (
            <motion.div
              key={node.stage}
              onMouseEnter={() => setActiveIdx(idx)}
              initial={{ opacity: 1, y: 0 }}
              animate={{
                opacity: 1,
                y: isActive ? -8 : 0,
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className={cn(
                "bg-[#FFFFFF] border p-7 relative transition-all duration-500 flex flex-col justify-between",
                isActive
                  ? "border-[#D97732] shadow-xl"
                  : "border-[#E8E0D4] shadow-sm"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center border transition-colors duration-300",
                      isActive
                        ? "bg-[#D97732] border-[#D97732] text-[#FFFFFF]"
                        : "bg-[#FFFAF0] border-[#D97732]/40 text-[#D97732]"
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#69665F]">
                    {node.owner}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#20201D] mb-2.5">
                  {node.title}
                </h3>
                <p className="text-sm text-[#69665F] leading-relaxed">
                  {node.summary}
                </p>
              </div>

              {/* Animated Bottom Custody Bar */}
              <div className="mt-6 h-[2px] w-full bg-[#E8E0D4] overflow-hidden">
                <div
                  className={cn(
                    "h-full w-full origin-left bg-[#D97732] transition-transform duration-500",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
