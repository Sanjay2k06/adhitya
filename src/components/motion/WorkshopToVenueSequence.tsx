"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WORKSHOP_TO_VENUE_STAGES } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function WorkshopToVenueSequence() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-wtv-step]");
          cards.forEach((card, idx) => {
            ScrollTrigger.create({
              trigger: card,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => setActiveIndex(idx),
              onEnterBack: () => setActiveIndex(idx),
            });
          });
        }
      );
    }, container);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left Narrative Steps */}
      <div className="lg:col-span-5 space-y-6">
        {WORKSHOP_TO_VENUE_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.stage}
              type="button"
              data-wtv-step
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "w-full text-left border-l-2 pl-6 py-5 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                isActive
                  ? "border-[#D97732] opacity-100"
                  : "border-[#FFFFFF]/15 opacity-55 hover:opacity-85"
              )}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-2">
                {stage.stage}
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] mb-3">
                {stage.title}
              </h3>
              <p className="text-sm text-[#FFFFFF]/75 leading-relaxed mb-4">
                {stage.description}
              </p>
              <span className="inline-block text-xs font-medium text-[#F5EFE3] border border-[#FFFFFF]/15 px-3 py-1.5 rounded-sm">
                {stage.metric}
              </span>

              {/* Mobile / Tablet inline visual */}
              <div className="mt-5 lg:hidden relative aspect-[4/3] w-full overflow-hidden bg-[#2C2B26]">
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  sizes="100vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Sticky Editorial Frame (Desktop) */}
      <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#FFFFFF]/12 bg-[#2C2B26]">
          {WORKSHOP_TO_VENUE_STAGES.map((stage, idx) => (
            <div
              key={stage.stage}
              className={cn(
                "absolute inset-0 transition-all duration-700 ease-out",
                idx === activeIndex
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-[1.03] pointer-events-none"
              )}
            >
              <Image
                src={stage.image}
                alt={stage.imageAlt}
                fill
                sizes="58vw"
                loading="lazy"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24231F]/90 via-[#24231F]/40 to-transparent p-8">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D97732] font-semibold">
                  {stage.stage}
                </span>
                <p className="text-lg font-medium text-[#FFFFFF] mt-1">
                  {stage.metric}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
