"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

const nodes = [
  { id: "commerce", label: "E-Commerce Cloud", x: 18, y: 22 },
  { id: "retail", label: "Retail OS", x: 48, y: 14 },
  { id: "payments", label: "Payments Fabric", x: 78, y: 28 },
  { id: "ai", label: "AI Copilots", x: 32, y: 58 },
  { id: "logistics", label: "Fulfillment Grid", x: 62, y: 62 },
  { id: "insights", label: "Executive BI", x: 50, y: 82 },
];

export function EcosystemMap() {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <GlassCard className="relative overflow-hidden">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
        Digital ecosystem map
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
        Unified commerce nervous system
      </h3>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Explore how Retzone orchestrates storefronts, retail operations, and
        intelligence layers — designed for resilience across African markets.
      </p>

      <div className="relative mt-8 aspect-[16/10] w-full rounded-2xl border border-white/10 bg-gradient-to-br from-navy via-navy-deep to-matte">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden>
          <defs>
            <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5841f" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#16a34a" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {nodes.slice(0, -1).map((n, i) => {
            const t = nodes[(i + 3) % nodes.length];
            return (
              <motion.line
                key={`${n.id}-${t.id}`}
                x1={n.x}
                y1={n.y}
                x2={t.x}
                y2={t.y}
                stroke="url(#line)"
                strokeWidth="0.4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.05 }}
              />
            );
          })}
        </svg>

        {nodes.map((n) => (
          <motion.button
            key={n.id}
            type="button"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            className="absolute w-36 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 text-center text-[10px] font-medium text-foreground backdrop-blur-md sm:text-xs"
            onMouseEnter={() => setHover(n.id)}
            onMouseLeave={() => setHover(null)}
            whileHover={{ scale: 1.06 }}
          >
            {n.label}
            {hover === n.id ? (
              <span className="mt-1 block text-[9px] font-normal text-electric-bright">
                Live orchestration layer
              </span>
            ) : null}
          </motion.button>
        ))}
      </div>
    </GlassCard>
  );
}
