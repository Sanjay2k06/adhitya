"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspectClassName?: string;
  imageClassName?: string;
  delay?: number;
  immediate?: boolean;
  hoverZoom?: boolean;
}

export function ImageReveal({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw",
  priority = false,
  className,
  aspectClassName = "aspect-[4/3]",
  imageClassName,
  delay = 0,
  immediate = false,
  hoverZoom = false,
}: ImageRevealProps) {
  const animationProps = immediate
    ? {
        initial: { opacity: 0, scale: 1.06, clipPath: "inset(6% 0% 0% 0%)" },
        animate: { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" },
      }
    : {
        initial: { opacity: 0, scale: 1.06, clipPath: "inset(6% 0% 0% 0%)" },
        whileInView: { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" },
        viewport: { once: true, amount: 0.12 },
      };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#F5EFE3]",
        aspectClassName,
        className
      )}
    >
      <motion.div
        {...animationProps}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading="eager"
          decoding="async"
          quality={75}
          className={cn(
            "object-cover",
            hoverZoom &&
              "transition-transform duration-700 ease-out group-hover:scale-[1.04]",
            imageClassName
          )}
        />
      </motion.div>
    </div>
  );
}
