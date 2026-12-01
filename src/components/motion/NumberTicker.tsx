"use client";

import * as React from "react";
import { animate, useInView } from "framer-motion";

interface NumberTickerProps {
  target: number;
  suffix: string;
  fallbackDisplay: string;
}

export function NumberTicker({
  target,
  suffix,
  fallbackDisplay,
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.textContent = fallbackDisplay;
      return;
    }

    const controls = animate(0, target, {
      duration: 1.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        el.textContent = `${Math.round(latest)}${suffix}`;
      },
      onComplete: () => {
        el.textContent = fallbackDisplay;
      },
    });

    return () => controls.stop();
  }, [fallbackDisplay, inView, suffix, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {fallbackDisplay}
    </span>
  );
}
