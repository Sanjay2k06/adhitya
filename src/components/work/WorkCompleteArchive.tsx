"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import {
  ALL_PROJECT_ASSETS,
  type ProjectAsset,
} from "@/lib/project-images";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FolderFilterOption {
  slug: string;
  label: string;
  count: number;
}

const FOLDER_FOLDERS: FolderFilterOption[] = (() => {
  const counts = new Map<string, { label: string; count: number }>();
  for (const item of ALL_PROJECT_ASSETS) {
    const existing = counts.get(item.folderSlug);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(item.folderSlug, { label: item.folder, count: 1 });
    }
  }
  return Array.from(counts.entries()).map(([slug, meta]) => ({
    slug,
    label: meta.label,
    count: meta.count,
  }));
})();

export function WorkCompleteArchive() {
  const [selectedSlug, setSelectedSlug] = React.useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const filteredAssets = React.useMemo(() => {
    if (selectedSlug === "all") return ALL_PROJECT_ASSETS;
    return ALL_PROJECT_ASSETS.filter((item) => item.folderSlug === selectedSlug);
  }, [selectedSlug]);

  const activeAsset: ProjectAsset | null =
    lightboxIdx !== null ? filteredAssets[lightboxIdx] ?? null : null;

  const stepLightbox = React.useCallback(
    (delta: number) => {
      setLightboxIdx((prev) => {
        if (prev === null || filteredAssets.length === 0) return prev;
        return (prev + delta + filteredAssets.length) % filteredAssets.length;
      });
    },
    [filteredAssets.length]
  );

  React.useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, stepLightbox]);

  return (
    <section
      id="project-archive"
      className="bg-[#FFFAF0] py-20 lg:py-28 border-t border-b border-[#E8E0D4]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#D97732] mb-3">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Complete Execution Archive
            </p>
            <h2 className="editorial-h2 text-[#20201D]">
              Every Installation. Every Brand Rollout.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#69665F] leading-relaxed">
              Browse all {ALL_PROJECT_ASSETS.length} documented builds across signage, events, vehicle branding, retail launches, and outdoor facades—framed in their original proportions.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#69665F]">
            Showing {filteredAssets.length} of {ALL_PROJECT_ASSETS.length} photographs
          </p>
        </div>

        {/* Folder Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter project gallery by campaign"
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === "all"}
            onClick={() => {
              setSelectedSlug("all");
              setLightboxIdx(null);
            }}
            className={cn(
              "px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer",
              selectedSlug === "all"
                ? "bg-[#20201D] text-[#FFFAF0] border-[#20201D]"
                : "bg-[#FFFFFF] text-[#20201D] border-[#E8E0D4] hover:border-[#D97732]"
            )}
          >
            All Works ({ALL_PROJECT_ASSETS.length})
          </button>

          {FOLDER_FOLDERS.map((folder) => {
            const isSelected = selectedSlug === folder.slug;
            return (
              <button
                key={folder.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedSlug(folder.slug);
                  setLightboxIdx(null);
                }}
                className={cn(
                  "px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#D97732] text-[#FFFFFF] border-[#D97732]"
                    : "bg-[#FFFFFF] text-[#20201D] border-[#E8E0D4] hover:border-[#D97732]"
                )}
              >
                {folder.label} ({folder.count})
              </button>
            );
          })}
        </div>

        {/* Native-Ratio Masonry Grid (No cropping across portrait, landscape, or wide panorama) */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3.5 sm:gap-5 space-y-3.5 sm:space-y-5">
          {filteredAssets.map((asset, idx) => (
            <button
              key={asset.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`View ${asset.folder} - ${asset.title}`}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#E8E0D4] bg-[#24231F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D97732]"
            >
              <Image
                src={asset.src}
                alt={`${asset.folder} — ${asset.title}`}
                width={asset.width}
                height={asset.height}
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 24vw"
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24231F]/85 via-[#24231F]/35 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D97732]">
                  {asset.folder}
                </span>
                <span className="block text-xs font-medium text-[#FFFAF0] truncate">
                  {asset.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Orientation-Safe Lightbox */}
      <Dialog
        open={Boolean(activeAsset)}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
      >
        <DialogContent className="max-w-4xl">
          {activeAsset && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
                <div>
                  <Badge variant="accent" className="mb-1.5">
                    {activeAsset.folder}
                  </Badge>
                  <DialogTitle className="editorial-h3 text-[#20201D]">
                    {activeAsset.title}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-[#69665F] mt-1">
                    {activeAsset.width} × {activeAsset.height} px • Photo {(lightboxIdx ?? 0) + 1} of{" "}
                    {filteredAssets.length}
                  </DialogDescription>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-[#24231F] border border-[#E8E0D4] min-h-[260px] max-h-[70vh] overflow-hidden p-2">
                <Image
                  src={activeAsset.src}
                  alt={`${activeAsset.folder} — ${activeAsset.title}`}
                  width={activeAsset.width}
                  height={activeAsset.height}
                  sizes="(max-width: 900px) 92vw, 840px"
                  className="max-h-[66vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E8E0D4]">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="inline-flex items-center gap-2 border border-[#E8E0D4] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="inline-flex items-center gap-2 border border-[#E8E0D4] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#20201D] hover:border-[#D97732] hover:text-[#D97732] transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
