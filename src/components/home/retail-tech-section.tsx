"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { retailCapabilityImages } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";

const stack = ["POS orchestration", "RFID-ready inventory", "Branch analytics", "Loyalty & CRM hooks"];

export function RetailTechSection() {
  return (
    <section id="retail" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Retail technology systems"
          title="Harmonize every shelf, channel, and fulfillment node"
          subtitle="Offline sales systems engineered with the same rigor as your flagship digital experiences."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s, i) => {
            const visual = retailCapabilityImages[i];
            return (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10"
              >
                <div className="relative aspect-[4/5] w-full sm:aspect-[3/4]">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/70 to-matte/20" />
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-electric/25 blur-2xl transition group-hover:bg-electric/35" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-display text-base font-semibold text-white sm:text-lg">
                    {s}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-silver/90 sm:text-sm">
                    Telemetry-grade observability with executive-friendly
                    roll-ups — ideal for multi-branch networks.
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
