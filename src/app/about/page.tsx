import type { Metadata } from "next";
import Image from "next/image";
import { company, values } from "@/lib/site-data";
import { pageMedia } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { InnovationTimeline } from "@/components/solutions/innovation-timeline";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata: Metadata = {
  title: "About",
  description: `Mission, vision, values, and corporate story — ${company.name}.`,
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Corporate narrative"
            title="Built in Ghana to power Africa’s digital commerce advantage"
            subtitle={`${company.name} is a fully registered Private Limited Liability company charting a disciplined path from Accra to the continent’s most demanding enterprise environments.`}
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:aspect-square">
            <Image
              src={pageMedia.aboutHero.src}
              alt={pageMedia.aboutHero.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-matte/50 to-transparent" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <GlassCard hover={false}>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Redefine how African businesses launch, operate, and scale digital
              commerce — pairing human service excellence with resilient
              technology.
            </p>
          </GlassCard>
          <GlassCard hover={false}>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Become the continent’s most trusted innovation partner for retail
              modernization, cloud ecosystems, and ethical AI adoption.
            </p>
          </GlassCard>
        </div>

        <div>
          <SectionHeading
            eyebrow="Core values"
            title="S.A.R.T. — the cultural code that governs every engagement"
            subtitle="Service · Accuracy · Accomplishment · Respect · Teamwork"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <GlassCard key={v.title} className="h-full text-center">
                <p className="mx-auto flex min-h-10 min-w-10 items-center justify-center rounded-full bg-electric/15 px-2 font-display text-xs font-bold text-electric sm:text-sm">
                  {v.badge}
                </p>
                <p className="mt-4 font-display text-sm font-semibold text-foreground">
                  {v.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {v.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <GlassCard hover={false}>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Sustainability & innovation culture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Our sustainability philosophy treats responsible technology as a
              competitive advantage: efficient infrastructure, transparent
              sourcing, and inclusive growth for retail workforces.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Innovation is not a side lab — it is woven into delivery squads,
              leadership rituals, and client governance forums.
            </p>
          </GlassCard>
          <GlassCard hover={false}>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Leadership mindset & growth horizon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We operate with board-level clarity: defined KPIs, ethical AI
              guardrails, and candid communication when tradeoffs arise.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Future plans emphasize pan-African partnerships, deeper payment and
              logistics fusion, and proprietary retail intelligence products.
            </p>
          </GlassCard>
        </div>

        <div>
          <SectionHeading
            eyebrow="Interactive timeline"
            title="Milestones on the innovation arc"
            align="center"
          />
          <InnovationTimeline />
        </div>
      </div>
    </div>
  );
}
