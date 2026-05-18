"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function BlogPreviewSection() {
  return (
    <section id="insights" className="border-b border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Blog & insights"
          title="Technology intelligence for operators who move markets"
          subtitle="E-commerce trends, African innovation, AI in business, and retail transformation — curated for leaders."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition hover:border-electric/30"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/80 to-transparent" />
                <p className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-electric">
                  {post.category}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-electric">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{post.date}</span>
                  <Link
                    href="/blog"
                    className="font-medium text-electric hover:underline"
                  >
                    Read
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
