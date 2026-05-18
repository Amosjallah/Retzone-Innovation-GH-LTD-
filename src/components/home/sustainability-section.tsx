"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { unsplashPhoto } from "@/lib/image-url";

export function SustainabilitySection() {
  return (
    <section id="sustainability" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Sustainability commitment"
            title="Profitable growth that respects people, planet, and long-term resilience"
            subtitle="We optimize infrastructure for energy efficiency, ethical sourcing of technology vendors, and inclusive economic participation."
          />
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-accent-lime/35 bg-accent-lime/8"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={unsplashPhoto("1509391366360-2e959784a276")}
                alt="Solar panels and sustainable renewable energy"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte/95 via-accent-lime/15 to-transparent" />
            </div>
            <div className="p-8">
              <Leaf className="h-8 w-8 text-accent-lime" />
              <ul className="mt-6 space-y-4 text-sm text-muted">
                <li>Carbon-aware cloud placement and autoscaling policies.</li>
                <li>
                  Partner selection criteria emphasizing fair labor and supply
                  chain transparency.
                </li>
                <li>
                  Digital inclusion programs to upskill retail employees and
                  SME vendors.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
