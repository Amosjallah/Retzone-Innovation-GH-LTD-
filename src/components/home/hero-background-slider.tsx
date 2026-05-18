"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/components/home/hero-image-slider";

const INTERVAL_MS = 7000;

type Props = {
  slides: readonly HeroSlide[];
};

/**
 * Full-bleed hero imagery — stays behind gradients/content (z-0).
 */
export function HeroBackgroundSlider({ slides }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (prefersReducedMotion || paused || slides.length < 2) return;
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [prefersReducedMotion, paused, slides.length]);

  const fadeDuration = prefersReducedMotion ? 0.01 : 0.85;

  return (
    <div
      className="absolute inset-0 z-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="sr-only" aria-live="polite">
        {slides[index].alt}
      </span>
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: fadeDuration, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index].src}
            alt=""
            fill
            className={`object-cover ${slides[index].focalClass ?? "object-center"}`}
            sizes="100vw"
            priority={index === 0}
            quality={90}
            fetchPriority={index === 0 ? "high" : "low"}
            aria-hidden
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom scrim: keeps captions + dots readable on any slide */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 bg-gradient-to-t from-black/55 via-black/20 to-transparent sm:h-44" aria-hidden />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col items-center gap-2 px-4 pb-4 pt-10 sm:gap-2.5 sm:pb-5 sm:pt-14">
        <p className="text-center font-display text-xs font-semibold tracking-tight text-white/95 drop-shadow-md sm:text-sm">
          {slides[index].caption}
        </p>
        {slides.length > 1 && (
          <div
            className="flex justify-center gap-2"
            role="tablist"
            aria-label="Hero background visuals"
          >
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Background image ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`pointer-events-auto h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric ${
                  i === index
                    ? "w-8 bg-electric"
                    : "w-2 bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 z-[3] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white shadow-lg backdrop-blur-md transition hover:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:left-4 md:left-6"
            aria-label="Previous background image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 z-[3] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white shadow-lg backdrop-blur-md transition hover:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:right-4 md:right-6"
            aria-label="Next background image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
}
