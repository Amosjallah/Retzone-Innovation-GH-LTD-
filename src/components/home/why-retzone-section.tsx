"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { whyRetzone } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyRetzoneSection() {
  return (
    <section id="why" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Retzone"
          title="Where boardroom strategy meets production-ready execution"
          subtitle="Trusted as a premium enterprise innovation brand — calibrated for speed, security, and continent-scale impact."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {whyRetzone.map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent shadow-lg shadow-black/10"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={w.image}
                  alt={w.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/95 via-matte/20 to-transparent" />
              </div>
              <div className="p-6">
                <p className="font-display text-lg font-semibold text-foreground">
                  {w.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {w.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
