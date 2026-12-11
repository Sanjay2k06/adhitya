"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PORTRAIT_ROWS = [
  [
    {
      src: "/images/projects/3d-signages/namma-adigas-2.jpeg",
      alt: "Signage Solutions — Namma Adiga's illuminated 3D facade",
      caption: "Signage Solutions",
      align: "lg:mt-0",
    },
    {
      src: "/images/projects/3d-signages/nova-life-hospital-2.jpeg",
      alt: "Signage Solutions — Nova Life Hospital architectural sign",
      caption: "Signage Solutions",
      align: "lg:mt-16",
    },
    {
      src: "/images/projects/corporate-events/corporate-events-13.jpeg",
      alt: "Corporate Events & Conferences II",
      caption: "Corporate Events & Conferences II",
      align: "lg:mt-6",
    },
  ],
  [
    {
      src: "/images/projects/3d-signages/v-care-mediscon-hospital.jpeg",
      alt: "Signage Solutions — V-Care Mediscon Hospital illuminated signage",
      caption: "Signage Solutions",
      align: "lg:mt-10",
    },
    {
      src: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-51-09-pm-1.jpeg",
      alt: "Fleet & Vehicle Branding",
      caption: "Fleet & Vehicle Branding",
      align: "lg:mt-0",
    },
    {
      src: "/images/projects/renault/renault-branding-11.jpeg",
      alt: "Renault Duster — Corporate Office Launch wall graphics",
      caption: "Renault Duster — Corporate Office Launch",
      align: "lg:mt-14",
    },
  ],
  [
    {
      src: "/images/projects/subway/subway4.jpeg",
      alt: "Exhibition, Fabrication & Retail Branding — Subway",
      caption: "Exhibition, Fabrication & Retail Branding",
      align: "lg:mt-4",
    },
    {
      src: "/images/projects/car-mela/car-mela-4.jpeg",
      alt: "Maruti Suzuki — Car Mela",
      caption: "Maruti Suzuki — Car Mela",
      align: "lg:mt-16",
    },
    {
      src: "/images/projects/glow-sign-boards/orientbell-1.jpeg",
      alt: "Signage Solutions — Orientbell showroom signage",
      caption: "Signage Solutions",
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
                    loading="eager"
                    decoding="async"
                    quality={75}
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
