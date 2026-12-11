"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ATL_SERVICES } from "@/lib/homepage-data";
import { cn } from "@/lib/utils";

export function AtlFlexCarousel() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  return (
    <div className="space-y-4">
      {/* Desktop Horizontal Flex Carousel */}
      <div className="hidden lg:flex h-[480px] w-full gap-3">
        {ATL_SERVICES.map((service, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={service.title}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              style={{ flex: isActive ? 3.4 : 1 }}
              className={cn(
                "relative overflow-hidden border transition-[flex,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[#24231F]",
                isActive ? "border-[#D97732]" : "border-[#E8E0D4]"
              )}
            >
              <Link
                href={service.href}
                onClick={(e) => {
                  if (!isActive) {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className="block h-full w-full relative group focus-visible:outline-2 focus-visible:outline-[#D97732]"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  loading="eager"
                  decoding="async"
                  quality={75}
                  className={cn(
                    "object-cover transition-all duration-700 ease-out",
                    isActive
                      ? "scale-100 grayscale-0 brightness-95"
                      : "scale-105 grayscale brightness-65"
                  )}
                />

                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    isActive
                      ? "bg-gradient-to-t from-[#24231F]/90 via-[#24231F]/25 to-transparent"
                      : "bg-[#24231F]/55"
                  )}
                />

                {/* Collapsed Vertical Title (No number badge, larger italic styling) */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-6 flex justify-center px-2">
                    <span className="rotate-180 italic text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-[#FFFFFF]/95 whitespace-nowrap [writing-mode:vertical-rl]">
                      {service.title}
                    </span>
                  </div>
                )}

                {/* Expanded Panel Caption */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4 transition-all duration-500",
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4 pointer-events-none"
                  )}
                >
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-1.5">
                      ATL Advertising
                    </span>
                    <h3 className="font-heading italic text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFFFFF]">
                      {service.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#D97732] text-[#FFFFFF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Vertical Touch Flex Carousel */}
      <div className="flex lg:hidden flex-col gap-3">
        {ATL_SERVICES.map((service, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={service.title}
              className={cn(
                "relative overflow-hidden border bg-[#24231F] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "h-[280px] border-[#D97732]"
                  : "h-[72px] border-[#E8E0D4]"
              )}
            >
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="relative h-full w-full text-left cursor-pointer"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="100vw"
                  loading="eager"
                  decoding="async"
                  quality={75}
                  className={cn(
                    "object-cover transition-all duration-500",
                    isActive ? "grayscale-0 brightness-90" : "grayscale brightness-50"
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#24231F]/90 via-[#24231F]/65 to-[#24231F]/25" />

                <div
                  className={cn(
                    "relative z-10 h-full px-5 flex justify-between",
                    isActive ? "items-end pb-5" : "items-center"
                  )}
                >
                  <div>
                    <h3 className="font-heading italic text-lg sm:text-xl font-bold text-[#FFFFFF]">
                      {service.title}
                    </h3>
                  </div>

                  {isActive && (
                    <Link
                      href={service.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#D97732] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]"
                    >
                      <span>View</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
