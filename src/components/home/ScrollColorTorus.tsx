"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const GeometricPrismCanvas = dynamic(
  () =>
    import("@/components/three/GeometricPrismCanvas").then(
      (mod) => mod.GeometricPrismCanvas
    ),
  { ssr: false }
);

export function ScrollColorTorus() {
  const scrollProgressRef = React.useRef(0);
  const barRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = progress;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-5 z-30 hidden sm:flex flex-col items-center gap-1.5 rounded-sm border border-[#E8E0D4] bg-[#FFFAF0]/90 backdrop-blur-sm p-2 shadow-sm"
    >
      <div className="h-16 w-16">
        <GeometricPrismCanvas
          variant="light"
          interactive={false}
          scrollProgressRef={scrollProgressRef}
          className="h-full w-full"
        />
      </div>
      <div className="h-[2px] w-14 bg-[#E8E0D4] overflow-hidden">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-[#D97732]"
          style={{ transform: "scaleX(0.08)" }}
        />
      </div>
    </div>
  );
}
