"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PORTRAIT_ROWS = [
  [
    {
      src: "/images/hero-home.jpg",
      alt: "Architectural-scale outdoor structure built by Aditya Outdoors",
      caption: "Structural Steel & OOH",
      align: "lg:mt-0",
    },
    {
      src: "/images/about-studio.jpg",
      alt: "Creative directors and engineers reviewing blueprints at Lower Parel",
      caption: "Spatial Design Studio",
      align: "lg:mt-16",
    },
    {
      src: "/images/work-pavilion.jpg",
      alt: "Double-height exhibition pavilion architecture",
      caption: "Exhibition Architecture",
      align: "lg:mt-6",
    },
  ],
  [
    {
      src: "/images/infra-workshop.jpg",
      alt: "Taloja MIDC fabrication plant and CNC routing gantry",
      caption: "42,000 sq. ft. Plant",
      align: "lg:mt-10",
    },
    {
      src: "/images/work-transit.jpg",
      alt: "Suspended transit terminal branding installation",
      caption: "Aviation & Transit",
      align: "lg:mt-0",
    },
    {
      src: "/images/service-signage.jpg",
      alt: "Precision milled anodized aluminum wayfinding monolith",
      caption: "Campus Wayfinding",
      align: "lg:mt-14",
    },
  ],
  [
    {
      src: "/images/work-retail.jpg",
      alt: "Flagship luxury retail interior graphics and stone plinths",
      caption: "Flagship Retail",
      align: "lg:mt-4",
    },
    {
      src: "/images/service-experiential.jpg",
      alt: "Experiential mall atrium activation environment",
      caption: "On-Ground Activations",
      align: "lg:mt-16",
    },
    {
      src: "/images/infra-print-rigging.jpg",
      alt: "Grand-format UV print bay and dry-fit QA floor",
      caption: "Grand-Format Print & QA",
      align: "lg:mt-2",
    },
  ],
] as const;

export function AboutScrollPortraitWall() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-portrait-row]");
        rows.forEach((row) => {
          const cards = row.querySelectorAll<HTMLElement>("[data-portrait-card]");
          if (!cards.length) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 95%",
              end: "bottom 5%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });

          // Scrubs every portrait from scale 0 -> 1 across center viewport and back to 0 on exit
          tl.fromTo(
            cards,
            { scale: 0, opacity: 0.25 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.05,
              ease: "power2.out",
            }
          ).to(cards, {
            scale: 0,
            opacity: 0.25,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.in",
          });
        });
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
      className="relative bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]"
    >
      {/* Sticky mix-blend-exclusion editorial title */}
      <div className="pointer-events-none sticky top-[36vh] z-30 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 text-center mix-blend-exclusion">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#FFFFFF] mb-3">
          Crafted In-House
        </p>
        <h2 className="font-heading text-4xl sm:text-6xl lg:text-[5.25rem] font-bold uppercase tracking-tight leading-[0.95] text-[#FFFFFF]">
          Spaces Built to Endure.
        </h2>
      </div>

      {/* Scrubbed Scroll Portrait Rows */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 -mt-20 sm:-mt-28 space-y-12 sm:space-y-16 lg:space-y-20">
        {PORTRAIT_ROWS.map((row, rowIdx) => (
          <div
            key={rowIdx}
            data-portrait-row
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 items-start"
          >
            {row.map((portrait) => (
              <figure
                key={portrait.caption}
                data-portrait-card
                className={`origin-center will-change-transform ${portrait.align}`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#E8E0D4] bg-[#24231F] shadow-xl">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24231F]/90 via-[#24231F]/40 to-transparent p-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFAF0]">
                      {portrait.caption}
                    </span>
                  </div>
                </div>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
