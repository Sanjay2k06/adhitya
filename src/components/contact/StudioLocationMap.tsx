"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Compass, MapPin, Navigation } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

const HUBS = [
  {
    id: "hq",
    label: "Lower Parel Design Studio",
    code: "HUB 01 • CREATIVE & CAD HQ",
    address: SITE_INFO.hqAddress,
    coordinates: "18.9977° N, 72.8286° E",
    access: "10 min from Bandra-Worli Sea Link • Client Material Library & VR Review Suite",
    markerX: 34,
    markerY: 62,
  },
  {
    id: "plant",
    label: "Taloja MIDC Fabrication Campus",
    code: "HUB 02 • 42,000 SQ. FT. PLANT",
    address: SITE_INFO.plantAddress,
    coordinates: "19.0695° N, 73.1165° E",
    access: "Direct Express Highway & JNPT Logistics Access • Heavy Truss & Dry-Fit Yards",
    markerX: 72,
    markerY: 36,
  },
] as const;

export function StudioLocationMap() {
  const [selectedHub, setSelectedHub] = React.useState<"hq" | "plant">("hq");
  const current = HUBS.find((h) => h.id === selectedHub) ?? HUBS[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="border border-[#E8E0D4] bg-[#FFFFFF]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hub Selector & Details */}
        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E8E0D4]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              Mumbai Metropolitan Footprint
            </p>
            <h3 className="editorial-h3 text-[#20201D] mb-6">
              Visit Our Design Studio or Fabrication Plant
            </h3>

            <div className="space-y-3">
              {HUBS.map((hub) => {
                const isActive = hub.id === selectedHub;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub.id)}
                    className={cn(
                      "w-full text-left border p-4 transition-all duration-200 cursor-pointer",
                      isActive
                        ? "border-[#D97732] bg-[#FFFAF0]"
                        : "border-[#E8E0D4] bg-[#FFFFFF] hover:bg-[#F5EFE3]/60"
                    )}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D97732]">
                      {hub.code}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[#20201D]">
                      {hub.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#69665F]">
                      {hub.address}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8E0D4] space-y-2 text-xs text-[#69665F]">
            <div className="flex items-center gap-2 text-[#20201D] font-medium">
              <Compass className="h-4 w-4 text-[#D97732]" />
              <span>{current.coordinates}</span>
            </div>
            <p>{current.access}</p>
          </div>
        </div>

        {/* Right Architectural Blueprint Map */}
        <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[400px] bg-[#F5EFE3] overflow-hidden p-6 sm:p-8 flex flex-col justify-between">
          {/* Architectural Grid & Corridor Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 460"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <defs>
              <pattern
                id="arch-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#E8E0D4"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="800" height="460" fill="url(#arch-grid)" />

            {/* Stylized Coastline & Harbour Contour */}
            <path
              d="M 0 380 Q 140 350 220 290 T 370 250 T 520 270 T 800 220 L 800 460 L 0 460 Z"
              fill="#FFFAF0"
              opacity="0.72"
            />
            {/* Transit Corridor Line */}
            <path
              d="M 110 380 C 220 330, 310 260, 440 220 S 620 155, 710 130"
              fill="none"
              stroke="#20201D"
              strokeOpacity="0.18"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Connecting Line Between HQ and Plant */}
            <line
              x1="272"
              y1="285"
              x2="576"
              y2="165"
              stroke="#D97732"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#69665F]">
            <span className="bg-[#FFFAF0]/90 border border-[#E8E0D4] px-3 py-1.5 font-semibold text-[#20201D]">
              MMR Logistics Corridor • 45 Min Link
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#FFFAF0]/90 border border-[#E8E0D4] px-3 py-1.5">
              <Navigation className="h-3.5 w-3.5 text-[#D97732]" />
              Scale Reference
            </span>
          </div>

          {/* Interactive Hub Pins */}
          <div className="relative z-10 flex-1 my-6">
            {HUBS.map((hub) => {
              const isSelected = hub.id === selectedHub;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub.id)}
                  style={{ left: `${hub.markerX}%`, top: `${hub.markerY}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
                >
                  <span
                    className={cn(
                      "flex items-center gap-2 rounded-sm border px-3 py-2 text-xs font-semibold shadow-sm transition-all duration-300",
                      isSelected
                        ? "bg-[#20201D] border-[#20201D] text-[#FFFFFF] scale-105"
                        : "bg-[#FFFFFF] border-[#E8E0D4] text-[#20201D] hover:border-[#D97732]"
                    )}
                  >
                    <MapPin
                      className={cn(
                        "h-3.5 w-3.5",
                        isSelected ? "text-[#D97732]" : "text-[#A64B27]"
                      )}
                    />
                    <span className="whitespace-nowrap">
                      {hub.id === "hq" ? "Lower Parel HQ" : "Taloja Plant"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 bg-[#FFFAF0]/95 border border-[#E8E0D4] px-4 py-3 text-xs text-[#20201D] flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium">{current.label}</span>
            <span className="text-[#69665F]">{SITE_INFO.hours}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
