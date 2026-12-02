"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const KNOCKOUT_STACK_IMAGES = [
  { src: "/images/projects/3d-signages/namma-adigas-1.jpeg", alt: "Illuminated 3D restaurant facade signage for Namma Adigas" },
  { src: "/images/projects/euro-grip/euro-grip-1.png", alt: "Custom Eurogrip tyre display standee and activation unit" },
  { src: "/images/projects/subway/subway1.jpeg", alt: "Subway quick-service retail storefront illumination and fascia" },
  { src: "/images/projects/neelkanth-gold-diamonds/neelkanth-3.jpeg", alt: "Neelkanth Gold and Diamonds vertical showroom entrance branding" },
  { src: "/images/projects/3d-signages/nova-life-hospital-1.jpeg", alt: "Nova Life Hospital architectural pylon and 3D signage installation" },
  { src: "/images/projects/3d-signages/ramaiah-hospital-2.jpeg", alt: "Ramaiah Hospital exterior wayfinding and illuminated signage" },
] as const;

const SPLASH_THEMES = [
  { id: "charcoal", label: "Charcoal", bg: "#24231F", fg: "#FFFAF0", muted: "rgba(255,250,240,0.65)", dot: "#24231F" },
  { id: "ivory", label: "Warm White", bg: "#FFFAF0", fg: "#20201D", muted: "rgba(32,32,29,0.65)", dot: "#FFFAF0" },
  { id: "beige", label: "Sand", bg: "#F5EFE3", fg: "#20201D", muted: "rgba(32,32,29,0.65)", dot: "#F5EFE3" },
] as const;

export function RouteSplashTransition() {
  const pathname = usePathname();
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const topShutterRef = React.useRef<HTMLDivElement>(null);
  const bottomShutterRef = React.useRef<HTMLDivElement>(null);
  const routeBrandRef = React.useRef<HTMLDivElement>(null);
  const taglineRef = React.useRef<HTMLParagraphElement>(null);

  const knockoutStageRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [themeIdx, setThemeIdx] = React.useState(0);
  const [replaySeed, setReplaySeed] = React.useState(0);
  const [startsOpaque] = React.useState(() => pathname === "/");
  const isFirstRenderRef = React.useRef(true);
  const dismissKnockoutFnRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    const overlay = overlayRef.current;
    const topShutter = topShutterRef.current;
    const bottomShutter = bottomShutterRef.current;
    const routeBrand = routeBrandRef.current;
    const tagline = taglineRef.current;
    const knockoutStage = knockoutStageRef.current;

    if (!overlay || !topShutter || !bottomShutter || !routeBrand || !tagline || !knockoutStage) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(overlay, { autoAlpha: 0 });
      return;
    }

    const isInitial = isFirstRenderRef.current;
    isFirstRenderRef.current = false;

    // FIRST VISIT / RELOAD ON HOME PAGE ONLY: Knockout Photo-Stack Loading Splash
    if (isInitial && pathname === "/") {
      let dismissed = false;

      const ctx = gsap.context(() => {
        gsap.set(overlay, { autoAlpha: 1, xPercent: 0 });
        gsap.set([topShutter, bottomShutter, routeBrand, tagline], { autoAlpha: 0 });
        gsap.set(knockoutStage, { autoAlpha: 1 });

        const cards = cardRefs.current.filter(Boolean);
        const spread =
          typeof window !== "undefined" && window.innerWidth < 640
            ? 20
            : typeof window !== "undefined" && window.innerWidth < 1024
            ? 32
            : 44;

        // Stack starts centered, fans out dynamically, then reverses stack order to reveal collection
        gsap.set(cards, {
          scale: 0.85,
          opacity: 0,
          y: 40,
          rotation: (i: number) => (i - 2.5) * 6,
        });

        const exitToHero = () => {
          if (dismissed) return;
          dismissed = true;
          window.dispatchEvent(new CustomEvent("ao-splash-exit"));
          gsap.to(overlay, {
            xPercent: -100,
            duration: 0.72,
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(overlay, { autoAlpha: 0, xPercent: 0 });
              gsap.set(knockoutStage, { autoAlpha: 0 });
            },
          });
        };

        dismissKnockoutFnRef.current = exitToHero;

        const tl = gsap.timeline({
          onComplete: exitToHero,
        });

        tl.to(
          cards,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            x: (i: number) => (i - 2.5) * spread,
            rotation: (i: number) => (i - 2.5) * 4.5,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
          },
          0.1
        )
          // Reverse stack fan cleanly
          .to(
            cards,
            {
              x: (i: number) => (2.5 - i) * (spread * 0.72),
              rotation: (i: number) => (2.5 - i) * 3,
              scale: 0.94,
              duration: 0.45,
              stagger: 0.04,
              ease: "power2.inOut",
            },
            0.95
          )
          .to({}, { duration: 0.35 });
      }, overlay);

      return () => {
        dismissKnockoutFnRef.current = null;
        ctx.revert();
      };
    }

    // SUBSEQUENT ROUTE NAVIGATION: Fast Seamless Shutter Blink (No crossover lines, italic Aditya Outdoors text)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlay, { autoAlpha: 0 });
        },
      });

      gsap.set(overlay, { autoAlpha: 1, xPercent: 0 });
      gsap.set(knockoutStage, { autoAlpha: 0 });
      gsap.set([topShutter, bottomShutter], { autoAlpha: 1 });
      gsap.set(routeBrand, { autoAlpha: 1, opacity: 0, scale: 0.92, scaleY: 1 });
      gsap.set(tagline, { autoAlpha: 1, opacity: 0, y: 10 });

      if (isInitial) {
        gsap.set(topShutter, { yPercent: 0 });
        gsap.set(bottomShutter, { yPercent: 0 });
      } else {
        gsap.set(topShutter, { yPercent: -100 });
        gsap.set(bottomShutter, { yPercent: 100 });
        tl.to(
          [topShutter, bottomShutter],
          {
            yPercent: 0,
            duration: 0.24,
            ease: "power3.out",
          },
          0
        );
      }

      tl.to(
        routeBrand,
        {
          opacity: 1,
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        },
        isInitial ? 0.04 : 0.16
      )
        .to(
          tagline,
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          },
          "<0.04"
        )
        .to(routeBrand, {
          scaleY: 0.08,
          opacity: 0.45,
          duration: 0.11,
          ease: "power2.in",
        })
        .to(routeBrand, {
          scaleY: 1,
          opacity: 1,
          duration: 0.13,
          ease: "power2.out",
        })
        .to(
          [routeBrand, tagline],
          {
            opacity: 0,
            duration: 0.16,
            ease: "power2.in",
          },
          "+=0.12"
        )
        .to(
          topShutter,
          {
            yPercent: -100,
            duration: 0.4,
            ease: "power3.inOut",
            onStart: () => {
              window.dispatchEvent(new CustomEvent("ao-splash-exit"));
            },
          },
          "<0.04"
        )
        .to(
          bottomShutter,
          {
            yPercent: 100,
            duration: 0.4,
            ease: "power3.inOut",
          },
          "<"
        );
    }, overlay);

    return () => {
      ctx.revert();
    };
  }, [pathname, replaySeed]);

  const activeTheme = SPLASH_THEMES[themeIdx] ?? SPLASH_THEMES[0];

  const handleReplay = () => {
    isFirstRenderRef.current = true;
    setReplaySeed((s) => s + 1);
  };

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={
        startsOpaque
          ? { opacity: 1, visibility: "visible" }
          : { opacity: 0, visibility: "hidden" }
      }
      className="pointer-events-auto fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* MODE A: INITIAL KNOCKOUT PHOTO-STACK LOADING PAGE (Immediate SSR paint on /) */}
      <div
        ref={knockoutStageRef}
        onWheel={() => dismissKnockoutFnRef.current?.()}
        style={{
          backgroundColor: activeTheme.bg,
          color: activeTheme.fg,
          opacity: startsOpaque ? 1 : 0,
          visibility: startsOpaque ? "visible" : "hidden",
        }}
        className="absolute inset-0 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-10 transition-colors duration-300"
      >
        {/* Top Row: 3 Theme Switchers & Replay (Percentage removed) */}
        <div className="flex items-center justify-end gap-3">
          <div className="flex items-center gap-1.5" aria-label="Splash theme selector">
            {SPLASH_THEMES.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                title={t.label}
                onClick={() => setThemeIdx(idx)}
                style={{ backgroundColor: t.dot }}
                className={cn(
                  "h-5 w-5 rounded-full border transition-transform cursor-pointer",
                  idx === themeIdx
                    ? "border-[#D97732] scale-115"
                    : "border-[#D97732]/40 opacity-75 hover:opacity-100"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleReplay}
            title="Replay opening"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D97732]/40 text-[#D97732] hover:bg-[#D97732] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Center Knockout Display + Reversing Photo Stack */}
        <div className="relative flex-1 flex flex-col items-center justify-center my-4">
          <div className="relative h-[220px] sm:h-[290px] lg:h-[340px] w-full flex items-center justify-center">
            {KNOCKOUT_STACK_IMAGES.map((item, idx) => (
              <div
                key={item.src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ zIndex: idx + 1, opacity: 0 }}
                className="absolute w-[160px] sm:w-[220px] lg:w-[260px] aspect-[3/4] overflow-hidden border border-[#D97732]/45 bg-[#24231F] shadow-2xl will-change-transform"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="260px"
                  priority
                  className="object-cover"
                />
              </div>
            ))}

            {/* Enlarged Knockout Title Layer */}
            <div className="relative z-30 pointer-events-none text-center mix-blend-difference px-4">
              <h2 className="font-heading italic font-extrabold uppercase text-[clamp(2.8rem,12.5vw,10rem)] tracking-tighter leading-[0.88] text-[#FFFFFF]">
                ADITYA
                <br />
                OUTDOORS
              </h2>
            </div>
          </div>
        </div>

        {/* Bottom Row: Tagline Only (Enter Experience button removed) */}
        <div className="flex items-center justify-center">
          <p
            style={{ color: activeTheme.muted }}
            className="text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-[0.26em] text-center"
          >
            Brands. Beyond Spaces.
          </p>
        </div>
      </div>

      {/* MODE B: SUBSEQUENT ROUTE NAVIGATION BLINK SHUTTER (Hidden during initial Mode A paint) */}
      <div
        ref={topShutterRef}
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[51%] bg-[#24231F]"
      />
      <div
        ref={bottomShutterRef}
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[51%] bg-[#24231F]"
      />

      <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <div
          ref={routeBrandRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="origin-center will-change-transform"
        >
          <span className="font-heading italic font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#FFFAF0] select-none">
            Aditya Outdoors
          </span>
        </div>
        <p
          ref={taglineRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="mt-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D97732]"
        >
          Brands. Beyond Spaces.
        </p>
      </div>
    </div>
  );
}
