"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Props = {
  end: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
  prefix?: string;
};

export function AnimatedCounter({
  end,
  duration = 2,
  suffix = "",
  decimals = 0,
  prefix = "",
}: Props) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(end * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);

  const text =
    decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <motion.span
      initial={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
    >
      {prefix}
      {text}
      {suffix}
    </motion.span>
  );
}
