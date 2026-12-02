"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroScrollRevealImage() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!container || !frame || !img) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onSplashExit = () => revealImage();
    const fallbackTimer = window.setTimeout(revealImage, 2400);

    function revealImage() {
      window.clearTimeout(fallbackTimer);
      gsap.to(frame, {
        opacity: 1,
        duration: 0.55,
        delay: 0.24,
        ease: "power2.out",
      });
    }

    const ctx = gsap.context(() => {
      gsap.set(frame, {
        clipPath: "inset(4% 5% 4% 5%)",
        opacity: 0,
      });
      gsap.set(img, {
        scale: 1.06,
        filter: "grayscale(90%) contrast(1.05)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 78%",
          end: "center 38%",
          scrub: 0.65,
        },
      });

      tl.to(
        frame,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power2.out",
        },
        0
      ).to(
        img,
        {
          scale: 1,
          filter: "grayscale(0%) contrast(1)",
          ease: "power2.out",
        },
        0
      );
    }, container);

    window.addEventListener("ao-splash-exit", onSplashExit, { once: true });

    return () => {
      window.removeEventListener("ao-splash-exit", onSplashExit);
      window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      <div
        ref={frameRef}
        className="relative w-full h-[52vh] sm:h-[64vh] lg:h-[78vh] overflow-hidden bg-[#F5EFE3]"
      >
        <Image
          ref={imgRef}
          src="/images/hero-home.jpg"
          alt="Architectural outdoor brand environment by Aditya Outdoors at golden hour"
          fill
          sizes="100vw"
          priority
          className="object-cover will-change-transform"
        />
      </div>
    </div>
  );
}
