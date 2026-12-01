"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MILESTONES } from "@/lib/data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function AboutMilestonesScroll() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-milestone-card]");
      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#24231F] text-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT FIXED / STICKY HEADER */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
              Company Milestones
            </p>
            <h2 className="editorial-h2 text-[#FFFFFF]">
              Over a Decade of Building Iconic Physical Presence.
            </h2>

            {/* Synchronized Scroll Indicator */}
            <div className="pt-4 flex items-center gap-3">
              {MILESTONES.map((milestone, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={milestone.year}
                    className="flex items-center gap-2"
                  >
                    <span
                      className={cn(
                        "text-xs font-bold tracking-[0.16em] transition-colors duration-300",
                        isActive ? "text-[#D97732]" : "text-[#FFFFFF]/40"
                      )}
                    >
                      {milestone.year}
                    </span>
                    {idx < MILESTONES.length - 1 && (
                      <span
                        className={cn(
                          "h-[1px] w-6 transition-colors duration-300",
                          idx < activeIdx ? "bg-[#D97732]" : "bg-[#FFFFFF]/15"
                        )}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SCROLLING MILESTONE CARDS */}
          <div className="lg:col-span-7 space-y-8">
            {MILESTONES.map((milestone, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={milestone.year}
                  data-milestone-card
                  className={cn(
                    "border p-8 sm:p-10 transition-all duration-500",
                    isActive
                      ? "border-[#D97732] bg-[#2C2B26] opacity-100 shadow-lg"
                      : "border-[#FFFFFF]/12 bg-[#2C2B26]/55 opacity-75"
                  )}
                >
                  <span className="inline-block font-heading text-4xl sm:text-5xl font-bold text-[#D97732] mb-4">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] mb-3">
                    {milestone.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#FFFFFF]/75 leading-relaxed">
                    {milestone.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
