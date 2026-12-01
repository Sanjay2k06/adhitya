"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalProcessTimeline() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!section || !track || !progress) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(600, getDistance() + 240)}`,
              pin: true,
              scrub: 0.85,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          gsap.fromTo(
            progress,
            { scaleX: 0.15 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${Math.max(600, getDistance() + 240)}`,
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      );
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#24231F] text-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#FFFFFF]/12 pb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Production Architecture
            </p>
            <h2 className="editorial-h2 text-[#FFFFFF] max-w-2xl">
              From Survey to Venue Handover in Four Disciplined Stages
            </h2>
          </div>
          <p className="text-sm text-[#FFFFFF]/70 max-w-md leading-relaxed">
            Every structural drawing, material finish, and lighting rig moves
            through one integrated production schedule.
          </p>
        </div>

        {/* Progress Track (Desktop scroll-linked) */}
        <div className="hidden lg:block mt-8 h-[2px] w-full bg-[#FFFFFF]/12 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#D97732]"
            style={{ transform: "scaleX(1)" }}
          />
        </div>

        {/* Horizontal Track on Desktop, Clean Grid on Tablet/Mobile */}
        <div className="mt-12 lg:overflow-hidden">
          <div
            ref={trackRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 lg:gap-8"
          >
            {PROCESS_STEPS.map((item) => (
              <article
                key={item.step}
                className="lg:w-[440px] lg:shrink-0 border border-[#FFFFFF]/12 bg-[#2C2B26] p-8 flex flex-col justify-between min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 pb-5 mb-6">
                    <span className="font-heading text-3xl font-bold text-[#D97732]">
                      {item.step}
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#FFFFFF]/65">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#FFFFFF] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#FFFFFF]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#FFFFFF]/10">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#FFFFFF]/50 mb-1">
                    Stage Output
                  </span>
                  <span className="text-sm font-medium text-[#F5EFE3]">
                    {item.deliverable}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
