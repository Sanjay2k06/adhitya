"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AtlServiceItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export function AtlTiltedGridStream({ items }: { items: AtlServiceItem[] }) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const offsetRef = React.useRef<number>(0);
  const pausedRef = React.useRef<boolean>(false);

  const [selectedItem, setSelectedItem] = React.useState<AtlServiceItem | null>(
    null
  );

  // Duplicate list twice for seamless continuous horizontal stream
  const streamItems = React.useMemo(() => [...items, ...items], [items]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const CARD_WIDTH = 340;
    const GAP = 28;
    const STEP = CARD_WIDTH + GAP;
    const LOOP_WIDTH = items.length * STEP;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!prefersReduced && !pausedRef.current && !selectedItem) {
        offsetRef.current = (offsetRef.current + dt * 58) % LOOP_WIDTH;
      }

      const stageWidth = stage.clientWidth || 1200;
      const halfWidth = stageWidth / 2;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;

        // Compute wrapped X relative to center of stage
        let rawX = idx * STEP - offsetRef.current;
        while (rawX < -LOOP_WIDTH / 2) rawX += LOOP_WIDTH;
        while (rawX > LOOP_WIDTH / 2) rawX -= LOOP_WIDTH;

        const norm = Math.max(-1.25, Math.min(1.25, rawX / Math.max(320, halfWidth)));
        // Curved concave/forward bend: center sits back subtly while edges bend forward toward viewer
        const rotateY = -norm * 24;
        const translateZ = Math.pow(Math.abs(norm), 1.65) * 120 - 30;
        const translateY = Math.pow(Math.abs(norm), 1.8) * 18;
        const edgeOpacity = Math.max(0.05, 1 - Math.pow(Math.abs(norm), 2.1) * 0.88);

        cardEl.style.transform = `translate3d(${rawX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg)`;
        cardEl.style.opacity = `${edgeOpacity}`;
        cardEl.style.zIndex = `${Math.round(50 - Math.abs(norm) * 20)}`;
      });

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [items.length, selectedItem]);

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative"
    >
      {/* Curved Streaming Row with Edge Fade */}
      <div
        ref={stageRef}
        style={{
          perspective: "1200px",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
        className="relative h-[380px] sm:h-[430px] w-full overflow-hidden flex items-center justify-center"
      >
        {streamItems.map((item, idx) => (
          <button
            key={`${item.title}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => setSelectedItem(item)}
            aria-label={`Inspect ${item.title}`}
            className="group absolute left-1/2 -ml-[170px] w-[340px] bg-[#FFFFFF] border border-[#E8E0D4] shadow-xl overflow-hidden text-left cursor-pointer hover:border-[#D97732] focus-visible:outline-2 focus-visible:outline-[#D97732] will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24231F]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="340px"
                loading="eager"
                decoding="async"
                quality={75}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#20201D] group-hover:text-[#A64B27] transition-colors">
                {item.title}
              </h3>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D97732]">
                View
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Click Card Pop-Up Inside Section with Description & Minus Close Option */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label={selectedItem.title}
            className="mt-6 mx-auto max-w-3xl border-2 border-[#D97732] bg-[#FFFFFF] shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 relative min-h-[220px] bg-[#24231F]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5 relative">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Minimize card"
                  className={cn(
                    "absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E8E0D4] bg-[#FFFAF0] text-[#20201D] hover:border-[#D97732] hover:bg-[#D97732] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  )}
                >
                  <Minus className="h-4 w-4" />
                </button>

                <div className="pr-10 space-y-3">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97732]">
                    ABOVE THE LINE
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#20201D]">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#69665F] leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E0D4] flex items-center justify-between text-xs text-[#69665F]">
                  <span>Click minus (−) to return to stream</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
