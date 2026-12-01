"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTEGRATED_MODEL } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function IntegratedModelSequence() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: root,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.7,
              },
            }
          );

          gsap.from("[data-model-node]", {
            opacity: 0,
            y: 28,
            stagger: 0.12,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 78%",
              once: true,
            },
          });
        }
      );
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative pt-4">
      {/* Connecting Architectural Beam on Desktop */}
      <div className="hidden lg:block absolute top-[38px] left-0 right-0 h-[1px] bg-[#E8E0D4]">
        <div
          ref={lineRef}
          className="h-full w-full origin-left bg-[#D97732]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {INTEGRATED_MODEL.map((node) => (
          <div
            key={node.stage}
            data-model-node
            className="bg-[#FFFFFF] border border-[#E8E0D4] p-7 relative"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex h-10 w-10 items-center justify-center bg-[#FFFAF0] border border-[#D97732]/40 text-xs font-bold text-[#D97732]">
                {node.stage}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#69665F]">
                {node.owner}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#20201D] mb-2.5">
              {node.title}
            </h3>
            <p className="text-sm text-[#69665F] leading-relaxed">
              {node.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
