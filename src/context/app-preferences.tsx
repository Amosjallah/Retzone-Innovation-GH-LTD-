"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "fr";
export type Currency = "GHS" | "USD" | "EUR";

type Strings = Record<string, { en: string; fr: string }>;

const strings: Strings = {
  explore: { en: "Explore Solutions", fr: "Explorer les solutions" },
  book: { en: "Book Consultation", fr: "Réserver une consultation" },
  journey: { en: "Start Your Digital Journey", fr: "Commencer votre parcours" },
  newsletter: { en: "Subscribe to intelligence briefings", fr: "Briefings d'intelligence" },
};

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  t: (key: keyof typeof strings) => string;
};

const AppPrefsContext = createContext<Ctx | null>(null);

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [currency, setCurrency] = useState<Currency>("GHS");

  const t = useCallback(
    (key: keyof typeof strings) => strings[key][locale],
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, currency, setCurrency, t }),
    [locale, currency, t],
  );

  return (
    <AppPrefsContext.Provider value={value}>{children}</AppPrefsContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPrefsContext);
  if (!ctx) {
    throw new Error("useAppPreferences must be used within AppPreferencesProvider");
  }
  return ctx;
}

export function formatMoney(amount: number, currency: Currency) {
  try {
    return new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(0)}`;
  }
}
