"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { useAppPreferences, formatMoney } from "@/context/app-preferences";

const packs = [
  { id: "launch", label: "Commerce Launch", base: 18500 },
  { id: "scale", label: "Enterprise Scale", base: 52000 },
  { id: "transform", label: "Digital Transformation", base: 89000 },
];

export function QuoteGenerator() {
  const { currency } = useAppPreferences();
  const [plan, setPlan] = useState(packs[0].id);
  const [vendors, setVendors] = useState(12);

  const selected = packs.find((p) => p.id === plan) ?? packs[0];
  const rate =
    currency === "USD" ? 0.065 : currency === "EUR" ? 0.06 : 1;
  const total = Math.round(selected.base * rate + vendors * 120 * rate);

  return (
    <GlassCard className="max-w-lg">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
        Service quotation
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
        Configure an indicative scope
      </h3>
      <p className="mt-2 text-sm text-muted">
        Professional estimates — final pricing follows discovery. Currency
        reflects your selection in the navigation.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="text-xs text-muted">Program</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {packs.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlan(p.id)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  plan === p.id
                    ? "border-electric bg-electric/15 text-foreground"
                    : "border-white/10 text-muted hover:border-white/20"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs text-muted" htmlFor="vendors">
            Vendor seats (marketplaces)
          </label>
          <input
            id="vendors"
            type="range"
            min={0}
            max={100}
            value={vendors}
            onChange={(e) => setVendors(Number(e.target.value))}
            className="mt-2 w-full accent-electric"
          />
          <p className="text-xs text-muted">{vendors} active vendor workspaces</p>
        </div>
      </div>

      <motion.div
        key={total}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-xl border border-electric/25 bg-electric/10 p-4"
      >
        <p className="text-xs text-muted">Indicative investment band</p>
        <p className="mt-1 font-display text-2xl font-semibold text-foreground">
          {formatMoney(total, currency)}
        </p>
        <p className="mt-1 text-xs text-muted">
          Includes solution architecture, delivery squad, and 90-day success
          review.
        </p>
      </motion.div>
    </GlassCard>
  );
}
