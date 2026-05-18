"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { unsplashPhoto } from "@/lib/image-url";

const items = [
  "Executive digital twin roadmaps",
  "API-first integration layers",
  "Change management & capability building",
  "Compliance-aware data platforms",
];

export function DigitalTransformationSection() {
  return (
    <section id="transformation" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square max-h-[420px] overflow-hidden rounded-3xl border border-white/10 sm:aspect-[5/4]"
        >
          <Image
            src={unsplashPhoto("1551434678-e076c223a692")}
            alt="Digital transformation"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/20 to-transparent" />
        </motion.div>
        <div>
          <SectionHeading
            eyebrow="Digital transformation"
            title="From legacy constraints to intelligent, cloud-native enterprises"
            subtitle="Transformation programs that align technology, culture, and capital efficiency — built for African regulatory and connectivity realities."
          />
          <ul className="mt-6 space-y-3">
            {items.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-foreground"
              >
                <span className="h-px flex-1 max-w-[40px] bg-gradient-to-r from-electric to-transparent" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
