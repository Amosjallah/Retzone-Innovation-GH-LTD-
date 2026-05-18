"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Brain, LineChart, Radar } from "lucide-react";
import { aiCapabilityImages } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { ClientPortalPreview } from "@/components/portal/client-portal-preview";

const items = [
  {
    title: "Merchandising AI",
    body: "Dynamic assortment and pricing signals based on demand elasticity.",
    icon: Brain,
  },
  {
    title: "Realtime analytics",
    body: "Streaming KPIs with drift alerts for operational peace of mind.",
    icon: LineChart,
  },
  {
    title: "Signal radar",
    body: "Competitive intelligence distilled into actionable weekly briefs.",
    icon: Radar,
  },
];

export function AIShowcaseSection() {
  return (
    <section id="ai" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AI & innovation"
          title="Cognitive copilots for merchandising, service, and executive foresight"
          subtitle="Recommendation engines, anomaly detection, and narrative analytics — responsibly deployed with human oversight."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((item, i) => {
            const visual = aiCapabilityImages[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/50 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-lg bg-black/45 p-2 text-electric backdrop-blur-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-muted">{item.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <ClientPortalPreview />
      </div>
    </section>
  );
}
