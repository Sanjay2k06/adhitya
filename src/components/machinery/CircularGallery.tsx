"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CircularItem {
  capabilityLabel: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
}

const CAPABILITY_GALLERY: CircularItem[] = [
  {
    capabilityLabel: "Direct Print",
    name: "UV Flatbed Printing",
    summary:
      "Supports rigid and sheet-based brand graphics with consistent colour reproduction across indoor and outdoor applications.",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "UV Flatbed Printing production output for Renault",
  },
  {
    capabilityLabel: "Precision Cutting",
    name: "CNC Router",
    summary:
      "Shapes structural panels, dimensional lettering, and custom exhibition components cleanly in-house.",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt: "CNC routed 3D dimensional letters for Swiggy Instamart",
  },
  {
    capabilityLabel: "Large-Format Print",
    name: "Eco-Solvent Printing",
    summary:
      "Produces crisp, rich graphics suited for retail interiors, wall murals, standees, and close-viewing displays.",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Eco-Solvent Printing retail interior wall mural",
  },
  {
    capabilityLabel: "Outdoor Graphics",
    name: "Solvent Printing",
    summary:
      "Delivers durable wide-format output engineered for hoardings, transit branding, and high-exposure outdoor campaigns.",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Solvent Printing outdoor hoarding campaign graphics",
  },
  {
    capabilityLabel: "Detailed Fabrication",
    name: "Laser Cutting Machine",
    summary:
      "Executes fine-edge profiles for illuminated signage, acrylic branding elements, and bespoke display trims.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Laser cutting precision 3D storefront signage for Tasva",
  },
  {
    capabilityLabel: "Vinyl Finishing",
    name: "Vinyl Cutting Plotter",
    summary:
      "Cuts precision decals, directional markings, fleet graphics, and storefront window lettering.",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Vinyl Cutting Plotter fleet transit wrap finishing",
  },
  {
    capabilityLabel: "Print Finishing",
    name: "Lamination Machine",
    summary:
      "Applies protective matte and gloss laminations to extend surface life and safeguard printed campaign visuals.",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Weather-protected laminated architectural facade graphics",
  },
  {
    capabilityLabel: "Fabrication",
    name: "Bending Machine",
    summary:
      "Forms clean structural metal profiles and brackets required for signage housings and custom fabrication builds.",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Structural metal frame assembly for Ramaiah Hospital sky-sign",
  },
  {
    capabilityLabel: "Finishing",
    name: "Eyelet Machine",
    summary:
      "Secures uniform, tension-ready grommet finishing for large-scale outdoor banners, wraps, and frame installations.",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Tensioned exhibition booth graphics finished for Eurogrip",
  },
];

const TOTAL = CAPABILITY_GALLERY.length;

export function CircularGallery() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const stRef = React.useRef<ScrollTrigger | null>(null);
  const isPinnedRef = React.useRef(false);
  const dragStartX = React.useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [stepX, setStepX] = React.useState(240);

  React.useEffect(() => {
    const updateSpacing = () => {
      const w = window.innerWidth;
      setStepX(Math.min(240, Math.max(108, w * 0.23)));
    };
    const raf = window.requestAnimationFrame(updateSpacing);
    window.addEventListener("resize", updateSpacing);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateSpacing);
    };
  }, []);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "+=3400",
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            isPinnedRef.current = self.isActive;
          },
          onUpdate: (self) => {
            const idx = Math.min(TOTAL - 1, Math.floor(self.progress * TOTAL));
            setActiveIdx(idx);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                1 / TOTAL,
                (idx + 1) / TOTAL
              )})`;
            }
          },
        });

        stRef.current = st;
      });
    }, section);

    const handleWheel = (e: WheelEvent) => {
      const st = stRef.current;
      if (!st || !isPinnedRef.current) return;

      const p = st.progress;
      if ((e.deltaY > 0 && p >= 0.985) || (e.deltaY < 0 && p <= 0.015)) {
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
  }, []);

  const rotateBy = React.useCallback((delta: number) => {
    setActiveIdx((prev) => {
      const next = (prev + delta + TOTAL) % TOTAL;
      const st = stRef.current;
      if (st && isPinnedRef.current) {
        const targetY =
          st.start + ((next + 0.25) / TOTAL) * (st.end - st.start);
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      return next;
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 36) {
      rotateBy(diff < 0 ? 1 : -1);
    }
  };

  const activeItem = CAPABILITY_GALLERY[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFAF0] min-h-[100dvh] lg:h-screen pt-16 pb-6 lg:pt-24 lg:pb-8 border-b border-[#E8E0D4] overflow-hidden flex flex-col justify-between"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 flex-1 flex flex-col justify-between min-h-0">
        {/* Top Compact Header (Clear of sticky navbar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-bold italic tracking-tight text-[#20201D] leading-[1.04]">
              Powered by precision. Built in-house.
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <p className="text-sm sm:text-base italic text-[#69665F] leading-snug max-w-md lg:text-right">
              A closer look at the machinery behind our print, fabrication and
              campaign production capabilities.
            </p>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="my-3 h-[2px] w-full bg-[#E8E0D4] overflow-hidden shrink-0">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#D97732] transition-transform duration-300"
            style={{ transform: `scaleX(${(activeIdx + 1) / TOTAL})` }}
          />
        </div>

        {/* Viewport-Fitted 3D Rotating Circular Gallery */}
        <div
          role="region"
          aria-label="Interactive circular machinery gallery"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") rotateBy(1);
            if (e.key === "ArrowLeft") rotateBy(-1);
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative h-[300px] sm:h-[360px] lg:h-[clamp(320px,46vh,460px)] w-full flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#D97732] shrink-0"
          style={{ perspective: "1500px" }}
        >
          {CAPABILITY_GALLERY.map((item, idx) => {
            let offset = idx - activeIdx;
            if (offset > TOTAL / 2) offset -= TOTAL;
            if (offset < -TOTAL / 2) offset += TOTAL;

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = absOffset <= 3;

            const angleDeg = offset * 24;
            const translateX = offset * stepX;
            const translateY = Math.pow(absOffset, 1.45) * 12;
            const translateZ = -absOffset * 145;
            const scale = isCenter ? 1 : Math.max(0.68, 1 - absOffset * 0.13);

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`${item.capabilityLabel} — ${item.name}`}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${-angleDeg}deg) scale(${scale})`,
                  zIndex: TOTAL - absOffset,
                  opacity: visible
                    ? isCenter
                      ? 1
                      : Math.max(0.32, 1 - absOffset * 0.22)
                    : 0,
                  pointerEvents: visible ? "auto" : "none",
                }}
                className={cn(
                  "absolute w-[84vw] max-w-[580px] max-h-full aspect-[16/10] overflow-hidden border bg-[#24231F] shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#D97732]",
                  isCenter ? "border-[#D97732]" : "border-[#E8E0D4]"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 84vw, 580px"
                  loading="eager"
                  className={cn(
                    "object-cover transition-all duration-700",
                    isCenter
                      ? "grayscale-0 scale-100"
                      : "grayscale-[75%] scale-105"
                  )}
                />
                {/* Show title overlay only on center card so side cards remain crisp */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24231F]/95 via-[#24231F]/55 to-transparent p-5 sm:p-7 transition-opacity duration-300",
                    isCenter ? "opacity-100" : "opacity-0"
                  )}
                >
                  <span className="block text-[11px] font-semibold uppercase italic tracking-[0.18em] text-[#D97732] mb-1">
                    {item.capabilityLabel}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold italic text-[#FFFFFF] leading-tight">
                    {item.capabilityLabel} — {item.name}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Active Machine Summary (Always completely visible above bottom fold) */}
        <div className="mx-auto max-w-3xl text-center space-y-1.5 border-t border-[#E8E0D4] pt-4 shrink-0">
          <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold italic text-[#20201D]">
            {activeItem.capabilityLabel} — {activeItem.name}
          </h3>
          <p className="text-sm sm:text-base italic text-[#69665F] leading-relaxed">
            {activeItem.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
