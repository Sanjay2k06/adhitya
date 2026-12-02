"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const FLYING_POSTERS = [
  {
    src: "/images/projects/renault/renault-branding-17.jpeg",
    alt: "Aditya Outdoors precision graphic printing and architectural interior finishing",
    label: "Studio & Strategy",
  },
  {
    src: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    alt: "Large-format outdoor hoarding structure along urban corridor",
    label: "Outdoor Media",
  },
  {
    src: "/images/projects/corporate-events/corporate-events-12.jpeg",
    alt: "Experiential corporate brand event production and spatial lighting",
    label: "Brand Activations",
  },
  {
    src: "/images/projects/euro-grip/eurogrip-stall-1.png",
    alt: "Custom exhibition pavilion crafted in metal, timber, and illuminated vinyl",
    label: "Pan-India Execution",
  },
];

export function AboutFlyingPosters() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [stepX, setStepX] = React.useState(78);

  React.useEffect(() => {
    const updateStep = () => {
      const w = containerRef.current?.clientWidth || window.innerWidth;
      setStepX(Math.min(78, Math.max(26, w * 0.13)));
    };
    const raf = window.requestAnimationFrame(updateStep);
    window.addEventListener("resize", updateStep);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateStep);
    };
  }, []);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FLYING_POSTERS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] sm:h-[480px] lg:h-[600px] w-full overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div className="relative h-full w-full flex items-center justify-center">
        {FLYING_POSTERS.map((poster, idx) => {
          const rawOffset = idx - activeIdx;
          const total = FLYING_POSTERS.length;
          // Wrap offset cleanly into [-1, 0, 1, 2] for smooth continuous cycling
          const offset =
            rawOffset > total / 2
              ? rawOffset - total
              : rawOffset < -total / 2
              ? rawOffset + total
              : rawOffset;

          const absOffset = Math.abs(offset);
          const isActive = offset === 0;

          const translateX = offset * stepX;
          const translateY = offset * -28 + (isActive ? 0 : absOffset * 10);
          const translateZ = isActive ? 50 : -absOffset * 120;
          const rotateY = offset * -14;
          const rotateX = offset * 5 + (isActive ? 0 : 4);
          const scale = isActive ? 1 : Math.max(0.76, 1 - absOffset * 0.12);
          const opacity = absOffset > 2 ? 0 : isActive ? 1 : 0.72;

          return (
            <button
              key={poster.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={poster.label}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex: FLYING_POSTERS.length - absOffset,
                opacity,
              }}
              className={cn(
                "absolute w-[84%] sm:w-[80%] aspect-[4/3] overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#D97732]"
              )}
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                sizes="(max-width: 1024px) 84vw, 44vw"
                loading="lazy"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
