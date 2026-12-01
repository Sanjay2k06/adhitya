"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface BtlServiceItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

function DottedChevronArrow({ direction }: { direction: "left" | "right" }) {
  const dots =
    direction === "left"
      ? [
          [15, 6],
          [12, 9],
          [9, 12],
          [12, 15],
          [15, 18],
        ]
      : [
          [9, 6],
          [12, 9],
          [15, 12],
          [12, 15],
          [9, 18],
        ];

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
    >
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.65" />
      ))}
    </svg>
  );
}

export function BtlCollectionSurfer({ items }: { items: BtlServiceItem[] }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const autoPosRef = React.useRef(0);
  const scrollPosRef = React.useRef(0);
  const manualOffsetRef = React.useRef(0);
  const pausedRef = React.useRef(false);
  const hoveredIdxRef = React.useRef<number | null>(null);
  const dragStartXRef = React.useRef<number | null>(null);
  const didDragRef = React.useRef(false);

  const [modalItem, setModalItem] = React.useState<BtlServiceItem | null>(null);

  const total = items.length;

  // Scroll-driven contribution via GSAP ScrollTrigger
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top 85%",
        end: "bottom 15%",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollPosRef.current = self.progress * 2.5;
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Smooth auto-sliding + 3D perspective surfer rendering loop
  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current && !modalItem) {
        autoPosRef.current += dt * 0.28;
      }

      const virtualCenter =
        autoPosRef.current + scrollPosRef.current + manualOffsetRef.current;

      const trackWidth = trackRef.current?.clientWidth || 1000;
      const stepX = Math.min(240, Math.max(110, trackWidth * 0.24));

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;

        let offset = (idx - virtualCenter) % total;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const absOffset = Math.abs(offset);
        const isFront = absOffset < 0.55;
        const isHovered = hoveredIdxRef.current === idx;
        const visible = absOffset <= 2.7;

        const translateX = offset * stepX;
        const translateY =
          offset * -16 + (isHovered ? -18 : isFront ? -6 : 0);
        const translateZ = -absOffset * 145 + (isHovered ? 48 : 0);
        const rotateY = -20 + offset * 4;
        const scale = isHovered
          ? 1.04
          : Math.max(0.68, 1 - absOffset * 0.12);

        el.style.transform = `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
        el.style.zIndex = `${Math.round(40 - absOffset * 8 + (isHovered ? 18 : 0))}`;
        el.style.opacity = visible
          ? `${isFront || isHovered ? 1 : Math.max(0.36, 1 - absOffset * 0.24)}`
          : "0";
        el.style.pointerEvents = visible ? "auto" : "none";
        el.style.borderColor =
          isHovered || isFront ? "#D97732" : "#E8E0D4";
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [modalItem, total]);

  const stepManual = (delta: number) => {
    manualOffsetRef.current += delta;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    if (Math.abs(e.clientX - dragStartXRef.current) > 10) {
      didDragRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const diff = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(diff) > 36) {
      stepManual(diff < 0 ? 1 : -1);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        hoveredIdxRef.current = null;
      }}
      className="relative"
    >
      {/* Auto-Sliding & Scroll-Driven 3D Perspective Track */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative h-[340px] sm:h-[420px] lg:h-[460px] w-full overflow-hidden border border-[#E8E0D4] bg-[#FFFAF0]/60 flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ perspective: "1400px" }}
      >
        {items.map((item, idx) => (
          <button
            key={item.title}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onMouseEnter={() => {
              hoveredIdxRef.current = idx;
            }}
            onMouseLeave={() => {
              hoveredIdxRef.current = null;
            }}
            onClick={() => {
              if (!didDragRef.current) {
                setModalItem(item);
              }
            }}
            aria-label={`View ${item.title}`}
            className={cn(
              "group absolute w-[78vw] max-w-[420px] bg-[#FFFFFF] border border-[#E8E0D4] shadow-2xl overflow-hidden text-left transition-[border-color] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732] will-change-transform"
            )}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24231F]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 78vw, 420px"
                loading="eager"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-heading text-lg font-semibold text-[#20201D] group-hover:text-[#A64B27] transition-colors">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#69665F] line-clamp-2">
                {item.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Dotted Chevron Left / Right Navigation */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => stepManual(-1)}
          aria-label="Previous BTL service card"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] transition-colors duration-300 hover:border-[#D97732] hover:text-[#D97732] cursor-pointer"
        >
          <DottedChevronArrow direction="left" />
        </button>
        <button
          type="button"
          onClick={() => stepManual(1)}
          aria-label="Next BTL service card"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFFFF] text-[#20201D] transition-colors duration-300 hover:border-[#D97732] hover:text-[#D97732] cursor-pointer"
        >
          <DottedChevronArrow direction="right" />
        </button>
      </div>

      {/* Scroll-Safe Popup Modal (Works seamlessly with Lenis via data-lenis-prevent) */}
      <Dialog
        open={Boolean(modalItem)}
        onOpenChange={(open) => {
          if (!open) setModalItem(null);
        }}
      >
        <DialogContent>
          {modalItem && (
            <div className="space-y-6">
              <div className="pr-10">
                <Badge variant="accent" className="mb-3">
                  BELOW THE LINE
                </Badge>
                <DialogTitle className="editorial-h2 text-[#20201D]">
                  {modalItem.title}
                </DialogTitle>
                <DialogDescription className="mt-3 text-base text-[#69665F] leading-relaxed">
                  {modalItem.description}
                </DialogDescription>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E8E0D4] bg-[#F5EFE3]">
                <Image
                  src={modalItem.image}
                  alt={modalItem.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 820px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E0D4] pt-5">
                <span className="text-xs text-[#69665F]">
                  Aditya Outdoors • Below The Line Solutions
                </span>
                <CtaLink href="/contact" size="default">
                  Enquire About {modalItem.title}
                </CtaLink>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
