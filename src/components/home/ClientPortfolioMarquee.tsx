"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/common/CtaButton";
import { ClientBrandLogo } from "@/components/home/ClientBrandLogo";

interface ClientEntry {
  id: string;
  name: string;
}

const CLIENT_ROW_ONE: ClientEntry[] = [
  { id: "pavilions-interiors", name: "Pavilions & Interiors" },
  { id: "renault", name: "Renault" },
  { id: "subway", name: "Subway" },
  { id: "bajaj-electricals", name: "Bajaj Electricals" },
  { id: "maruti-suzuki", name: "Maruti Suzuki" },
  { id: "mercedes-benz", name: "Mercedes-Benz" },
  { id: "hero", name: "Hero" },
  { id: "yamaha", name: "Yamaha" },
  { id: "motul", name: "Motul" },
  { id: "medplus", name: "MedPlus" },
  { id: "apollo-piping", name: "Apollo Piping Systems" },
];

const CLIENT_ROW_TWO: ClientEntry[] = [
  { id: "eurogrip", name: "Eurogrip" },
  { id: "adani-cement", name: "Adani Cement" },
  { id: "sun-tv-network", name: "Sun TV Network" },
  { id: "jyothy-labs", name: "Jyothy Labs" },
  { id: "orient-cement", name: "Orient Cement" },
  { id: "rcfl", name: "RCFL" },
  { id: "embassy", name: "Embassy" },
  { id: "neelkanth", name: "Neelkanth" },
  { id: "geberit", name: "Geberit" },
  { id: "biesse", name: "Biesse" },
  { id: "muthoot-fincorp", name: "Muthoot FinCorp" },
];

function ClientLogoCard({ client }: { client: ClientEntry }) {
  return (
    <div
      aria-label={client.name}
      className="shrink-0 w-[230px] sm:w-[270px] lg:w-[300px] h-[112px] sm:h-[132px] lg:h-[144px] bg-[#FFFFFF] px-6 py-4 flex items-center justify-center transition-transform duration-300 hover:scale-[1.03]"
    >
      <ClientBrandLogo
        id={client.id}
        className="h-16 sm:h-20 lg:h-24 w-full max-w-[220px]"
      />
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

      {/* Borderless Pure Brand Logo Marquee (Zero text below logos; pauses on hover) */}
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
          <div className="flex w-max gap-6 sm:gap-8 pr-6 sm:pr-8 ao-marquee-left group-hover:[animation-play-state:paused]">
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
          <div className="flex w-max gap-6 sm:gap-8 pr-6 sm:pr-8 ao-marquee-right group-hover:[animation-play-state:paused]">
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
