"use client";

import Image from "next/image";
import { useAppPreferences } from "@/context/app-preferences";
import { pageMedia } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";

export function NewsletterSection() {
  const { t } = useAppPreferences();

  return (
    <section id="newsletter" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10">
          <div className="absolute inset-0">
            <Image
              src={pageMedia.newsletterBg.src}
              alt=""
              fill
              className="object-cover opacity-30 dark:opacity-40"
              sizes="100vw"
              aria-hidden
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-deep/98 to-matte/95 dark:from-navy-deep dark:via-navy-deep/98 dark:to-matte" />
          </div>
          <div className="relative p-10 sm:p-14">
            <SectionHeading
              eyebrow="Stay ahead"
              title="Join the Retzone intelligence stream"
              subtitle={t("newsletter")}
              align="center"
            >
              <form
                className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  required
                  placeholder="Work email"
                  className="flex-1 rounded-full border border-white/10 bg-black/40 px-5 py-3 text-sm text-foreground outline-none focus:border-electric/40"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-electric to-electric-bright px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/25"
                >
                  Subscribe
                </button>
              </form>
            </SectionHeading>
          </div>
        </div>
      </div>
    </section>
  );
}
