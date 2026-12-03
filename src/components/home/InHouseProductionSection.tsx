"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { GsapTextReveal } from "@/components/motion/GsapReveals";
import { CtaLink } from "@/components/common/CtaButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface WheelWorkCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const WHEEL_ITEMS: WheelWorkCard[] = [
  {
    id: "renault-duster-print",
    title: "Renault Duster — Corporate Office Launch",
    description:
      "Large-format wall murals, reception branding and workstation graphics for the Duster relaunch.",
    image: "/images/projects/renault/renault-branding-2.jpeg",
    imageAlt:
      "Renault Duster — Corporate Office Launch: Large-format wall murals, reception branding and workstation graphics",
  },
  {
    id: "signage-workshop",
    title: "Signage Solutions",
    description:
      "3D illuminated signage and storefront branding across retail, hospitality and F&B categories.",
    image: "/images/projects/3d-signages/jhoomer-29.jpeg",
    imageAlt:
      "Signage Solutions — 3D illuminated signage and storefront branding across retail, hospitality and F&B categories",
  },
  {
    id: "eurogrip-fabrication",
    title: "Eurogrip — Tyre Brand Experience",
    description:
      "In-office and in-shop brand environments built for a leading two-wheeler tyre specialist.",
    image: "/images/projects/euro-grip/eurogrip-in-shop-2.jpeg",
    imageAlt:
      "Eurogrip — Tyre Brand Experience: In-office and in-shop brand environments built for a leading two-wheeler tyre specialist",
  },
  {
    id: "medplus-signage",
    title: "MedPlus — Store Signage’s",
    description:
      "Illuminated 3D storefront signage with bilingual Kannada-English branding, designed and installed for round-the-clock shopfront visibility.",
    image: "/images/projects/medplus-installation-pictures/03-during-the-work.jpg",
    imageAlt:
      "MedPlus — Store Signage’s: Illuminated 3D storefront signage with bilingual Kannada-English branding",
  },
  {
    id: "corporate-events-work",
    title: "Corporate Events & Conferences II",
    description:
      "Traditional and contemporary décor elements crafted for award nights and delegate experiences.",
    image: "/images/projects/corporate-events/corporate-events-20.jpeg",
    imageAlt:
      "Corporate Events & Conferences II — Traditional and contemporary décor elements crafted for award nights and delegate experiences",
  },
  {
    id: "tasva-facade",
    title: "Signage Solutions",
    description:
      "3D illuminated signage and storefront branding across retail, hospitality and F&B categories.",
    image: "/images/projects/3d-signages/my-chicken-more.jpeg",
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

  const angleRef = React.useRef(-Math.PI / 2);
  const velRef = React.useRef(0);
  const hoveredRef = React.useRef(false);
  const draggingRef = React.useRef(false);
  const dragDistRef = React.useRef(0);
  const prevXRef = React.useRef(0);
  const lastScrollYRef = React.useRef(0);

  const [activeIdx, setActiveIdx] = React.useState(0);
  const activeIdxRef = React.useRef(0);
  const [popupIdx, setPopupIdx] = React.useState<number | null>(null);
  const [zoomScale, setZoomScale] = React.useState(1);

  // Subtle velocity kick when page scrolls past section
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

  // Continuous Works Wheel 60fps orbital layout loop with larger imagery
  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const tick = () => {
      const box = wheelBoxRef.current;
      if (box) {
        if (!draggingRef.current && popupIdx === null) {
          if (!hoveredRef.current && !prefersReduced) {
            angleRef.current += 0.0045;
          }
          angleRef.current += velRef.current;
          velRef.current *= 0.92;
        }

        const bw = box.clientWidth;
        const bh = box.clientHeight;
        const isSmall = bw < 520;
        const rx = isSmall ? bw * 0.28 : bw * 0.34;
        const ry = isSmall ? bh * 0.26 : bh * 0.29;
        const cardBaseW = isSmall ? 172 : bw < 720 ? 245 : 310;
        const cardBaseH = Math.round(cardBaseW * 0.72);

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

          const depth = (Math.sin(theta) + 1) * 0.5;
          if (depth > bestDepth) {
            bestDepth = depth;
            bestFrontIdx = i;
          }

          const scale = 0.78 + depth * 0.44; // 0.78 -> 1.22
          const opacity = 0.46 + depth * 0.54; // 0.46 -> 1.0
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
  }, [popupIdx]);

  const rotateStep = (dir: -1 | 1) => {
    velRef.current += dir * 0.085;
  };

  const focusAndOpenItem = (idx: number) => {
    const targetTheta = Math.PI / 2;
    const currentTheta = angleRef.current + (idx * Math.PI * 2) / TOTAL_WHEEL;
    const rawDiff = targetTheta - currentTheta;
    const wrapped =
      ((((rawDiff + Math.PI) % (Math.PI * 2)) + Math.PI * 2) %
        (Math.PI * 2)) -
      Math.PI;
    velRef.current = wrapped * 0.14;
    setZoomScale(1);
    setPopupIdx(idx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragDistRef.current = 0;
    prevXRef.current = e.clientX;
    velRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - prevXRef.current;
    prevXRef.current = e.clientX;
    dragDistRef.current += Math.abs(dx);
    angleRef.current -= dx * 0.0065;
    velRef.current = -dx * 0.003;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const stepPopup = React.useCallback((delta: number) => {
    setPopupIdx((prev) => {
      if (prev === null) return prev;
      return (prev + delta + TOTAL_WHEEL) % TOTAL_WHEEL;
    });
    setZoomScale(1);
  }, []);

  React.useEffect(() => {
    if (popupIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepPopup(1);
      if (e.key === "ArrowLeft") stepPopup(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popupIdx, stepPopup]);

  const currentFront = WHEEL_ITEMS[activeIdx] ?? WHEEL_ITEMS[0];
  const activePopup = popupIdx !== null ? WHEEL_ITEMS[popupIdx] ?? null : null;

  return (
    <section
      ref={sectionRef}
      className="bg-[#24231F] text-[#FFFFFF] py-16 sm:py-20 lg:py-28 border-b border-[#FFFFFF]/10 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-4 space-y-6">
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

            {/* Active Title & Wheel Navigation (Number counter removed) */}
            <div className="flex items-center justify-between gap-4 border-t border-b border-[#FFFFFF]/12 py-3.5">
              <div className="min-w-0">
                <span className="block font-heading text-sm sm:text-base font-semibold text-[#FFFFFF] truncate">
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

          {/* Right Expanded Interactive Works Wheel Stage */}
          <div className="lg:col-span-8">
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
              className="relative h-[440px] sm:h-[580px] lg:h-[680px] w-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
            >
              {/* Static outer orbital frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[66%] w-[70%] rounded-full border border-[#FFFFFF]/10"
              />

              {/* Rotating Wheel Spokes & Dashed Inner Ring */}
              <div
                ref={rimRingRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[56%] w-[60%] rounded-full border border-dashed border-[#D97732]/35 will-change-transform"
              >
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#FFFFFF]/8" />
                <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-[#FFFFFF]/8" />
                <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D97732]/50 bg-[#24231F]/90 flex items-center justify-center">
                  <span className="h-3 w-3 rounded-full bg-[#D97732]" />
                </span>
              </div>

              {/* Larger Orbiting Work Cards (Click opens full-image Popup with Minus/Plus zoom) */}
              {WHEEL_ITEMS.map((item, idx) => {
                const isFront = idx === activeIdx;
                return (
                  <button
                    key={`${item.id}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      if (dragDistRef.current > 8) return;
                      focusAndOpenItem(idx);
                    }}
                    aria-label={`View full image: ${item.title}`}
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
                      sizes="(max-width: 640px) 220px, (max-width: 1024px) 300px, 380px"
                      loading="eager"
                      draggable={false}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#20201D]/92 via-[#20201D]/45 to-transparent p-3 sm:p-4">
                      <span className="block text-[11px] sm:text-xs font-semibold text-[#FFFAF0] line-clamp-1">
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

      {/* Full-Image Popup with Minus / Plus Zoom Controls */}
      <Dialog
        open={Boolean(activePopup)}
        onOpenChange={(open) => {
          if (!open) {
            setPopupIdx(null);
            setZoomScale(1);
          }
        }}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#FFFAF0]">
          {activePopup && (
            <motion.div
              key={activePopup.image}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              {/* Top Toolbar with Minus / Plus Zoom Options */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E0D4] bg-[#FFFFFF] px-5 py-4 pr-14">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D97732]">
                  {activePopup.title}
                </p>

                <div className="inline-flex items-center border border-[#E8E0D4] bg-[#FFFAF0]">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomScale((z) =>
                        Math.max(0.75, Number((z - 0.25).toFixed(2)))
                      )
                    }
                    aria-label="Zoom out image (minus)"
                    className="inline-flex h-8 w-8 items-center justify-center text-[#20201D] hover:text-[#D97732] transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2.5 text-[11px] font-semibold text-[#69665F] tabular-nums">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomScale((z) =>
                        Math.min(2, Number((z + 0.25).toFixed(2)))
                      )
                    }
                    aria-label="Zoom in image (plus)"
                    className="inline-flex h-8 w-8 items-center justify-center text-[#20201D] hover:text-[#D97732] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Full Uncropped Image View (`object-contain`) */}
              <div className="relative flex items-center justify-center bg-[#24231F] min-h-[280px] h-[52vh] sm:h-[60vh] overflow-hidden p-3">
                <div
                  className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  <Image
                    src={activePopup.image}
                    alt={activePopup.imageAlt}
                    fill
                    sizes="(max-width: 900px) 92vw, 840px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Description & Prev/Next Controls */}
              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <DialogTitle className="editorial-h3 text-[#20201D]">
                    {activePopup.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-[#69665F] mt-1.5 leading-relaxed">
                    {activePopup.description}
                  </DialogDescription>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E8E0D4]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepPopup(-1)}
                      className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPopup(1)}
                      className="inline-flex items-center gap-1.5 border border-[#E8E0D4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <CtaLink href="/our-machinery" size="default">
                    Explore Our Machinery
                  </CtaLink>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
