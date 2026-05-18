import type { Metadata, Viewport } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AIAssistant } from "@/components/chat/ai-assistant";
import { company } from "@/lib/site-data";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://retzonegh.com"),
  title: {
    default: `${company.name} · African Digital Commerce & Innovation`,
    template: `%s · ${company.shortName}`,
  },
  description: company.subtagline,
  keywords: [
    "Ghana technology company",
    "e-commerce Africa",
    "retail management",
    "digital transformation",
    "Accra",
    "Retzone",
  ],
  openGraph: {
    title: company.tagline,
    description: company.subtagline,
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: "https://retzonegh.com",
  telephone: company.phoneIntl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Accra",
    addressRegion: "Greater Accra",
    addressCountry: "GH",
  },
  sameAs: [company.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body
        className={`${outfit.variable} ${dmSans.variable} noise flex min-h-full flex-col bg-background text-foreground antialiased`}
      >
        <AppProviders>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd),
            }}
          />
          <Navbar />
          <main className="relative flex-1">{children}</main>
          <Footer />
          <AIAssistant />
        </AppProviders>
      </body>
    </html>
  );
}
