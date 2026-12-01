"use client";

import * as React from "react";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ServicesCategoryNav() {
  const [activeId, setActiveId] = React.useState(SERVICES[0].slug);

  React.useEffect(() => {
    const sections = SERVICES.map((s) => document.getElementById(s.slug)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleJump = (slug: string) => {
    setActiveId(slug);
    const el = document.getElementById(slug);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-20 z-30 border-y border-[#E8E0D4] bg-[#FFFAF0]/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-2 overflow-x-auto py-3.5 no-scrollbar">
          {SERVICES.map((service) => {
            const isActive = activeId === service.slug;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleJump(service.slug)}
                className={cn(
                  "shrink-0 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-[#20201D] text-[#FFFFFF]"
                    : "bg-transparent text-[#69665F] hover:bg-[#F5EFE3] hover:text-[#20201D]"
                )}
              >
                <span className="text-[#D97732] mr-1.5">{service.number}</span>
                {service.shortTitle}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
