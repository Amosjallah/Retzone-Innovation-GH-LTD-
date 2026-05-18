"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { AppPreferencesProvider } from "@/context/app-preferences";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <AppPreferencesProvider>{children}</AppPreferencesProvider>
    </ThemeProvider>
  );
}
