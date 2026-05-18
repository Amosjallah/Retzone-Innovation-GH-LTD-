"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CalendarClock } from "lucide-react";

const slots = ["09:00", "11:30", "14:00", "16:30"];

export function ConsultationBooking() {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <GlassCard className="max-w-xl">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-electric/15 p-2 text-electric">
          <CalendarClock className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Book a strategy consultation
          </h3>
          <p className="mt-1 text-sm text-muted">
            Share your objectives — our enterprise team confirms within one
            business day.
          </p>
        </div>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Full name"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
          />
          <input
            required
            type="email"
            placeholder="Work email"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
          />
        </div>
        <input
          required
          placeholder="Company / Organization"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
        />
        <div>
          <label className="text-xs text-muted" htmlFor="pref-date">
            Preferred date
          </label>
          <input
            id="pref-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
          />
        </div>
        <div>
          <p className="text-xs text-muted">Time (GMT)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  slot === s
                    ? "border-electric bg-electric/15 text-foreground"
                    : "border-white/10 text-muted hover:border-white/20"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <textarea
          rows={3}
          placeholder="Goals, constraints, timelines…"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-electric to-electric-bright py-2.5 text-sm font-medium text-white"
        >
          Request confirmation
        </button>
        {sent ? (
          <p className="text-center text-sm text-electric-bright">
            Request received — our team will reach out shortly.
          </p>
        ) : null}
      </form>
    </GlassCard>
  );
}
