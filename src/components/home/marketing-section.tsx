"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { marketingFeatureImages } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";

const clips = [
  "Omnichannel content systems",
  "SEO & discoverability engineering",
  "Influencer & creator alliances",
  "Brand governance playbooks",
];

export function MarketingSection() {
  return (
    <section id="marketing" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Marketing & branding"
          title="Narratives that convert attention into recurring revenue"
          subtitle="Digital content marketing fused with measurable performance — crafted for trust in emerging markets."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {clips.map((c, i) => {
            const visual = marketingFeatureImages[i];
            return (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="overflow-hidden rounded-2xl border border-electric/20 bg-gradient-to-br from-electric/10 via-transparent to-transparent"
              >
                <div className="relative aspect-[21/9] w-full sm:aspect-[2.2/1]">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte/90 via-matte/30 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {c}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    Creative systems with analytics loops — so brand investments
                    compound quarter after quarter.
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
