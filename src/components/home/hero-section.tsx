"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { company } from "@/lib/site-data";
import { ButtonLink } from "@/components/ui/button-link";
import { ParticleField } from "@/components/effects/particle-field";
import { GradientOrb } from "@/components/effects/gradient-orb";
import { useAppPreferences } from "@/context/app-preferences";
import { pageMedia } from "@/lib/media";
import { HeroBackgroundSlider } from "@/components/home/hero-background-slider";

export function HeroSection() {
  const { t } = useAppPreferences();

  return (
    <section
      className="relative min-h-[460px] overflow-hidden border-b border-border/60 sm:min-h-[500px] lg:min-h-[540px]"
      aria-labelledby="hero-heading"
    >
      <HeroBackgroundSlider slides={pageMedia.heroBackgroundSlides} />

      {/* Readability: strong wash from the left so primary copy stays crisp in light & dark */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-background from-[18%] via-background/88 via-45% to-background/25 dark:from-background dark:from-[15%] dark:via-background/90 dark:via-50% dark:to-background/35"
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 z-[1] opacity-70 dark:opacity-60">
        <GradientOrb />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-arc-gradient opacity-50 dark:opacity-35" />
      <div className="pointer-events-none absolute inset-0 z-[1] grid-fade opacity-[0.18] dark:opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-11 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-14">
        <div className="relative max-w-2xl">
          <div className="pointer-events-none absolute -right-12 top-0 hidden h-52 w-52 opacity-40 md:block md:h-64 md:w-64 lg:-right-20 lg:opacity-45">
            <ParticleField />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-border/50 bg-background/55 px-1 py-1 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-background/45 sm:rounded-3xl sm:px-2 sm:py-2"
          >
            <div className="rounded-[1.25rem] px-4 py-6 sm:rounded-[1.5rem] sm:px-8 sm:py-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/60 px-3 py-1 text-xs text-muted backdrop-blur-md dark:border-white/10 dark:bg-white/[0.08]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-electric" />
                <MapPin className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden />
                <span>Accra · Pan-African digital commerce</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:mt-5 sm:text-4xl md:text-5xl lg:mt-6 lg:leading-[1.06]"
              >
                {company.tagline}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
                {company.subtagline}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="/solutions">{t("explore")}</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  {t("book")}
                </ButtonLink>
                <ButtonLink href="/services" variant="ghost" className="sm:px-4">
                  {t("journey")}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>

              <p className="mt-6 max-w-md text-xs leading-relaxed text-muted sm:mt-7 sm:text-sm">
                Enterprise-ready commerce systems, retail operations, and analytics —
                built for scale across African markets.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
