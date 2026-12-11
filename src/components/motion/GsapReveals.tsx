"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface GsapTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "lines" | "chars" | "words";
  lines?: string[];
  className?: string;
  delay?: number;
  immediate?: boolean;
  waitForSplash?: boolean;
}

export function GsapTextReveal({
  text,
  as = "h2",
  mode = "lines",
  lines,
  className,
  delay = 0,
  immediate = false,
  waitForSplash = false,
}: GsapTextRevealProps) {
  const rootRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let played = false;
    let fallbackTimer: number | undefined;
    let cleanupListener: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-reveal-unit]");
      if (targets.length === 0) return;

      const animVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: waitForSplash
          ? 0.34
          : mode === "chars"
          ? 0.65
          : 0.72,
        stagger: waitForSplash
          ? mode === "chars"
            ? 0.008
            : 0.014
          : mode === "chars"
          ? 0.022
          : mode === "words"
          ? 0.032
          : 0.08,
        delay,
        ease: "power3.out",
      };

      gsap.set(targets, { yPercent: 100, opacity: 0 });

      const playSplit = () => {
        if (played) return;
        played = true;
        if (fallbackTimer) window.clearTimeout(fallbackTimer);
        gsap.fromTo(
          targets,
          { yPercent: 100, opacity: 0 },
          animVars
        );
      };

      if (waitForSplash) {
        const onSplashExit = () => playSplit();
        window.addEventListener("ao-splash-exit", onSplashExit, { once: true });
        cleanupListener = () =>
          window.removeEventListener("ao-splash-exit", onSplashExit);
        // Fallback safety so hero text is never stranded if no splash runs
        fallbackTimer = window.setTimeout(playSplit, 2400);
      } else if (immediate) {
        gsap.to(targets, animVars);
      } else {
        gsap.to(targets, {
          ...animVars,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, el);

    return () => {
      if (cleanupListener) cleanupListener();
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, [delay, immediate, mode, waitForSplash]);

  const Tag = as;

  if (mode === "chars") {
    const segmentLines = lines ?? [text];
    return (
      <Tag
        ref={rootRef as React.RefObject<HTMLHeadingElement>}
        aria-label={text}
        className={cn(className)}
      >
        {segmentLines.map((line, lineIdx) => (
          <span
            key={`${line}-${lineIdx}`}
            aria-hidden="true"
            className="block overflow-hidden pb-[0.06em]"
          >
            {line.split(" ").map((word, wordIdx, arr) => (
              <span
                key={`${word}-${wordIdx}`}
                className="inline-block whitespace-nowrap"
              >
                {Array.from(word).map((ch, chIdx) => (
                  <span
                    key={`${ch}-${chIdx}`}
                    data-reveal-unit
                    className="inline-block will-change-transform"
                  >
                    {ch}
                  </span>
                ))}
                {wordIdx < arr.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </span>
        ))}
      </Tag>
    );
  }

  if (mode === "words") {
    const words = text.split(" ");
    return (
      <Tag
        ref={rootRef as React.RefObject<HTMLHeadingElement>}
        aria-label={text}
        className={cn(className)}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top mr-[0.26em] pb-[0.04em]"
          >
            <span data-reveal-unit className="inline-block will-change-transform">
              {word}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  const lineItems = lines ?? [text];
  return (
    <Tag
      ref={rootRef as React.RefObject<HTMLHeadingElement>}
      className={cn(className)}
    >
      {lineItems.map((line, idx) => (
        <span
          key={`${line}-${idx}`}
          className="block overflow-hidden pb-[0.06em]"
        >
          <span data-reveal-unit className="block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface GsapImageRevealProps {
  src: string;
  alt: string;
  direction?: "vertical" | "horizontal" | "circle";
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  immediate?: boolean;
  delay?: number;
  className?: string;
  imageClassName?: string;
}

export function GsapImageReveal({
  src,
  alt,
  direction = "vertical",
  aspectClassName = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  immediate = false,
  delay = 0,
  className,
  imageClassName,
}: GsapImageRevealProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const wrapper = wrapperRef.current;
    const frame = frameRef.current;
    if (!wrapper || !frame) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const initialClip =
      direction === "horizontal"
        ? "inset(0% 100% 0% 0%)"
        : direction === "circle"
        ? "circle(0% at 50% 50%)"
        : "inset(100% 0% 0% 0%)";

    const finalClip =
      direction === "circle"
        ? "circle(75% at 50% 50%)"
        : "inset(0% 0% 0% 0%)";

    const ctx = gsap.context(() => {
      gsap.set(frame, {
        clipPath: initialClip,
        scale: 1.07,
        opacity: 0.9,
        filter: "grayscale(100%) saturate(0.25)",
      });

      const tweenVars: gsap.TweenVars = {
        clipPath: finalClip,
        scale: 1,
        opacity: 1,
        filter: "grayscale(0%) saturate(1)",
        duration: 1.15,
        delay,
        ease: "power3.out",
      };

      if (immediate) {
        gsap.to(frame, tweenVars);
      } else {
        gsap.to(frame, {
          ...tweenVars,
          scrollTrigger: {
            trigger: wrapper,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, wrapper);

    return () => ctx.revert();
  }, [delay, direction, immediate]);

  return (
    <div
      ref={wrapperRef}
      className={cn("relative overflow-hidden bg-[#F5EFE3]", aspectClassName, className)}
    >
      <div ref={frameRef} className="relative h-full w-full will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading="eager"
          decoding="async"
          quality={75}
          className={cn("object-cover", imageClassName)}
        />
      </div>
    </div>
  );
}

interface GsapCountUpProps {
  target: number;
  suffix: string;
  fallbackDisplay: string;
}

export function GsapCountUp({
  target,
  suffix,
  fallbackDisplay,
}: GsapCountUpProps) {
  const spanRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.textContent = fallbackDisplay;
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      el.textContent = `0${suffix}`;
      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.val)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = fallbackDisplay;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [fallbackDisplay, suffix, target]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {fallbackDisplay}
    </span>
  );
}
