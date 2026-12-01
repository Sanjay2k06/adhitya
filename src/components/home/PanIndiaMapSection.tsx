"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import {
  INDIA_CITIES,
  PAN_INDIA_HIGHLIGHTS,
  type IndiaCityData,
} from "@/lib/homepage-data";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

/**
 * Pin positions (percentage X / Y) calibrated onto public/images/india-map.jpg (aspect 1:1 crop-top).
 */
const CITY_PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  "delhi-ncr": { x: 35, y: 29 },
  jaipur: { x: 25, y: 37 },
  lucknow: { x: 47, y: 36 },
  guwahati: { x: 79, y: 37 },
  ahmedabad: { x: 18, y: 49 },
  kolkata: { x: 63, y: 52 },
  mumbai: { x: 17, y: 61 },
  pune: { x: 25, y: 68 },
  hyderabad: { x: 41, y: 66 },
  bengaluru: { x: 30, y: 78 },
  chennai: { x: 47, y: 80 },
  kochi: { x: 28, y: 89 },
};

function LocationPinSvg({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(
        "h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5 shrink-0 transition-transform duration-300 drop-shadow-[0_2px_4px_rgba(16,16,14,0.9)]",
        active ? "scale-125 text-[#D97732]" : "text-[#FFFFFF] group-hover:text-[#D97732]"
      )}
      fill="currentColor"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function PanIndiaMapSection({
  variant = "home",
}: {
  variant?: "home" | "reach";
}) {
  const [activeIndex, setActiveIndex] = React.useState(3); // Start on Mumbai
  const [isPaused, setIsPaused] = React.useState(false);

  const selectedCity: IndiaCityData =
    INDIA_CITIES[activeIndex] ?? INDIA_CITIES[0];

  // Auto-cycle all 12 locations every 4 seconds when user is not clicking/hovering
  React.useEffect(() => {
    if (isPaused) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDIA_CITIES.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSelectPin = (idx: number) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <section
      className={cn(
        "bg-[#F5EFE3]",
        variant === "reach" ? "pt-6 pb-16 lg:pt-8 lg:pb-24" : "py-20 lg:py-28"
      )}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div
          onMouseLeave={() => setIsPaused(false)}
          className={cn(
            "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10",
            variant === "reach" ? "items-start" : "items-center"
          )}
        >
          {/* LEFT COLUMN: Editorial Intro + Single Large Interactive Branch Card */}
          <div
            className={cn(
              "space-y-6",
              variant === "reach" ? "lg:col-span-5" : "lg:col-span-6"
            )}
          >
            <div>
              <GsapTextReveal
                as="p"
                mode="chars"
                waitForSplash={variant === "reach"}
                immediate={variant === "reach"}
                text="PAN-INDIA PRESENCE"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3"
              />
              <GsapTextReveal
                as={variant === "reach" ? "h1" : "h2"}
                mode="chars"
                waitForSplash={variant === "reach"}
                immediate={variant === "reach"}
                delay={0.06}
                text="Your brand. Everywhere it matters."
                lines={["Your brand.", "Everywhere it matters."]}
                className={
                  variant === "reach"
                    ? "editorial-h1 text-[#20201D]"
                    : "editorial-h2 text-[#20201D]"
                }
              />
            </div>

            <GsapTextReveal
              as="p"
              mode="words"
              waitForSplash={variant === "reach"}
              immediate={variant === "reach"}
              delay={0.14}
              text="From major metros to emerging markets, we deliver outdoor advertising and brand experiences across India."
              className="text-base text-[#69665F] leading-relaxed"
            />

            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 py-2">
              {PAN_INDIA_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-semibold text-[#20201D]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#D97732] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Single Large Branch Detail Card (No border, scales smoothly on hover) */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="transition-transform duration-300 ease-out hover:scale-[1.03]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCity.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#FFFFFF] p-7 sm:p-9 shadow-sm hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732]">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{selectedCity.region}</span>
                    </span>
                    <span className="text-xs font-medium text-[#69665F]">
                      {activeIndex + 1} / {INDIA_CITIES.length}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#20201D]">
                    {selectedCity.name}
                  </h3>

                  <p className="mt-3 text-base text-[#69665F] leading-relaxed">
                    {selectedCity.role}
                  </p>

                  <div className="mt-6 pt-5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D]">
                      Active Branch Network
                    </span>
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D97732] hover:text-[#A64B27] transition-colors"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-1">
              {variant === "home" ? (
                <CtaLink href="/reach">Explore Our Reach</CtaLink>
              ) : (
                <CtaLink href="/contact">Plan a Multi-City Rollout</CtaLink>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Enlarged Borderless India Map with White City & State Labels */}
          <div
            className={cn(
              variant === "reach" ? "lg:col-span-7 lg:-mt-2" : "lg:col-span-6"
            )}
          >
            <div
              className={cn(
                "relative mx-auto w-full aspect-square overflow-hidden",
                variant === "reach" ? "max-w-[780px]" : "max-w-[660px]"
              )}
            >
              <Image
                src="/images/india-map.jpg"
                alt="Pan-India presence map with city and state markers"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-top mix-blend-multiply"
              />

              {/* City & State SVG Location Pins Only (Crisp White Typography) */}
              {INDIA_CITIES.map((city, idx) => {
                const pos = CITY_PIN_POSITIONS[city.id] ?? { x: 50, y: 50 };
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => handleSelectPin(idx)}
                    onMouseEnter={() => handleSelectPin(idx)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    aria-label={`${city.name}, ${city.region}`}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]",
                      isActive ? "z-20" : "z-10"
                    )}
                  >
                    <span
                      className={cn(
                        "flex items-center gap-1 whitespace-nowrap transition-transform duration-300",
                        isActive ? "scale-105" : "group-hover:scale-105"
                      )}
                    >
                      <LocationPinSvg active={isActive} />
                      <span className="flex flex-col items-start text-left [text-shadow:0_1px_3px_rgba(20,20,18,0.96),0_2px_8px_rgba(20,20,18,0.9),0_0_12px_rgba(20,20,18,0.78)]">
                        <span
                          className={cn(
                            "text-[9px] sm:text-xs lg:text-[13px] font-extrabold leading-tight text-[#FFFFFF] transition-all",
                            isActive &&
                              "underline decoration-[#D97732] decoration-2 underline-offset-2"
                          )}
                        >
                          {city.name}
                        </span>
                        <span className="text-[7px] sm:text-[10px] lg:text-[11px] font-semibold uppercase tracking-wider leading-tight text-[#FFFFFF]">
                          {city.region}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
