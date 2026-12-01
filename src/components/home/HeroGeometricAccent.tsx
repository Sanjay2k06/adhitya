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

export function HeroGeometricAccent() {
  const scrollProgressRef = React.useRef(0.35);

  React.useEffect(() => {
    const onScroll = () => {
      const ratio = Math.min(1, Math.max(0.35, 0.35 + window.scrollY / 600));
      scrollProgressRef.current = ratio;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0">
      <GeometricPrismCanvas
        variant="light"
        interactive
        scrollProgressRef={scrollProgressRef}
        className="h-full w-full"
      />
    </div>
  );
}
