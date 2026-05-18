"use client";

import Image from "next/image";
import { stats } from "@/lib/site-data";
import { pageMedia } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function StatsSection() {
  return (
    <section id="stats" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Innovation statistics"
          title="Evidence-led transformation — not experimental guesswork"
          align="center"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/10 lg:min-h-[380px]">
            <Image
              src={pageMedia.statsFeature.src}
              alt={pageMedia.statsFeature.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-matte/90 via-matte/40 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-md p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                Performance intelligence
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                Metrics that stand up in the boardroom and on the balance sheet.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-navy/60 p-6 text-center"
              >
                <AnimatedCounter
                  end={s.value}
                  suffix={s.suffix}
                  decimals={s.value % 1 !== 0 ? 1 : 0}
                />
                <p className="mt-3 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
