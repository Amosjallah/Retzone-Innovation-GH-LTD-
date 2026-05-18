"use client";

import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useSyncExternalStore, useState } from "react";
import { company, navLinks } from "@/lib/site-data";
import { GlobalSearch } from "@/components/search/global-search";
import { useAppPreferences } from "@/context/app-preferences";
import type { Currency, Locale } from "@/context/app-preferences";

export function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const { locale, setLocale, currency, setCurrency } = useAppPreferences();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <header className="sticky top-0 z-50 border-b border-electric/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3"
        >
          <div className="relative h-9 w-[118px] shrink-0 sm:h-10 sm:w-[132px]">
            <Image
              src="/retzone-logo.png"
              alt={`${company.name} logo`}
              fill
              className="object-contain object-left"
              sizes="(max-width: 640px) 118px, 132px"
              priority
            />
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <GlobalSearch />
          <select
            aria-label="Language"
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-foreground outline-none"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-foreground outline-none"
          >
            <option value="GHS">GHS</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
          {mounted ? (
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-white/10 p-2 text-muted hover:text-foreground"
              aria-label="Toggle color theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          ) : (
            <span className="h-9 w-9 rounded-full border border-white/10" />
          )}
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-electric to-electric-bright px-4 py-2 text-sm font-medium text-white shadow-lg shadow-electric/25"
          >
            Consult
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <GlobalSearch />
          {mounted ? (
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-white/10 p-2 text-muted"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          ) : null}
          <button
            type="button"
            className="rounded-full border border-white/10 p-2 text-foreground"
            aria-label="Open menu"
            onClick={() => setOpen((x) => !x)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden border-t border-white/5 lg:hidden"
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm text-foreground hover:bg-white/5"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-2 py-2 text-xs"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-2 py-2 text-xs"
            >
              <option value="GHS">GHS</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
