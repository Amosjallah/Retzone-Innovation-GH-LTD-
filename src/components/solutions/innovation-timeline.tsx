"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { timeline } from "@/lib/site-data";

export function InnovationTimeline() {
  const [active, setActive] = useState(timeline.length - 1);

  return (
    <div className="relative">
      <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-electric via-accent-gold/45 to-accent-magenta/30 md:left-1/2 md:-translate-x-px" />
      <div className="space-y-8">
        {timeline.map((item, i) => (
          <motion.button
            key={item.year}
            type="button"
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className={`relative flex w-full text-left md:grid md:grid-cols-2 md:gap-8 ${
              i % 2 === 0 ? "" : "md:flex-row-reverse"
            }`}
          >
            <span
              className={`absolute left-3 mt-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 md:left-1/2 ${
                active === i
                  ? "border-electric bg-electric shadow-[0_0_20px_rgba(245,132,31,0.55)]"
                  : "border-white/30 bg-navy"
              }`}
            />
            <div
              className={`pl-10 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                {item.year}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-foreground">
                {item.title}
              </p>
              <p className="mt-2 text-sm text-muted">{item.detail}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
