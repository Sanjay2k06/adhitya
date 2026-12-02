"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface HoverRevealMachine {
  name: string;
  image: string;
  imageAlt: string;
}

const MACHINES: HoverRevealMachine[] = [
  {
    name: "UV Flatbed Printing",
    image: "/images/machines/uv-flatbed-printer.jpg",
    imageAlt: "Wide-format industrial UV flatbed printing machine inside Aditya Outdoors facility",
  },
  {
    name: "Eco-Solvent Printing",
    image: "/images/machines/eco-solvent-printer.jpg",
    imageAlt: "Wide-format eco-solvent roll-to-roll digital printing system",
  },
  {
    name: "Solvent Printing",
    image: "/images/machines/solvent-printer.jpg",
    imageAlt: "Heavy-duty grand-format outdoor solvent banner printer",
  },
  {
    name: "CNC Router",
    image: "/images/machines/cnc-router.jpg",
    imageAlt: "Multi-axis industrial CNC router milling composite and timber signage panels",
  },
  {
    name: "Laser Cutting Machine",
    image: "/images/machines/laser-cutting-machine.jpg",
    imageAlt: "Industrial CNC laser cutting machine slicing acrylic and metal signage letters",
  },
  {
    name: "Vinyl Cutting Plotter",
    image: "/images/machines/vinyl-cutting-plotter.jpg",
    imageAlt: "Precision industrial vinyl cutting plotter slicing retail decals",
  },
  {
    name: "Lamination Machine",
    image: "/images/machines/lamination-machine.jpg",
    imageAlt: "Wide-format industrial heated roll-to-roll lamination machine",
  },
  {
    name: "Bending Machine",
    image: "/images/machines/bending-machine.jpg",
    imageAlt: "Heavy industrial CNC press brake bending structural steel signage frames",
  },
  {
    name: "Eyelet Machine",
    image: "/images/machines/eyelet-machine.jpg",
    imageAlt: "Heavy-duty industrial eyelet and grommet punching machine",
  },
];

export function HoverRevealCards() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  // Animation 1: GSAP ScrollTrigger staggered card entrance + image mask & colour reveal
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-machine-card]");
      const frames = gsap.utils.toArray<HTMLElement>("[data-machine-frame]");

      gsap.set(cards, { opacity: 0, y: 36 });
      gsap.set(frames, {
        clipPath: "inset(100% 0% 0% 0%)",
        scale: 1.07,
        filter: "grayscale(95%)",
      });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      gsap.to(frames, {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        filter: "grayscale(0%)",
        duration: 1.05,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="machinery-gallery"
      className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="The machines behind the work."
              lines={["The machines behind", "the work."]}
              className="editorial-h2 text-[#20201D]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#69665F] leading-relaxed">
              Explore the equipment powering our printing, finishing and
              fabrication capabilities.
            </p>
          </div>
        </div>

        {/* Animation 2: Hover Reveal Cards + 3D Perspective Tilt */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {MACHINES.map((machine, idx) => {
            const isHovered = hoveredIdx === idx;
            const isDimmed = hoveredIdx !== null && !isHovered;

            return (
              <div key={machine.name} data-machine-card>
                <TiltCard3D maxTilt={isDimmed ? 0 : 5}>
                  <div
                    tabIndex={0}
                    role="article"
                    aria-label={machine.name}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={(e) => {
                      if (
                        !e.currentTarget
                          .closest("[data-machine-card]")
                          ?.parentElement?.contains(e.relatedTarget as Node)
                      ) {
                        setHoveredIdx(null);
                      }
                    }}
                    onClick={() =>
                      setHoveredIdx((prev) => (prev === idx ? null : idx))
                    }
                    className={cn(
                      "group relative overflow-hidden border bg-[#FFFFFF] transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                      isHovered
                        ? "border-[#D97732] shadow-xl z-10 blur-0 opacity-100"
                        : isDimmed
                        ? "border-[#E8E0D4] blur-[3px] opacity-45 scale-[0.98]"
                        : "border-[#E8E0D4] opacity-100 scale-100"
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24231F]">
                      <div
                        data-machine-frame
                        className="relative h-full w-full will-change-transform"
                      >
                        <Image
                          src={machine.image}
                          alt={machine.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                          loading="lazy"
                          className={cn(
                            "object-cover transition-transform duration-500 ease-out",
                            isHovered ? "scale-105" : "scale-100"
                          )}
                        />
                      </div>
                    </div>
                    <div className="px-6 py-5 border-t border-[#E8E0D4]">
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#20201D] group-hover:text-[#A64B27] transition-colors">
                        {machine.name}
                      </h3>
                    </div>
                  </div>
                </TiltCard3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
