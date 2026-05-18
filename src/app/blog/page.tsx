import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/site-data";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "E-commerce trends, African tech innovation, marketing strategies, retail AI, and digital business guidance.",
};

const tags = [
  "E-commerce trends",
  "Digital business tips",
  "African tech innovation",
  "Marketing strategies",
  "Retail transformation",
  "AI in business",
];

export default function BlogPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Insights"
          title="Editorial intelligence for commerce operators"
          subtitle="Deep perspectives on building trustworthy digital businesses across African markets."
        />
        <div className="mb-10 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <GlassCard
              key={post.slug}
              className="flex flex-col overflow-hidden p-0"
              hover={false}
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/70 to-transparent" />
                <p className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider text-electric">
                  {post.category}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted">{post.date}</p>
                <Link
                  href="#"
                  className="mt-4 inline-flex text-sm font-medium text-electric hover:underline"
                >
                  Read article
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
