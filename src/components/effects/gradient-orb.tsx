"use client";

import { motion } from "framer-motion";

export function GradientOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 top-0 h-[360px] w-[360px] rounded-full bg-gradient-to-br from-electric/45 via-accent-gold/22 to-accent-magenta/12 blur-3xl animate-[pulse-glow_6s_ease-in-out_infinite] sm:h-[400px] sm:w-[400px]"
        animate={{ scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-1/4 bottom-0 h-[320px] w-[320px] rounded-full bg-gradient-to-tl from-electric-bright/32 via-electric/14 to-transparent blur-3xl sm:h-[360px] sm:w-[360px]"
        animate={{ scale: [1.05, 1, 1.05], rotate: [0, -5, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
