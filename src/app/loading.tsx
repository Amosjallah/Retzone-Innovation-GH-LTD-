"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4">
      <motion.div
        className="h-12 w-12 rounded-full border-2 border-electric border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        aria-label="Loading"
      />
      <p className="mt-6 text-sm text-muted">Preparing your enterprise view…</p>
    </div>
  );
}
