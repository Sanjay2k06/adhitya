import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_INFO } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="bg-[#24231F] text-[#FFFFFF] border-t border-[#FFFFFF]/10">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14 py-16 lg:py-20">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#FFFFFF]/12 pb-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-4">
              Aditya Outdoors
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FFFFFF] leading-tight max-w-xl">
              Built in Steel, Timber & Light. Engineered to Stand in Public.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end lg:items-end gap-5">
            <p className="text-sm text-[#FFFFFF]/70 max-w-md lg:text-right leading-relaxed">
              From flagship trade pavilions and airport media canopies to
              campus-wide wayfinding systems—let us review your drawings or
              spatial brief.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-[#D97732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#A64B27]"
            >
              <span>Schedule a Studio Consultation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-flex h-10 w-10 items-center justify-center bg-[#D97732] text-xs font-bold tracking-widest text-[#FFFFFF]">
              AO
            </span>
            <p className="text-sm text-[#FFFFFF]/70 leading-relaxed max-w-sm">
              {SITE_INFO.tagline}. Design studio in Lower Parel and a 42,000 sq.
              ft. integrated fabrication plant in Taloja MIDC serving 24 cities.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]/55 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#FFFFFF]/80 transition-colors hover:text-[#D97732]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]/55 mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-[#FFFFFF]/80 transition-colors hover:text-[#D97732]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]/55 mb-4">
              Studio & Plant
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FFFFFF]/75">
              <MapPin className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
              <div>
                <p>{SITE_INFO.hqAddress}</p>
                <p className="text-xs text-[#FFFFFF]/55 mt-1">
                  Plant: {SITE_INFO.plantAddress}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#FFFFFF]/75">
              <Phone className="h-4 w-4 text-[#D97732] shrink-0" />
              <span>{SITE_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#FFFFFF]/75">
              <Mail className="h-4 w-4 text-[#D97732] shrink-0" />
              <span>{SITE_INFO.email}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#FFFFFF]/12 pt-8 text-xs text-[#FFFFFF]/50">
          <p>© {new Date().getFullYear()} Aditya Outdoors Pvt. Ltd. All rights reserved.</p>
          <p>Mumbai • New Delhi • Bengaluru • Pan-India Execution</p>
        </div>
      </div>
    </footer>
  );
}
