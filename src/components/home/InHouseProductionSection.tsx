"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { IN_HOUSE_MACHINERY } from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function InHouseProductionSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const stRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [revealedCount, setRevealedCount] = React.useState(1);
  const [flipCount, setFlipCount] = React.useState(0);

  const total = IN_HOUSE_MACHINERY.length;

  // Scroll Lock & Sequential 01->04 Reveal paired with Flipping Deck
  React.useEffect(() => {
    const section = sectionRef.current;
    const progressEl = progressRef.current;
    if (!section || !progressEl) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=1400",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            isPinnedRef.current = self.isActive;
          },
          onUpdate: (self) => {
            const step = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveIndex((prev) => {
              if (prev !== step) {
                setFlipCount((c) => c + 1);
              }
              return step;
            });
            setRevealedCount(Math.min(total, step + 1));
            progressEl.style.transform = `scaleX(${Math.max(
              0.25,
              (step + 1) / total
            )})`;
          },
        });

        stRef.current = st;
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        setRevealedCount(total);
      });
    }, section);

    const handleWheel = (e: WheelEvent) => {
      const st = stRef.current;
      if (!st || !isPinnedRef.current) return;

      const progress = st.progress;
      if (
        (e.deltaY > 0 && progress >= 0.985) ||
        (e.deltaY < 0 && progress <= 0.015)
      ) {
        return;
      }

      if (Math.abs(e.deltaY) > 130) {
        e.preventDefault();
        window.scrollBy({
          top: Math.sign(e.deltaY) * 130,
          behavior: "auto",
        });
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      stRef.current = null;
      isPinnedRef.current = false;
      mm.revert();
      ctx.revert();
    };
  }, [total]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setRevealedCount((prev) => Math.max(prev, idx + 1));
    setFlipCount((c) => c + 1);
  };

  const handleFlipNext = () => {
    const next = (activeIndex + 1) % total;
    handleSelect(next);
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#24231F] text-[#FFFFFF] min-h-[100dvh] flex items-center py-12 sm:py-16 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        {/* Top Progress Bar showing 1 -> 4 unlock across all screen sizes */}
        <div className="mb-6 lg:mb-10">
          <div className="h-[2px] w-full bg-[#FFFFFF]/12 overflow-hidden">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-[#D97732] transition-transform duration-300"
              style={{ transform: "scaleX(0.25)" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Narrative & Locked-Scroll Sequential Reveal Steps */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div>
              <p className="text-base sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-2 sm:mb-3">
                MACHINERY WE HAVE
              </p>
              <GsapTextReveal
                as="h2"
                mode="lines"
                text="Made in-house. Made to make an impact."
                lines={["Made in-house.", "Made to make an impact."]}
                className="editorial-h2 text-[#FFFFFF]"
              />
            </div>

            <p className="text-sm sm:text-base text-[#FFFFFF]/75 leading-relaxed">
              Advanced machinery. Skilled people. Quality production. Complete
              control from printing to final execution.
            </p>

            {/* 4 Production Pillars Revealed During Scroll Lock */}
            <div
              role="tablist"
              aria-label="In-house machinery categories"
              className="space-y-2 border-t border-[#FFFFFF]/12 pt-4"
            >
              {IN_HOUSE_MACHINERY.map((machine, idx) => {
                const isSelected = idx === activeIndex;
                const isRevealed = idx < revealedCount;
                return (
                  <button
                    key={machine.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(idx)}
                    className={cn(
                      "w-full flex items-center justify-between border px-4 py-2.5 sm:px-5 sm:py-3.5 text-left transition-all duration-500 cursor-pointer",
                      isRevealed
                        ? "opacity-100 translate-y-0"
                        : "opacity-25 translate-y-2",
                      isSelected
                        ? "border-[#D97732] bg-[#2F2D28] text-[#FFFFFF]"
                        : "border-[#FFFFFF]/12 bg-transparent text-[#FFFFFF]/75 hover:border-[#FFFFFF]/35 hover:text-[#FFFFFF]"
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "text-xs font-bold tracking-[0.16em]",
                          isSelected ? "text-[#D97732]" : "text-[#FFFFFF]/45"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-medium">
                        {machine.label}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        isSelected ? "bg-[#D97732]" : "bg-[#FFFFFF]/20"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <CtaLink href="/our-machinery">Explore Our Machinery</CtaLink>
            </div>
          </div>

          {/* Right Flipping Showcase Screenshot Deck */}
          <div className="lg:col-span-7">
            <div
              className="relative h-[240px] sm:h-[360px] lg:h-[490px] w-full flex items-center justify-center"
              style={{ perspective: "1400px" }}
            >
              {IN_HOUSE_MACHINERY.map((machine, idx) => {
                const offset = (idx - activeIndex + total) % total;
                const isFront = offset === 0;

                return (
                  <AnimatePresence key={machine.id} mode="popLayout">
                    <motion.button
                      key={`${machine.id}-${isFront ? flipCount : "stack"}`}
                      type="button"
                      onClick={handleFlipNext}
                      aria-label={`Flip deck from ${machine.title}`}
                      initial={
                        isFront
                          ? { rotateY: -22, x: 48, scale: 0.94, opacity: 0.85 }
                          : false
                      }
                      animate={{
                        rotateY: offset === 0 ? 0 : -offset * 2.5,
                        rotateZ: offset === 0 ? 0 : offset * 2.2,
                        x: offset * 18,
                        y: offset * 12,
                        scale: 1 - offset * 0.05,
                        opacity: offset <= 3 ? 1 - offset * 0.18 : 0,
                        zIndex: total - offset,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 22,
                      }}
                      whileHover={isFront ? { y: -6, scale: 1.015 } : undefined}
                      className={cn(
                        "absolute w-[92%] sm:w-[88%] overflow-hidden border bg-[#2C2B26] shadow-2xl text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                        isFront ? "border-[#D97732]" : "border-[#FFFFFF]/18"
                      )}
                    >
                      <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 bg-[#1D1C19] px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#D97732]" />
                          <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/25" />
                          <span className="h-2 w-2 rounded-full bg-[#FFFFFF]/25" />
                        </div>
                        <span className="text-[11px] font-medium text-[#FFFFFF]/65 truncate max-w-[220px] sm:max-w-xs">
                          {machine.specBadge}
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={machine.image}
                          alt={machine.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 52vw"
                          loading="lazy"
                          className="object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24231F]/95 via-[#24231F]/55 to-transparent p-5 sm:p-6">
                          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                            {machine.title}
                          </h3>
                        </div>
                      </div>
                    </motion.button>
                  </AnimatePresence>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
