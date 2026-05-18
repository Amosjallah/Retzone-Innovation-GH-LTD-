"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ecommerceFeatureImages } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";

const row = [
  "Headless & composable storefronts",
  "Subscription & membership commerce",
  "Payment gateway orchestration",
  "Marketplace vendor onboarding",
];

export function EcommerceSolutionsSection() {
  return (
    <section id="ecommerce" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="E-commerce solutions"
          title="Conversion architecture for mobile-first African audiences"
          subtitle="Performance, trust signals, and checkout flows engineered to maximize completion rates."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {row.map((r, i) => {
            const visual = ecommerceFeatureImages[i];
            return (
              <motion.div
                key={r}
                initial={{ opacity: 0, x: i % 2 === 0 ? -8 : 8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:flex-row"
              >
                <div className="relative aspect-[16/9] w-full shrink-0 sm:aspect-auto sm:min-h-[14rem] sm:w-[38%] md:min-h-[11rem] lg:min-h-[8.5rem]">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105 sm:object-cover"
                    sizes="(min-width: 640px) 200px, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-background/90" />
                </div>
                <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4 sm:px-5">
                  <p className="text-sm font-medium text-foreground">{r}</p>
                  <span className="shrink-0 rounded-full bg-electric/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-electric-bright">
                    Live
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
