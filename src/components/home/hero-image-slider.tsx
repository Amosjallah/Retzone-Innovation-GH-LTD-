"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL_MS = 6000;
const SWIPE_THRESHOLD = 72;

export type HeroSlide = {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  /** Tailwind object-position utilities (e.g. object-[center_35%]) */
  readonly focalClass?: string;
};

type Props = {
  slides: readonly HeroSlide[];
  className?: string;
};

export function HeroImageSlider({ slides, className = "" }: Props) {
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

  const fadeDuration = prefersReducedMotion ? 0.01 : 0.55;

  return (
    <div
      className={className}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[200px] w-full overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-xl shadow-black/20 ring-1 ring-black/5 sm:h-[240px] md:h-[256px] lg:h-[268px] sm:rounded-3xl dark:ring-white/10">
        {slides.length > 1 && (
          <div className="absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white/90 backdrop-blur-md sm:right-4 sm:top-4 sm:text-xs">
            {index + 1} / {slides.length}
          </div>
        )}

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: prefersReducedMotion ? 1 : 0, scale: prefersReducedMotion ? 1 : 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: prefersReducedMotion ? 1 : 0, scale: prefersReducedMotion ? 1 : 0.98 }}
            transition={{
              duration: fadeDuration,
              ease: "easeInOut",
            }}
            drag={prefersReducedMotion || slides.length < 2 ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, { offset, velocity }) => {
              const projected = offset.x + velocity.x * 0.22;
              if (projected <= -SWIPE_THRESHOLD) go(1);
              else if (projected >= SWIPE_THRESHOLD) go(-1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <Image
              src={slides[index].src}
              alt={slides[index].alt}
              fill
              className={`pointer-events-none select-none object-cover ${slides[index].focalClass ?? "object-center"}`}
              sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 42vw, 560px"
              priority={index === 0}
              quality={95}
              fetchPriority={index === 0 ? "high" : "low"}
            />
          </motion.div>
        </AnimatePresence>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte/92 via-matte/12 to-transparent sm:from-matte/78"
          aria-hidden
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <p className="max-w-lg font-display text-xs font-semibold tracking-tight text-white drop-shadow-md sm:text-sm">
            {slides[index].caption}
          </p>
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:left-3 sm:h-10 sm:w-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric sm:right-3 sm:h-10 sm:w-10"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div
          className="mt-3 flex justify-center gap-2 sm:mt-3.5"
          role="tablist"
          aria-label="Hero image slides"
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric ${
                i === index
                  ? "w-8 bg-electric"
                  : "w-2 bg-border hover:bg-electric/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
