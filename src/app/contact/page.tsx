import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/lib/site-data";
import { pageMedia } from "@/lib/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { ConsultationBooking } from "@/components/booking/consultation-booking";
import { QuoteGenerator } from "@/components/quote/quote-generator";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${company.name} — consultations, partnerships, and enterprise inquiries.`,
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s architect your next digital leap"
            subtitle="Elegant enterprise engagement — from first diagnostic call to long-term success reviews."
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={pageMedia.contactHero.src}
              alt={pageMedia.contactHero.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte/70 to-transparent" />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <a
            href={`tel:${company.phoneIntl}`}
            className="glass flex items-start gap-3 rounded-2xl p-5 transition hover:border-electric/30"
          >
            <Phone className="mt-0.5 h-5 w-5 text-electric" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Phone
              </p>
              <p className="mt-1 font-medium text-foreground">{company.phone}</p>
            </div>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="glass flex items-start gap-3 rounded-2xl p-5 transition hover:border-electric/30"
          >
            <Mail className="mt-0.5 h-5 w-5 text-electric" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Email
              </p>
              <p className="mt-1 font-medium text-foreground">{company.email}</p>
            </div>
          </a>
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex items-start gap-3 rounded-2xl p-5 transition hover:border-electric/30"
          >
            <MessageCircle className="mt-0.5 h-5 w-5 text-electric" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                WhatsApp
              </p>
              <p className="mt-1 font-medium text-foreground">Chat with our team</p>
            </div>
          </a>
        </div>

        <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:grid-cols-2">
          <div className="flex gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-electric" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Headquarters
              </p>
              <p className="mt-1 text-sm text-foreground">{company.address}</p>
              <p className="text-sm text-muted">{company.addressLine}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-electric" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Trust & compliance
              </p>
              <p className="mt-1 text-sm text-muted">
                GDPR-aligned data practices, secure client portals, and
                encryption-by-design workflows.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <ConsultationBooking />
          <div className="space-y-8">
            <QuoteGenerator />
            <div className="glass rounded-2xl border border-white/10 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                Enterprise message
              </p>
              <form className="mt-4 space-y-3">
                <input
                  required
                  placeholder="Organization"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
                />
                <input
                  required
                  type="email"
                  placeholder="Work email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-electric/40"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-electric to-electric-bright py-2.5 text-sm font-medium text-white"
                >
                  Send securely
                </button>
              </form>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Accra Central · Map
          </p>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Retzone Innovation — Accra Central area map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.925060874839!2d-0.2057!3d5.5600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf908f4e85ccfd%3A0x3d7526d1e6b7a7f5!2sAccra%20Central%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1715900000000!5m2!1sen!2sgh"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-2 text-xs text-muted">
            Map center: Accra Central business district — final meeting venues
            confirmed on scheduling.
          </p>
        </div>

        <div className="rounded-2xl border border-electric/20 bg-electric/5 p-6 text-sm text-muted">
          <p className="font-medium text-foreground">Live chat</p>
          <p className="mt-2">
            Use the floating assistant for instant triage — or reach us on
            WhatsApp for priority routing to a solutions architect.
          </p>
        </div>
      </div>
    </div>
  );
}
