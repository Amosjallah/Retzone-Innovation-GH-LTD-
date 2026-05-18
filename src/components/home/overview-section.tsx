"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/lib/site-data";
import { unsplashPhoto } from "@/lib/image-url";

export function OverviewSection() {
  return (
    <section id="overview" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Company overview"
          title="A registered Ghanaian enterprise engineering Africa’s next retail era"
          subtitle={`${company.name} unifies e-commerce, retail systems, and digital innovation with uncompromising service quality.`}
        />
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10"
          >
            <Image
              src={unsplashPhoto("1522071820081-009f0129c71c")}
              alt="Enterprise team collaboration"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-matte/90 via-transparent to-electric/20" />
          </motion.div>
          <div className="space-y-6 text-muted">
            <p className="text-lg leading-relaxed">
              We partner with ambitious brands to launch digital storefronts,
              automate retail operations, and scale sustainable growth across
              African corridors — online, offline, and everywhere in between.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                "E-commerce technologies",
                "Digital content marketing",
                "Retail management",
                "Online & offline sales systems",
                "Digital innovation programs",
                "Sustainable business design",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-foreground"
                >
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
