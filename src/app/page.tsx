import Link from "next/link";
import { ArrowUpRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { FadeUpReveal } from "@/components/motion/FadeUpReveal";
import { StaggeredTextReveal } from "@/components/motion/StaggeredTextReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { HorizontalProcessTimeline } from "@/components/motion/HorizontalProcessTimeline";
import { CtaLink } from "@/components/common/CtaButton";
import { PROJECTS, SERVICES, STATS } from "@/lib/data";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const leadProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1);

  return (
    <>
      {/* 1. HERO SECTION (#FFFAF0) */}
      <section className="bg-[#FFFAF0] pt-10 pb-20 lg:pt-16 lg:pb-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 lg:mb-16">
            <div className="lg:col-span-8">
              <FadeUpReveal immediate duration={0.7}>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D97732] mb-5">
                  Aditya Outdoors • Creative Production & Fabrication
                </p>
              </FadeUpReveal>
              <StaggeredTextReveal
                as="h1"
                immediate
                delay={0.08}
                className="editorial-h1 text-[#20201D]"
                lines={[
                  "Architectural Brand",
                  "Environments Built",
                  "to Stand in Public.",
                ]}
              />
            </div>

            <div className="lg:col-span-4 space-y-6">
              <FadeUpReveal immediate delay={0.22}>
                <p className="editorial-lead text-[#69665F]">
                  We design, engineer, and fabricate outdoor media landmarks,
                  experiential pavilions, and campus wayfinding systems under
                  one roof.
                </p>
              </FadeUpReveal>
              <FadeUpReveal immediate delay={0.32} className="flex flex-wrap gap-3.5">
                <CtaLink href="/contact">Commission a Project</CtaLink>
                <CtaLink href="/work" variant="outline">
                  View Selected Work
                </CtaLink>
              </FadeUpReveal>
            </div>
          </div>

          {/* Cinematic Hero Visual */}
          <div className="relative">
            <ImageReveal
              src="/images/hero-home.jpg"
              alt="Bespoke outdoor experiential brand pavilion with cantilevered charcoal steel roof and warm terracotta louvers at golden hour"
              aspectClassName="aspect-[16/9] lg:aspect-[21/10]"
              sizes="(max-width: 768px) 100vw, 92vw"
              priority
              immediate
              delay={0.18}
              className="border border-[#E8E0D4]"
            />
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#69665F]">
              <span>
                Featured Build — Solstice Plaza Pavilion, Bandra Kurla Complex,
                Mumbai
              </span>
              <span className="uppercase tracking-[0.16em] text-[#20201D] font-medium">
                220 sq. m • Turnkey Fabrication
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION & SCALE (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <FadeUpReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-4">
                  Who We Are
                </p>
                <h2 className="editorial-h2 text-[#20201D]">
                  Where Spatial Design Meets Industrial Certainty.
                </h2>
              </FadeUpReveal>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <FadeUpReveal delay={0.1}>
                <p className="editorial-lead text-[#20201D]">
                  Most agencies hand off renderings and hope third-party
                  contractors figure out the structure. Aditya Outdoors operates
                  differently: our Lower Parel architectural studio connects
                  directly to our 42,000 sq. ft. fabrication campus in Taloja.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.16}>
                <p className="text-base text-[#69665F] leading-relaxed">
                  Every structural weld, 5-axis CNC timber curve, grand-format
                  UV panel, and DMX lighting test happens inside our own bays
                  before a convoy leaves for site—delivering museum-grade
                  finish quality on unforgiving corporate and exhibition
                  schedules.
                </p>
              </FadeUpReveal>
              <FadeUpReveal delay={0.22}>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#20201D] hover:text-[#D97732] transition-colors pt-2"
                >
                  <span>Explore Our Practice & Model</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </FadeUpReveal>
            </div>
          </div>

          {/* Hairline Stats Grid */}
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8E0D4] border border-[#E8E0D4] mt-16">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label} className="bg-[#FFFAF0] p-7 sm:p-9">
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl sm:text-4xl font-bold text-[#20201D]">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D97732]">
                    {stat.unit}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-[#69665F]">{stat.label}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. CORE DISCIPLINES / SERVICES PREVIEW (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <FadeUpReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                Core Capabilities
              </p>
              <h2 className="editorial-h2 text-[#20201D] max-w-2xl">
                Four Disciplines. One Integrated Production Roof.
              </h2>
            </FadeUpReveal>
            <FadeUpReveal delay={0.1}>
              <CtaLink href="/services" variant="outline">
                All Services & Specs
              </CtaLink>
            </FadeUpReveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group block bg-[#FFFFFF] border border-[#E8E0D4] transition-colors duration-300 hover:border-[#D97732]"
                >
                  <ImageReveal
                    src={service.image}
                    alt={service.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 46vw"
                    hoverZoom
                  />
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732]">
                        {service.number} • {service.shortTitle}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#69665F] transition-all duration-300 group-hover:text-[#D97732] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="editorial-h3 text-[#20201D] mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#69665F] leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. PRODUCTION PROCESS TIMELINE (#24231F GSAP ScrollTrigger) */}
      <HorizontalProcessTimeline />

      {/* 5. SELECTED WORKS ASYMMETRICAL SHOWCASE (#FFFAF0) */}
      <section className="bg-[#FFFAF0] py-20 lg:py-28 border-b border-[#E8E0D4]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <FadeUpReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                Selected Works
              </p>
              <h2 className="editorial-h2 text-[#20201D] max-w-2xl">
                Recent Landmarks Across Expos, Airports & Urban Plazas.
              </h2>
            </FadeUpReveal>
            <FadeUpReveal delay={0.1}>
              <CtaLink href="/work" variant="outline">
                Explore Full Archive
              </CtaLink>
            </FadeUpReveal>
          </div>

          {/* Asymmetrical Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {leadProject && (
              <FadeUpReveal className="lg:col-span-7">
                <Link
                  href="/work"
                  className="group block border border-[#E8E0D4] bg-[#FFFFFF] transition-colors hover:border-[#D97732]"
                >
                  <ImageReveal
                    src={leadProject.image}
                    alt={leadProject.imageAlt}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    hoverZoom
                  />
                  <div className="p-7 sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#69665F] mb-3">
                      <span className="text-[#D97732] font-semibold">
                        {leadProject.category}
                      </span>
                      <span>
                        {leadProject.location} • {leadProject.year}
                      </span>
                    </div>
                    <h3 className="editorial-h3 text-[#20201D] mb-3">
                      {leadProject.title}
                    </h3>
                    <p className="text-sm text-[#69665F] leading-relaxed mb-5">
                      {leadProject.summary}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#E8E0D4] pt-4 text-xs text-[#20201D] font-medium">
                      <span>{leadProject.scale}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#D97732]">
                        Read Case Study
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeUpReveal>
            )}

            <div className="lg:col-span-5 flex flex-col gap-8">
              {secondaryProjects.map((project, idx) => (
                <FadeUpReveal key={project.id} delay={0.1 * (idx + 1)}>
                  <Link
                    href="/work"
                    className="group block border border-[#E8E0D4] bg-[#FFFFFF] transition-colors hover:border-[#D97732]"
                  >
                    <ImageReveal
                      src={project.image}
                      alt={project.imageAlt}
                      aspectClassName="aspect-[16/9]"
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      hoverZoom
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#69665F] mb-2">
                        <span className="text-[#D97732] font-semibold">
                          {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#20201D] mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#69665F] line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </FadeUpReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR MACHINERY PARALLAX TEASER (#F5EFE3) */}
      <section className="bg-[#F5EFE3] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <ParallaxImage
                src="/images/infra-workshop.jpg"
                alt="42,000 sq ft Aditya Outdoors fabrication facility with 5-axis CNC gantry and steel bays"
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="border border-[#E8E0D4]"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <FadeUpReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97732] mb-3">
                  Our Machinery & Plant
                </p>
                <h2 className="editorial-h2 text-[#20201D]">
                  42,000 sq. ft. Equipped for Heavy Precision & Finishing Control.
                </h2>
              </FadeUpReveal>
              <FadeUpReveal delay={0.1}>
                <p className="text-base text-[#69665F] leading-relaxed">
                  From 5-axis CNC gantries and fiber laser cutters to UV
                  flatbed presses, every structure undergoes full pre-dispatch
                  dry assembly in our Taloja plant.
                </p>
              </FadeUpReveal>

              <FadeUpReveal delay={0.16}>
                <ul className="space-y-3 border-t border-[#E8E0D4] pt-5 text-sm text-[#20201D]">
                  <li className="flex items-center gap-3">
                    <Compass className="h-4 w-4 text-[#D97732] shrink-0" />
                    <span>5-Axis CNC Routing & Fiber Laser Cutting</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Layers className="h-4 w-4 text-[#D97732] shrink-0" />
                    <span>Grand-Format UV Flatbed & Downdraft Paint Booths</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 text-[#D97732] shrink-0" />
                    <span>100% Pre-Dispatch Structural Dry-Fit Verification</span>
                  </li>
                </ul>
              </FadeUpReveal>

              <FadeUpReveal delay={0.22}>
                <CtaLink href="/our-machinery" variant="dark">
                  Explore Our Machinery
                </CtaLink>
              </FadeUpReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
