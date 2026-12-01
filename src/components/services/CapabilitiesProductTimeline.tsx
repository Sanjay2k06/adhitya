"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Compass,
  Globe2,
  Hammer,
  PenTool,
  Printer,
  Wrench,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_CAPABILITIES = [
  { label: "Strategic Planning", icon: Compass },
  { label: "Creative & Design", icon: PenTool },
  { label: "Production", icon: Printer },
  { label: "Fabrication", icon: Hammer },
  { label: "Installation", icon: Wrench },
  { label: "Pan-India Execution", icon: Globe2 },
];

export function CapabilitiesProductTimeline() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const line = lineRef.current;
    if (!section || !track || !line) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-pt-milestone]");
        const getScrollDist = () =>
          Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(720, getScrollDist() + 340)}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: () => -getScrollDist(), ease: "none" }, 0).fromTo(
          line,
          { scaleX: 0.14 },
          { scaleX: 1, ease: "none" },
          0
        );

        // GSAP milestone reveal animation as section enters across all viewports
        gsap.fromTo(
          cards,
          { opacity: 0.45, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5EFE3] pt-24 pb-20 lg:pt-28 lg:pb-24 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732]">
            FROM VISIBILITY TO EXPERIENCE
          </p>
        </div>

        {/* Connecting Milestone Progress Beam */}
        <div className="relative mb-6 sm:mb-8 h-[2px] w-full bg-[#E8E0D4] overflow-hidden">
          <div
            ref={lineRef}
            className="h-full w-full origin-left bg-[#D97732]"
            style={{ transform: "scaleX(0.14)" }}
          />
        </div>

        {/* Full Horizontal Scroll Timeline across Mobile, Tablet & Desktop */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-5 lg:gap-7"
          >
            {TIMELINE_CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.label}
                  data-pt-milestone
                  className="w-[78vw] max-w-[300px] sm:w-[320px] shrink-0 bg-[#FFFFFF] border border-[#E8E0D4] p-7 sm:p-8 flex flex-col justify-between gap-10 transition-colors duration-300 hover:border-[#D97732]"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FFFAF0] border border-[#E8E0D4] text-[#D97732]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D97732]" />
                  </div>

                  <div>
                    <div className="mb-2 h-[1px] w-10 bg-[#E8E0D4]" />
                    <h2 className="font-heading text-xl font-semibold text-[#20201D] leading-snug">
                      {item.label}
                    </h2>
                    <span className="mt-2 block text-[11px] uppercase tracking-[0.16em] text-[#69665F]">
                      Milestone {idx + 1} of {TIMELINE_CAPABILITIES.length}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
