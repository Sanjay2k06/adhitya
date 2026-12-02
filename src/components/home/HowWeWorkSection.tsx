"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";

gsap.registerPlugin(ScrollTrigger);

const ADVENTURE_PAIRS = [
  {
    left: {
      src: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
      alt: "Discovery brief alignment and illuminated 3D signage prototyping",
    },
    right: {
      src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
      alt: "Outdoor advertising sightlines and highway hoarding site audit",
    },
  },
  {
    left: {
      src: "/images/projects/dnd/dnd.png",
      alt: "Strategic building wrap engineering and architectural planning",
    },
    right: {
      src: "/images/projects/corporate-events/corporate-events-12.jpeg",
      alt: "Spatial concepts and corporate experiential environment design",
    },
  },
  {
    left: {
      src: "/images/projects/euro-grip/eurogrip-in-shop.png",
      alt: "In-store visualization and precision retail merchandising design",
    },
    right: {
      src: "/images/projects/renault/renault-branding-1.jpeg",
      alt: "Grand-format printing and architectural surface lamination",
    },
  },
  {
    left: {
      src: "/images/projects/euro-grip/eurogrip-stall-1.png",
      alt: "In-house fabrication, cutting, and custom pavilion assembly",
    },
    right: {
      src: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
      alt: "On-site structural steel rigging and rooftop letter mounting",
    },
  },
  {
    left: {
      src: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
      alt: "Fleet logistics deployment and transit wrap execution",
    },
    right: {
      src: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
      alt: "Custom flagship entrance installation and finished staging",
    },
  },
  {
    left: {
      src: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
      alt: "Completed storefront fascia undergoing post-installation audit",
    },
    right: {
      src: "/images/projects/3d-signages/tasva.png",
      alt: "Flagship illuminated retail environment after quality handover",
    },
  },
] as const;

export function HowWeWorkSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const totalSteps = HOW_WE_WORK_STEPS.length;

  // Full-Space Animated Two-Panel ScrollAdventure (Opposite vertical parallax transitions across 6 scroll phases)
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              totalSteps - 1,
              Math.floor(self.progress * totalSteps)
            );
            setActiveIndex(next);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                1 / totalSteps,
                (next + 1) / totalSteps
              )})`;
            }
          },
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [totalSteps]);

  const currentPair = ADVENTURE_PAIRS[activeIndex] ?? ADVENTURE_PAIRS[0];

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFAF0] min-h-[100dvh] flex flex-col justify-center py-14 sm:py-20 lg:py-24 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-[0.16em] text-[#D97732] mb-2">
              HOW WE WORK
            </p>
            <GsapTextReveal
              as="h2"
              mode="lines"
              text="Ideas to impact. In six thoughtful steps."
              lines={["Ideas to impact.", "In six thoughtful steps."]}
              className="editorial-h2 text-[#20201D]"
            />
          </div>

          <CtaLink href="/process" variant="outline">
            Explore Our Process
          </CtaLink>
        </div>

        {/* Full-Width Two-Panel Visual ScrollAdventure (Left-side step panel removed; images occupy full canvas) */}
        <div className="border border-[#E8E0D4] bg-[#24231F] overflow-hidden shadow-lg">
          {/* Adventure Progress Beam */}
          <div className="h-[3px] w-full bg-[#E8E0D4] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#D97732] transition-transform duration-300"
              style={{ transform: `scaleX(${1 / totalSteps})` }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* LEFT COUNTER-SCROLLING PANEL */}
            <div className="relative h-[260px] sm:h-[380px] lg:h-[520px] overflow-hidden border-b md:border-b-0 md:border-r border-[#FFFFFF]/12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-${activeIndex}`}
                  initial={{ y: "-14%", opacity: 0, scale: 1.07 }}
                  animate={{ y: "0%", opacity: 1, scale: 1 }}
                  exit={{ y: "14%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentPair.left.src}
                    alt={currentPair.left.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT COUNTER-SCROLLING PANEL */}
            <div className="relative h-[260px] sm:h-[380px] lg:h-[520px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-${activeIndex}`}
                  initial={{ y: "14%", opacity: 0, scale: 1.07 }}
                  animate={{ y: "0%", opacity: 1, scale: 1 }}
                  exit={{ y: "-14%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentPair.right.src}
                    alt={currentPair.right.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
