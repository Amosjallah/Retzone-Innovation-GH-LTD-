"use client";

import { motion } from "framer-motion";

const bars = [40, 72, 55, 88, 64, 92, 70];

export function MockDashboard() {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-black/50 p-4 shadow-2xl">
      <div className="mb-4 flex items-center justify-between text-xs text-muted">
        <span>Enterprise observability</span>
        <span className="rounded-full bg-electric/15 px-2 py-0.5 text-electric">
          Live feeds
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <p className="text-[10px] text-muted">Session quality</p>
          <p className="mt-1 font-display text-lg text-foreground">A+</p>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <p className="text-[10px] text-muted">Latency</p>
          <p className="mt-1 font-display text-lg text-electric-bright">142ms</p>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
          <p className="text-[10px] text-muted">Signals</p>
          <p className="mt-1 font-display text-lg text-foreground">18</p>
        </div>
      </div>
      <div className="mt-4 flex h-28 items-end justify-between gap-1">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="w-full rounded-t-md bg-gradient-to-t from-electric/20 to-electric"
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.05 }}
          />
        ))}
      </div>
    </div>
  );
}
