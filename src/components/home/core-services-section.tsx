"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BarChart3, Cpu, Megaphone, Store } from "lucide-react";
import { coreServices } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";

const icons = {
  store: Store,
  barChart: BarChart3,
  megaphone: Megaphone,
  cpu: Cpu,
};

export function CoreServicesSection() {
  return (
    <section id="services" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core services"
          title="Enterprise-grade capabilities for modern African commerce"
          subtitle="Composable architectures that connect strategy, customer experience, and operational truth."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {coreServices.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group"
              >
                <GlassCard className="h-full overflow-hidden p-0" hover={false}>
                  <div className="relative aspect-[16/10] w-full sm:aspect-[2/1]">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/50 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center gap-2">
                      <div className="rounded-lg bg-electric/20 p-2 text-electric backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {s.description}
                    </p>
                    <Link
                      href="/services"
                      className="mt-4 inline-flex text-sm font-medium text-electric hover:underline"
                    >
                      View service architecture →
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
