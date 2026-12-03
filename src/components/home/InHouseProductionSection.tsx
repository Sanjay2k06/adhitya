"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

interface WheelWorkCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
}

const WHEEL_ITEMS: WheelWorkCard[] = [
  {
    id: "renault-duster-print",
    title: "Renault Duster — Corporate Office Launch",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt:
      "Renault Duster — Corporate Office Launch: Large-format wall murals, reception branding and workstation graphics",
  },
  {
    id: "signage-workshop",
    title: "Signage Solutions",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt:
      "Signage Solutions — 3D illuminated signage and storefront branding across retail, hospitality and F&B categories",
  },
  {
    id: "eurogrip-fabrication",
    title: "Eurogrip — Tyre Brand Experience",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt:
      "Eurogrip — Tyre Brand Experience: In-office and in-shop brand environments built for a leading two-wheeler tyre specialist",
  },
  {
    id: "medplus-signage",
    title: "MedPlus — Store Signage’s",
    image: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    imageAlt:
      "MedPlus — Store Signage’s: Illuminated 3D storefront signage with bilingual Kannada-English branding",
  },
  {
    id: "corporate-events-work",
    title: "Corporate Events & Conferences II",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt:
      "Corporate Events & Conferences II — Traditional and contemporary décor elements crafted for award nights and delegate experiences",
  },
  {
    id: "tasva-facade",
    title: "Signage Solutions",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt:
      "Signage Solutions — 3D illuminated storefront branding crafted in-house",
  },
];

const TOTAL_WHEEL = WHEEL_ITEMS.length;

export function InHouseProductionSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const wheelBoxRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const rimRingRef = React.useRef<HTMLDivElement>(null);

  const angleRef = React.useRef(-Math.PI / 2); // Start item 0 cleanly at top/front crest
  const velRef = React.useRef(0);
  const hoveredRef = React.useRef(false);
  const draggingRef = React.useRef(false);
  const prevXRef = React.useRef(0);
  const lastScrollYRef = React.useRef(0);

  const [activeIdx, setActiveIdx] = React.useState(0);
  const activeIdxRef = React.useRef(0);

  // Subtle velocity kick when page scrolls past section (zero scroll locking)
  React.useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      const dy = curr - lastScrollYRef.current;
      lastScrollYRef.current = curr;

      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        velRef.current += Math.max(-0.04, Math.min(0.04, dy * 0.00055));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Continuous Works Wheel 60fps orbital layout loop
  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const tick = () => {
      const box = wheelBoxRef.current;
      if (box) {
        if (!draggingRef.current) {
          if (!hoveredRef.current && !prefersReduced) {
            angleRef.current += 0.0045;
          }
          angleRef.current += velRef.current;
          velRef.current *= 0.92;
        }

        const bw = box.clientWidth;
        const bh = box.clientHeight;
        const isSmall = bw < 520;
        const rx = isSmall ? bw * 0.27 : bw * 0.32;
        const ry = isSmall ? bh * 0.25 : bh * 0.28;
        const cardBaseW = isSmall ? 140 : bw < 680 ? 194 : 238;
        const cardBaseH = Math.round(cardBaseW * 0.68);

        if (rimRingRef.current) {
          const deg = (angleRef.current * 180) / Math.PI;
          rimRingRef.current.style.transform = `translate(-50%, -50%) rotate(${deg.toFixed(
            2
          )}deg)`;
        }

        let bestFrontIdx = 0;
        let bestDepth = -Infinity;

        for (let i = 0; i < TOTAL_WHEEL; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          const theta = angleRef.current + (i * Math.PI * 2) / TOTAL_WHEEL;
          const x = Math.cos(theta) * rx;
          const y = Math.sin(theta) * ry;

          // Front cards sit at top/bottom or positive sin/depth depending on crest:
          // Here let front crest sit toward upper-center-front (+y down slightly? wait: let bottom/right OR top crest = foreground depth!)
          // Using sin(theta) where bottom/front (+1) is closest to viewer (classic Ferris wheel!) or top (-1):
          // Let bottom/front (+sin) be closer and larger OR top-front (-sin): bottom (+sin) reads intuitively like looking slightly down onto a revolving carousel wheel!
          const depth = (Math.sin(theta) + 1) * 0.5; // 0 = top-back, 1 = bottom-front
          if (depth > bestDepth) {
            bestDepth = depth;
            bestFrontIdx = i;
          }

          const scale = 0.72 + depth * 0.42; // 0.72 -> 1.14
          const opacity = 0.42 + depth * 0.58; // 0.42 -> 1.0
          const z = Math.round(10 + depth * 40);

          el.style.width = `${cardBaseW}px`;
          el.style.height = `${cardBaseH}px`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = String(z);
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
            1
          )}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        }

        if (bestFrontIdx !== activeIdxRef.current) {
          activeIdxRef.current = bestFrontIdx;
          setActiveIdx(bestFrontIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const rotateStep = (dir: -1 | 1) => {
    velRef.current += dir * 0.085;
  };

  const focusItem = (idx: number) => {
    const targetTheta = Math.PI / 2; // Bottom-front foreground crest
    const currentTheta = angleRef.current + (idx * Math.PI * 2) / TOTAL_WHEEL;
    const rawDiff = targetTheta - currentTheta;
    // Wrap shortest angular delta
    const wrapped =
      ((((rawDiff + Math.PI) % (Math.PI * 2)) + Math.PI * 2) %
        (Math.PI * 2)) -
      Math.PI;
    velRef.current = wrapped * 0.14;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    prevXRef.current = e.clientX;
    velRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - prevXRef.current;
    prevXRef.current = e.clientX;
    angleRef.current -= dx * 0.0065;
    velRef.current = -dx * 0.003;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const currentFront = WHEEL_ITEMS[activeIdx] ?? WHEEL_ITEMS[0];

  return (
    <section
      ref={sectionRef}
      className="bg-[#24231F] text-[#FFFFFF] py-16 sm:py-20 lg:py-28 border-b border-[#FFFFFF]/10 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-base sm:text-xl lg:text-2xl font-bold uppercase tracking-[0.18em] text-[#D97732] mb-3">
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
              Equipped with in-house UV flatbed, eco-solvent and solvent
              printers, CNC routers, laser cutters, lamination lines and custom
              fabrication machinery—producing 4 lakh+ sq. ft. monthly with total
              quality control from print to corporate events and pan-India
              installations.
            </p>

            {/* Active Wheel Showcase Title & Controls */}
            <div className="flex items-center justify-between gap-4 border-t border-b border-[#FFFFFF]/12 py-3.5">
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#D97732]">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(TOTAL_WHEEL).padStart(2, "0")}
                </span>
                <span className="block font-heading text-sm sm:text-base font-semibold text-[#FFFFFF] truncate mt-0.5">
                  {currentFront.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => rotateStep(-1)}
                  aria-label="Rotate works wheel previous"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/20 text-[#FFFFFF] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => rotateStep(1)}
                  aria-label="Rotate works wheel next"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/20 text-[#FFFFFF] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="pt-1">
              <CtaLink href="/our-machinery">Explore Our Machinery</CtaLink>
            </div>
          </div>

          {/* Right Interactive Works Wheel Animation Stage */}
          <div className="lg:col-span-7">
            <div
              ref={wheelBoxRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseEnter={() => {
                hoveredRef.current = true;
              }}
              onMouseLeave={() => {
                hoveredRef.current = false;
              }}
              className="relative h-[380px] sm:h-[490px] lg:h-[580px] w-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
            >
              {/* Static outer orbital frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[64%] w-[68%] rounded-full border border-[#FFFFFF]/10"
              />

              {/* Rotating Wheel Spokes & Dashed Inner Ring */}
              <div
                ref={rimRingRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[54%] w-[58%] rounded-full border border-dashed border-[#D97732]/35 will-change-transform"
              >
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#FFFFFF]/8" />
                <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-[#FFFFFF]/8" />
                <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D97732]/50 bg-[#24231F]/90 flex items-center justify-center">
                  <span className="h-3 w-3 rounded-full bg-[#D97732]" />
                </span>
              </div>

              {/* Orbiting Work Cards */}
              {WHEEL_ITEMS.map((item, idx) => {
                const isFront = idx === activeIdx;
                return (
                  <button
                    key={`${item.id}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => focusItem(idx)}
                    aria-label={item.title}
                    className={cn(
                      "group absolute left-1/2 top-1/2 overflow-hidden border bg-[#1D1C19] shadow-2xl text-left cursor-pointer will-change-transform transition-[border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-[#D97732]",
                      isFront
                        ? "border-[#D97732] ring-1 ring-[#D97732]/40"
                        : "border-[#FFFFFF]/18 hover:border-[#D97732]/75"
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 170px, (max-width: 1024px) 220px, 270px"
                      loading="eager"
                      draggable={false}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/45 to-transparent p-2.5 sm:p-3">
                      <span className="block text-[10px] sm:text-xs font-semibold text-[#FFFAF0] line-clamp-1">
                        {item.title}
                      </span>
                    </div>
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
