"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { HOME_CAPABILITIES } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";

gsap.registerPlugin(ScrollTrigger);

export function CapabilitiesScrollStack() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.93 - (cards.length - 1 - idx) * 0.01,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 75%",
            end: "top 22%",
            scrub: 0.6,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              OUR CAPABILITIES
            </p>
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="ONE PARTNER. EVERY SURFACE."
              lines={["ONE PARTNER.", "EVERY SURFACE."]}
              className="editorial-h2 text-[#20201D]"
            />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#69665F]">
            Scroll through capabilities 01 — 04
          </p>
        </div>

        {/* Scroll Stack Cards */}
        <div ref={containerRef} className="space-y-8 lg:space-y-12 pb-6">
          {HOME_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.number}
              data-stack-card
              style={{ top: `${88 + idx * 22}px` }}
              className="sticky will-change-transform origin-top"
            >
              <Link
                href={cap.href}
                className="group block bg-[#FFFFFF] border border-[#E8E0D4] shadow-[0_12px_36px_-16px_rgba(32,32,29,0.14)] transition-colors duration-300 hover:border-[#D97732]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 order-2 lg:order-1">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-3xl sm:text-4xl font-bold text-[#D97732]">
                        {cap.number}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69665F]">
                        Capability
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#20201D] group-hover:text-[#A64B27] transition-colors">
                        {cap.title}
                      </h3>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] group-hover:text-[#D97732] transition-colors">
                        <span>Explore Services</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] w-full overflow-hidden bg-[#24231F] order-1 lg:order-2">
                    <Image
                      src={cap.image}
                      alt={cap.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
