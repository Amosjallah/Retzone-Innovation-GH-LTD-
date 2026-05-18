import Link from "next/link";
import Image from "next/image";
import { company, navLinks } from "@/lib/site-data";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-deep">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="relative mb-4 h-12 w-[156px]">
              <Image
                src="/retzone-logo.png"
                alt={`${company.name} logo`}
                fill
                className="object-contain object-left"
                sizes="156px"
              />
            </div>
            <p className="font-display text-lg font-semibold text-foreground">
              {company.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Next-generation African technology partner for commerce, retail
              systems, and sustainable digital growth.
            </p>
            <a
              href={company.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-electric hover:underline"
            >
              <Globe className="h-4 w-4" />
              Retzone Ghana
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                <span>{company.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="h-4 w-4 shrink-0 text-electric" />
                <a href={`tel:${company.phoneIntl}`} className="hover:text-foreground">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="h-4 w-4 shrink-0 text-electric" />
                <a href={`mailto:${company.email}`} className="hover:text-foreground">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Newsletter
            </p>
            <p className="mt-3 text-sm text-muted">
              Executive briefings on African digital commerce and innovation.
            </p>
            <form className="mt-4 flex flex-col gap-2">
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-electric/40"
              />
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-electric to-electric-bright py-2 text-sm font-medium text-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.shortName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy & GDPR
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Security & Trust
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
