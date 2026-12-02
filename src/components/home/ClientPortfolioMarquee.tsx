"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/common/CtaButton";
import { ClientBrandLogo } from "@/components/home/ClientBrandLogo";

interface ClientEntry {
  id: string;
  name: string;
  sector: string;
}

const CLIENT_ROW_ONE: ClientEntry[] = [
  { id: "pavilions-interiors", name: "Pavilions & Interiors", sector: "Exhibitions & Spaces" },
  { id: "renault", name: "Renault", sector: "Automotive Launches" },
  { id: "subway", name: "Subway", sector: "Retail & QSR Rollouts" },
  { id: "bajaj-electricals", name: "Bajaj Electricals", sector: "Consumer & Commercial" },
  { id: "maruti-suzuki", name: "Maruti Suzuki", sector: "Dealership & Car Mela" },
  { id: "mercedes-benz", name: "Mercedes-Benz", sector: "Test-Drive Experiences" },
  { id: "hero", name: "Hero", sector: "Two-Wheeler Mobility" },
  { id: "yamaha", name: "Yamaha", sector: "Motorsport & Retail" },
  { id: "motul", name: "Motul", sector: "Lubricants & Trade" },
  { id: "medplus", name: "MedPlus", sector: "3D Illuminated Signage" },
  { id: "apollo-piping", name: "Apollo Piping Systems", sector: "Industrial & Trade OOH" },
];

const CLIENT_ROW_TWO: ClientEntry[] = [
  { id: "eurogrip", name: "Eurogrip", sector: "Tyre Brand Environments" },
  { id: "adani-cement", name: "Adani Cement", sector: "Infrastructure & OOH" },
  { id: "sun-tv-network", name: "Sun TV Network", sector: "Media & Broadcast OOH" },
  { id: "jyothy-labs", name: "Jyothy Labs", sector: "FMCG Retail Visibility" },
  { id: "orient-cement", name: "Orient Cement", sector: "Trade & Highway Hoardings" },
  { id: "rcfl", name: "RCFL", sector: "Enterprise & Civic OOH" },
  { id: "embassy", name: "Embassy", sector: "Corporate Campuses & Wayfinding" },
  { id: "neelkanth", name: "Neelkanth", sector: "Gold & Diamonds Retail" },
  { id: "geberit", name: "Geberit", sector: "Architectural Showrooms" },
  { id: "biesse", name: "Biesse", sector: "Industrial Exhibitions" },
  { id: "muthoot-fincorp", name: "Muthoot FinCorp", sector: "Branch Branding & Collateral" },
];

function ClientLogoCard({ client }: { client: ClientEntry }) {
  return (
    <div className="shrink-0 w-[260px] sm:w-[310px] lg:w-[340px] border border-[#E8E0D4] bg-[#FFFFFF] px-6 py-6 sm:px-7 sm:py-7 flex flex-col items-center justify-between gap-4 transition-all duration-300 hover:border-[#D97732] hover:shadow-md">
      <div className="w-full h-16 sm:h-20 flex items-center justify-center rounded-sm bg-[#FFFAF0] border border-[#E8E0D4]/60 px-4 py-2">
        <ClientBrandLogo
          id={client.id}
          className="h-full w-full max-w-[190px]"
        />
      </div>
      <div className="w-full text-center border-t border-[#E8E0D4]/70 pt-3">
        <p className="font-heading text-base sm:text-lg font-bold text-[#20201D] truncate">
          {client.name}
        </p>
        <p className="text-xs font-medium text-[#69665F] truncate mt-0.5">
          {client.sector}
        </p>
      </div>
    </div>
  );
}

export function ClientPortfolioMarquee() {
  return (
    <section className="bg-[#FFFAF0] py-24 sm:py-28 lg:py-36 border-b border-[#E8E0D4] overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div>
            <p className="text-base sm:text-lg lg:text-xl font-bold uppercase tracking-[0.2em] text-[#D97732] mb-4">
              CLIENT PORTFOLIO
            </p>
            <h2 className="font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#20201D] leading-[1.03]">
              Standing Tall with Our Clients.
            </h2>
          </div>

          <CtaLink href="/work" variant="outline" size="lg">
            Explore Our Work
          </CtaLink>
        </div>
      </div>

      {/* Larger Dual-Row Brand Logo Marquee (Zero colour changes; pauses on hover) */}
      <div className="relative space-y-6 sm:space-y-8">
        {/* Soft horizontal edge fades in #FFFAF0 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#FFFAF0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#FFFAF0] to-transparent"
        />

        {/* Row 1 */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-5 sm:gap-6 pr-5 sm:pr-6 ao-marquee-left group-hover:[animation-play-state:paused]">
            {CLIENT_ROW_ONE.map((client) => (
              <ClientLogoCard key={`r1a-${client.id}`} client={client} />
            ))}
            {CLIENT_ROW_ONE.map((client) => (
              <ClientLogoCard key={`r1b-${client.id}`} client={client} />
            ))}
          </div>
        </div>

        {/* Row 2 (Reverse Direction) */}
        <div className="group flex overflow-hidden">
          <div className="flex w-max gap-5 sm:gap-6 pr-5 sm:pr-6 ao-marquee-right group-hover:[animation-play-state:paused]">
            {CLIENT_ROW_TWO.map((client) => (
              <ClientLogoCard key={`r2a-${client.id}`} client={client} />
            ))}
            {CLIENT_ROW_TWO.map((client) => (
              <ClientLogoCard key={`r2b-${client.id}`} client={client} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 mt-14 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm sm:text-base text-[#69665F]">
          Trusted across automotive, aviation, FMCG, retail pharmacy, civic
          enterprise, and financial networks.
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#20201D] hover:text-[#D97732] transition-colors"
        >
          <span>Partner With Us</span>
          <ArrowRight className="h-4 w-4 text-[#D97732] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
