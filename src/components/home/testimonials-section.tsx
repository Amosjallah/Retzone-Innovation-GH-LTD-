"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer testimonials"
          title="Outcomes that earn the confidence of operators and investors"
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.author}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass flex h-full flex-col rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-electric/25">
                  <Image
                    src={t.image}
                    alt={t.imageAlt}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <Quote className="mt-1 h-6 w-6 shrink-0 text-electric" />
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4 text-sm">
                <p className="font-semibold text-foreground">{t.author}</p>
                <p className="text-muted">{t.company}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
