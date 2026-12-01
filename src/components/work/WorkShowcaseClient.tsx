"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin, Ruler } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { ImageReveal } from "@/components/motion/ImageReveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CtaLink } from "@/components/common/CtaButton";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Pavilions",
  "OOH Media",
  "Transit",
  "Retail & Signage",
];

export function WorkShowcaseClient() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<(typeof CATEGORIES)[number]>("All");
  const [activeProject, setActiveProject] = React.useState<ProjectItem | null>(
    null
  );

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      {/* Smooth Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border-y border-[#E8E0D4] py-5 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer rounded-sm",
                isActive
                  ? "text-[#FFFFFF]"
                  : "text-[#69665F] hover:text-[#20201D]"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="absolute inset-0 bg-[#20201D] rounded-sm"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Staggered Portfolio Grid with Smooth Filtering */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isWide =
              selectedCategory === "All" && (idx === 0 || idx === 3);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group bg-[#FFFFFF] border border-[#E8E0D4] transition-colors duration-300 hover:border-[#D97732] flex flex-col justify-between",
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-left w-full flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
                >
                  <ImageReveal
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClassName={isWide ? "aspect-[16/10]" : "aspect-[4/3]"}
                    sizes={
                      isWide
                        ? "(max-width: 1024px) 100vw, 56vw"
                        : "(max-width: 1024px) 100vw, 40vw"
                    }
                    hoverZoom
                    className="w-full"
                  />

                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#69665F] mb-3">
                        <span className="font-semibold text-[#D97732]">
                          {project.category}
                        </span>
                        <span>
                          {project.location} • {project.year}
                        </span>
                      </div>
                      <h2 className="editorial-h3 text-[#20201D] mb-2.5 group-hover:text-[#A64B27] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-[#69665F] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8E0D4] flex items-center justify-between text-xs font-medium text-[#20201D]">
                      <span>{project.scale}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#D97732]">
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Detail Modal */}
      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      >
        <DialogContent>
          {activeProject && (
            <div className="space-y-8">
              <div className="pr-10">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <Badge variant="accent">{activeProject.category}</Badge>
                  <Badge variant="outline">{activeProject.year}</Badge>
                </div>
                <DialogTitle className="editorial-h2 text-[#20201D]">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-base text-[#69665F]">
                  Client: {activeProject.client}
                </DialogDescription>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#E8E0D4] bg-[#F5EFE3]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fill
                  sizes="(max-width: 900px) 92vw, 820px"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#E8E0D4] bg-[#FFFFFF] p-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#69665F]">
                      Location
                    </span>
                    <span className="text-sm font-medium text-[#20201D]">
                      {activeProject.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Ruler className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#69665F]">
                      Scale
                    </span>
                    <span className="text-sm font-medium text-[#20201D]">
                      {activeProject.scale}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-[#D97732] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#69665F]">
                      Turnaround
                    </span>
                    <span className="text-sm font-medium text-[#20201D]">
                      {activeProject.turnaround}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-2">
                    Engineering Challenge
                  </h3>
                  <p className="text-sm text-[#20201D] leading-relaxed">
                    {activeProject.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D97732] mb-2">
                    Workshop-to-Site Execution
                  </h3>
                  <p className="text-sm text-[#20201D] leading-relaxed">
                    {activeProject.execution}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E8E0D4] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#69665F] mb-2">
                    Primary Material Palette
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.materials.map((mat) => (
                      <Badge key={mat} variant="default">
                        {mat}
                      </Badge>
                    ))}
                  </div>
                </div>

                <CtaLink href="/contact" size="default" className="shrink-0">
                  Commission Similar Build
                </CtaLink>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
