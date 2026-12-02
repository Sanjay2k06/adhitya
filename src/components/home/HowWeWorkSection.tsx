"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { HOW_WE_WORK_STEPS } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const ADVENTURE_MEDIA = [
  {
    src: "/images/about-studio.jpg",
    alt: "Discovery brief alignment and technical site audit",
  },
  {
    src: "/images/service-ooh.jpg",
    alt: "Strategy, media formats, engineering and execution schedule",
  },
  {
    src: "/images/service-experiential.jpg",
    alt: "Creative spatial concepts, 3D visuals and print artwork",
  },
  {
    src: "/images/infra-workshop.jpg",
    alt: "In-house printing, cutting and fabrication under one roof",
  },
  {
    src: "/images/infra-print-rigging.jpg",
    alt: "Disciplined logistics and on-ground rigging installation",
  },
  {
    src: "/images/work-pavilion.jpg",
    alt: "Final illumination verification, audit and client handover",
  },
] as const;

export function HowWeWorkSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const stRef = React.useRef<ScrollTrigger | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const totalSteps = HOW_WE_WORK_STEPS.length;

  // Animated Two-Panel ScrollAdventure: Left narrative panel & right visual chapter panel advance smoothly on scroll
  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=2200",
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

        stRef.current = st;
      });
    }, section);

    return () => {
      stRef.current = null;
      mm.revert();
      ctx.revert();
    };
  }, [totalSteps]);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (st) {
      const targetY =
        st.start + ((idx + 0.3) / totalSteps) * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const activeStep = HOW_WE_WORK_STEPS[activeIndex] ?? HOW_WE_WORK_STEPS[0];
  const activeMedia = ADVENTURE_MEDIA[activeIndex] ?? ADVENTURE_MEDIA[0];

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFAF0] min-h-[100dvh] flex flex-col justify-center py-14 sm:py-20 lg:py-24 border-b border-[#E8E0D4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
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

        {/* Two-Panel ScrollAdventure Stage */}
        <div className="border border-[#E8E0D4] bg-[#FFFFFF] overflow-hidden shadow-lg">
          {/* Adventure Progress Beam */}
          <div className="h-[3px] w-full bg-[#E8E0D4] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#D97732] transition-transform duration-300"
              style={{ transform: `scaleX(${1 / totalSteps})` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* PANEL 1 (LEFT): Animated Chapter Narrative & Step Selector */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 bg-[#FFFAF0] border-b lg:border-b-0 lg:border-r border-[#E8E0D4]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-3xl sm:text-4xl font-bold text-[#D97732]">
                      {activeStep.number}
                    </span>
                    <span className="h-[1px] w-10 bg-[#D97732]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#69665F]">
                      {activeStep.deliverable}
                    </span>
                  </div>

                  <h3 className="editorial-h2 text-[#20201D]">
                    {activeStep.title}
                  </h3>

                  <p className="text-base sm:text-lg font-medium text-[#20201D]">
                    {activeStep.shortNote}
                  </p>

                  <p className="text-sm sm:text-base text-[#69665F] leading-relaxed">
                    {activeStep.detailedNote}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Six-Chapter Compact Interactive Nav */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-4 border-t border-[#E8E0D4]">
                {HOW_WE_WORK_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={cn(
                        "border px-3 py-2 text-left transition-colors cursor-pointer",
                        isActive
                          ? "border-[#D97732] bg-[#FFFFFF] text-[#20201D]"
                          : "border-[#E8E0D4] bg-[#F5EFE3]/60 text-[#69665F] hover:border-[#D97732]/60"
                      )}
                    >
                      <span
                        className={cn(
                          "block text-[10px] font-bold tracking-[0.16em]",
                          isActive ? "text-[#D97732]" : "text-[#69665F]"
                        )}
                      >
                        {step.number}
                      </span>
                      <span className="block text-xs font-semibold truncate">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PANEL 2 (RIGHT): Counter-Moving Vertical Visual Scene */}
            <div className="lg:col-span-6 relative min-h-[250px] sm:min-h-[360px] lg:min-h-[460px] overflow-hidden bg-[#24231F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ y: "12%", opacity: 0, scale: 1.08 }}
                  animate={{ y: "0%", opacity: 1, scale: 1 }}
                  exit={{ y: "-12%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24231F]/80 via-[#24231F]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
