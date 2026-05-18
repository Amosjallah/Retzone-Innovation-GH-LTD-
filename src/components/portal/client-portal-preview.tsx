"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const tiles = [
  { label: "Revenue pulse", value: "GHS 12.4M", delta: "+18.2%" },
  { label: "Orders synced", value: "48.2k", delta: "POS + Web" },
  { label: "Automation runs", value: "1.1M", delta: "Last 30 days" },
];

export function ClientPortalPreview() {
  return (
    <GlassCard hover={false} className="overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Client command center
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
            Secure portal — concept preview
          </h3>
          <p className="mt-2 text-sm text-muted">
            Role-based dashboards for executives, retail leads, and technical
            owners. SSO-ready architecture with audit trails.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-electric/35 bg-electric/12 px-3 py-2 text-electric md:flex md:items-center md:gap-2">
          <ShieldCheck className="h-5 w-5" />
          <div className="text-xs">
            <p className="font-semibold">Trust posture</p>
            <p className="text-electric-bright/90">Encrypted &amp; monitored</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {tiles.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-white/10 bg-black/30 p-4"
          >
            <p className="text-xs text-muted">{t.label}</p>
            <p className="mt-2 font-display text-lg font-semibold text-foreground">
              {t.value}
            </p>
            <p className="mt-1 text-[11px] text-accent-gold">{t.delta}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-muted">
        <span className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-electric" />
          Authentication concept: MFA + hardware key ready
        </span>
      </div>
    </GlassCard>
  );
}
