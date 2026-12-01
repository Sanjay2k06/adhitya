"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";

const GeometricPrismCanvas = dynamic(
  () =>
    import("@/components/three/GeometricPrismCanvas").then(
      (mod) => mod.GeometricPrismCanvas
    ),
  { ssr: false }
);

const SESSION_KEY = "ao-splash-seen";

function subscribeNoop() {
  return () => {};
}

function getSplashSnapshot() {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reduced) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export function SplashScreen() {
  const shouldShowOnMount = React.useSyncExternalStore(
    subscribeNoop,
    getSplashSnapshot,
    () => false
  );
  const [dismissed, setDismissed] = React.useState(false);
  const visible = shouldShowOnMount && !dismissed;
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const logoRef = React.useRef<HTMLDivElement>(null);
  const taglineRef = React.useRef<HTMLParagraphElement>(null);

  const dismiss = React.useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    const overlay = overlayRef.current;
    if (!overlay) {
      setDismissed(true);
      return;
    }

    gsap.to(overlay, {
      yPercent: -100,
      duration: 0.72,
      ease: "power3.inOut",
      onComplete: () => setDismissed(true),
    });
  }, []);

  React.useEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    const logo = logoRef.current;
    const tagline = taglineRef.current;
    if (!overlay || !logo || !tagline) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          dismiss();
        },
      });

      tl.fromTo(
        logo,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          tagline,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.25"
        )
        .to({}, { duration: 0.75 });
    }, overlay);

    return () => ctx.revert();
  }, [dismiss, visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Aditya Outdoors brand introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#24231F] px-6 text-[#FFFAF0]"
    >
      <div className="w-40 h-40 sm:w-48 sm:h-48 mb-4">
        <GeometricPrismCanvas variant="dark" interactive={false} className="h-full w-full" />
      </div>

      <div ref={logoRef} className="text-center space-y-3">
        <div className="inline-flex items-center justify-center rounded-sm bg-[#FFFAF0] px-5 py-3 shadow-sm">
          <Image
            src="/images/aditya-outdoors-logo.png"
            alt="Aditya Outdoors"
            width={1024}
            height={237}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </div>
      </div>

      <p
        ref={taglineRef}
        className="mt-4 font-heading text-2xl sm:text-4xl font-semibold tracking-tight text-[#FFFAF0]"
      >
        Brands. Beyond Spaces.
      </p>

      <button
        type="button"
        onClick={dismiss}
        className="mt-10 border border-[#FFFFFF]/25 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFFAF0]/80 transition-colors hover:border-[#D97732] hover:text-[#FFFFFF] cursor-pointer"
      >
        Enter Site
      </button>
    </div>
  );
}
