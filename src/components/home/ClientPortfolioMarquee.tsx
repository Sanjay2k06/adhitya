"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/common/CtaButton";

interface ClientEntry {
  name: string;
  sector: string;
  mark: string;
}

const CLIENT_ROW_ONE: ClientEntry[] = [
  { name: "Pavilions & Interiors", sector: "Exhibitions & Spaces", mark: "PI" },
  { name: "Renault", sector: "Automotive Launches", mark: "RN" },
  { name: "Subway", sector: "Retail & QSR Rollouts", mark: "SW" },
  { name: "Bajaj Electricals", sector: "Consumer & Commercial", mark: "BJ" },
  { name: "Maruti Suzuki", sector: "Dealership & Car Mela", mark: "MS" },
  { name: "Mercedes-Benz", sector: "Test-Drive Experiences", mark: "MB" },
  { name: "Hero", sector: "Two-Wheeler Mobility", mark: "HR" },
  { name: "Yamaha", sector: "Motorsport & Retail", mark: "YM" },
  { name: "Motul", sector: "Lubricants & Trade", mark: "MT" },
  { name: "MedPlus", sector: "3D Illuminated Signage", mark: "MP" },
  { name: "Apollo Piping Systems", sector: "Industrial & Trade OOH", mark: "AP" },
];

const CLIENT_ROW_TWO: ClientEntry[] = [
  { name: "Eurogrip", sector: "Tyre Brand Environments", mark: "EG" },
  { name: "Adani Cement", sector: "Infrastructure & OOH", mark: "AC" },
  { name: "Sun TV Network", sector: "Media & Broadcast OOH", mark: "ST" },
  { name: "Jyothy Labs", sector: "FMCG Retail Visibility", mark: "JL" },
  { name: "Orient Cement", sector: "Trade & Highway Hoardings", mark: "OC" },
  { name: "RCFL", sector: "Enterprise & Civic OOH", mark: "RC" },
  { name: "Embassy", sector: "Corporate Campuses & Wayfinding", mark: "EM" },
  { name: "Neelkanth", sector: "Real Estate & Facades", mark: "NK" },
  { name: "Geberit", sector: "Architectural Showrooms", mark: "GB" },
  { name: "Biesse", sector: "Industrial Exhibitions", mark: "BS" },
  { name: "Muthoot FinCorp", sector: "Branch Branding & Collateral", mark: "MF" },
];

function ClientLogoCard({ client }: { client: ClientEntry }) {
  return (
    <div className="shrink-0 w-[240px] sm:w-[270px] border border-[#E8E0D4] bg-[#FFFFFF] px-6 py-5 flex items-center gap-4 transition-colors duration-300 hover:border-[#D97732]">
      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E8E0D4] bg-[#FFFAF0] font-heading text-xs font-extrabold tracking-wider text-[#D97732]">
        {client.mark}
      </div>
      <div className="min-w-0">
        <p className="font-heading text-sm sm:text-base font-bold text-[#20201D] truncate">
          {client.name}
        </p>
        <p className="text-[11px] font-medium text-[#69665F] truncate mt-0.5">
          {client.sector}
        </p>
      </div>
    </div>
  );
}

export function ClientPortfolioMarquee() {
  return (
    <section className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4] overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-base sm:text-lg lg:text-xl font-bold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              CLIENT PORTFOLIO
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#20201D] leading-[1.06]">
              Standing Tall with Our Clients.
            </h2>
          </div>

          <CtaLink href="/work" variant="outline">
            Explore Our Work
          </CtaLink>
        </div>
      </div>

      {/* Dual-Row Seamless Client Marquee (Zero colour changes; pauses on hover) */}
      <div className="relative space-y-5">
        {/* Soft horizontal edge fades in #FFFAF0 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#FFFAF0] to-transparent"
        />

        {/* Row 1 */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-5 pr-5 ao-marquee-left group-hover:[animation-play-state:paused]">
            {CLIENT_ROW_ONE.map((client) => (
              <ClientLogoCard key={`r1a-${client.name}`} client={client} />
            ))}
            {CLIENT_ROW_ONE.map((client) => (
              <ClientLogoCard key={`r1b-${client.name}`} client={client} />
            ))}
          </div>
        </div>

        {/* Row 2 (Reverse Direction) */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-5 pr-5 ao-marquee-right group-hover:[animation-play-state:paused]">
            {CLIENT_ROW_TWO.map((client) => (
              <ClientLogoCard key={`r2a-${client.name}`} client={client} />
            ))}
            {CLIENT_ROW_TWO.map((client) => (
              <ClientLogoCard key={`r2b-${client.name}`} client={client} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 mt-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#69665F]">
          Trusted across automotive, aviation, FMCG, retail pharmacy, civic
          enterprise, and financial networks.
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] hover:text-[#D97732] transition-colors"
        >
          <span>Partner With Us</span>
          <ArrowRight className="h-4 w-4 text-[#D97732] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
