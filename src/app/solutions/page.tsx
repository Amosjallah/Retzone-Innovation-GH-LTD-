import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { MockDashboard } from "@/components/solutions/mock-dashboard";
import { EcosystemMap } from "@/components/solutions/ecosystem-map";
import { Reveal } from "@/components/motion/reveal";
import { Smartphone } from "lucide-react";
import { unsplashPhoto } from "@/lib/image-url";

export const metadata: Metadata = {
  title: "Digital Solutions Showcase",
  description:
    "SaaS platforms, mobile applications, AI-driven systems, retail technologies, and e-commerce innovations.",
};

const showcases = [
  {
    title: "SaaS commerce control tower",
    body: "Multi-tenant admin, vendor onboarding, and settlement intelligence.",
    img: unsplashPhoto("1556155092-8707de31f9c4"),
  },
  {
    title: "Mobile retail companion",
    body: "Floor staff apps with live stock, upsell prompts, and clienteling.",
    img: unsplashPhoto("1556656793-08538906a4f8"),
  },
  {
    title: "AI-driven operations",
    body: "Forecasting copilots, anomaly alerts, and workflow automations.",
    img: unsplashPhoto("1544197150-b99a580bb7a8"),
  },
];

export default function SolutionsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Solutions showcase"
          title="A living catalog of platforms, interfaces, and intelligent systems"
          subtitle="Explore interactive concepts that mirror how Retzone ships production experiences for ambitious enterprises."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Reveal delay={0}>
            <MockDashboard />
          </Reveal>
          <Reveal delay={0.08}>
            <GlassCard>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                Innovation lab
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                Rapid prototyping runway
              </h3>
              <p className="mt-2 text-sm text-muted">
                Week-zero design sprints, technical spikes, and investor demo
                environments — instrumented with analytics from day one.
              </p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-muted">
                <p>
                  <span className="text-electric-bright">Live experiment:</span> synthetic
                  traffic replay against new checkout hypotheses.
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {showcases.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <GlassCard className="group overflow-hidden p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={s.img}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/40 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <p className="font-display text-lg font-semibold text-white">
                      {s.title}
                    </p>
                    <p className="mt-1 text-sm text-silver/90">{s.body}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3 text-xs text-muted">
                  <Smartphone className="h-4 w-4 text-electric" />
                  Adaptive layouts · Enterprise accessibility
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <EcosystemMap />

        <GlassCard>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Virtual business assistant
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
            Always-on guidance for your teams
          </h3>
          <p className="mt-2 max-w-3xl text-sm text-muted">
            The floating assistant on this site previews how we embed contextual
            help: surfacing policies, runbooks, and metrics inside operational
            tools — not isolated chat windows.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
