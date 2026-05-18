"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { searchIndex } from "@/lib/site-data";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return searchIndex.slice(0, 6);
    return searchIndex.filter(
      (i) =>
        i.title.toLowerCase().includes(s) ||
        i.desc.toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted transition hover:border-electric/30 hover:text-foreground"
        aria-label="Open search"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded-md border border-white/10 bg-black/30 px-1.5 py-0.5 text-[10px] font-mono text-muted lg:inline">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 p-4 pt-[12vh] backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
          >
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-navy-deep/95 shadow-2xl"
            >
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-muted" />
                <input
                  id="search-title"
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search pages, services, insights…"
                  className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-muted hover:bg-white/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="max-h-80 overflow-y-auto py-2">
                {results.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-3 hover:bg-white/5"
                    >
                      <p className="text-sm font-medium text-foreground">
                        {r.title}
                      </p>
                      <p className="text-xs text-muted">{r.desc}</p>
                    </Link>
                  </li>
                ))}
                {results.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-muted">
                    No matches. Try “commerce”, “consulting”, or “blog”.
                  </li>
                ) : null}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
