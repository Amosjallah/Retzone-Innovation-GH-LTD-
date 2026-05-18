import type { Metadata } from "next";
import Image from "next/image";
import { caseStudies } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata: Metadata = {
  title: "Case Studies & Projects",
  description:
    "Digital success stories, business transformations, and measurable client outcomes.",
};

export default function ProjectsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Results that compound — quarter after quarter"
          subtitle="Before-and-after program snapshots illustrating how Retzone blends technology, operations, and brand trust."
        />
        <div className="space-y-12">
          {caseStudies.map((cs) => (
            <GlassCard key={cs.title} className="overflow-hidden p-0">
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
                  <Image
                    src={cs.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white backdrop-blur">
                    {cs.industry}
                  </div>
                </div>
                <div className="p-8">
                  <h2 className="font-display text-2xl font-semibold text-foreground">
                    {cs.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cs.summary}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {cs.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center"
                      >
                        <p className="text-[11px] text-muted">{m.label}</p>
                        <p className="mt-1 font-display text-lg font-semibold text-electric-bright">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
