"use client";

import Image from "next/image";
import { partners } from "@/lib/site-data";
import { pageMedia } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden border-b border-white/5 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={pageMedia.partnersAmbient.src}
          alt=""
          fill
          className="object-cover opacity-[0.12] dark:opacity-[0.18]"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-background/85 dark:bg-background/90" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured partners"
          title="Trusted integrations across payments, cloud, and commerce rails"
          align="center"
        />
        <div className="flex flex-wrap items-center justify-center gap-3">
          {partners.map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm dark:bg-black/30"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
