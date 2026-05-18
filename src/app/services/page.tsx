import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { pageMedia } from "@/lib/media";
import { unsplashPhoto } from "@/lib/image-url";

export const metadata: Metadata = {
  title: "Enterprise Services",
  description:
    "E-commerce, digital marketing, retail management, consulting, and enterprise solutions for African businesses.",
};

const blocks = [
  {
    id: "ecommerce",
    title: "E-Commerce Solutions",
    image: unsplashPhoto("1563013544-824ae1b704d3"),
    imageAlt: "Digital commerce and online retail experience",
    items: [
      "Multi-vendor marketplaces",
      "Online stores & flagship D2C experiences",
      "Payment integrations (cards, mobile money, bank)",
      "Shopping platforms & headless commerce",
      "Mobile commerce solutions (PWA & native concepts)",
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing Solutions",
    image: unsplashPhoto("1552664730-d307ca884978"),
    imageAlt: "Marketing strategy and brand communications",
    items: [
      "Social media marketing",
      "SEO optimization & technical content",
      "Branding strategy & design systems",
      "Content marketing & editorial engines",
      "Influencer campaigns & creator partnerships",
    ],
  },
  {
    id: "retail",
    title: "Retail Management Systems",
    image: unsplashPhoto("1586528116311-ad8dd3c8310d"),
    imageAlt: "Retail operations and inventory management",
    items: [
      "Inventory management & visibility",
      "Point of Sale (POS) systems",
      "Sales tracking & branch performance",
      "Analytics dashboards for executives",
      "Retail automation & workflow bots",
    ],
  },
  {
    id: "consulting",
    title: "Business Technology Consulting",
    image: unsplashPhoto("1552664730-d307ca884978"),
    imageAlt: "Executive consulting and digital transformation workshop",
    items: [
      "Digital transformation programs",
      "Business strategy & operating models",
      "Technology integration & API strategy",
      "Workflow automation across departments",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Solutions",
    image: unsplashPhoto("1451187580459-43490279c0fa"),
    imageAlt: "Cloud infrastructure and enterprise technology",
    items: [
      "ERP roadmap & integration concepts",
      "CRM systems & lifecycle orchestration",
      "Cloud business solutions",
      "AI business intelligence & forecasting",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="border-b border-white/5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mb-14 overflow-hidden rounded-3xl border border-white/10">
          <div className="relative aspect-[21/9] max-h-[340px] w-full min-h-[200px]">
            <Image
              src={pageMedia.servicesHero.src}
              alt={pageMedia.servicesHero.alt}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-matte/95 via-matte/65 to-matte/20" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Services
            </p>
            <h1 className="mt-2 max-w-3xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Modular offerings that compose into enterprise-grade outcomes
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver/95 sm:text-base">
              Each engagement combines product engineering, change leadership,
              and long-term support — calibrated for Ghanaian and continental
              scale.
            </p>
          </div>
        </div>

        <SectionHeading
          eyebrow="Capability areas"
          title="Structured delivery across the full digital commerce stack"
          subtitle="From discovery and architecture to launch and continuous optimization — with security, clarity, and measurable ROI."
        />

        <div className="space-y-8">
          {blocks.map((b, i) => (
            <GlassCard
              key={b.id}
              className="scroll-mt-28 overflow-hidden p-0"
              id={b.id}
              hover={false}
            >
              <div className="grid gap-0 lg:grid-cols-12">
                <div className="relative aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
                  <Image
                    src={b.image}
                    alt={b.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte/80 to-transparent lg:bg-gradient-to-r" />
                </div>
                <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                        {String.fromCharCode(65 + i)}.
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                        {b.title}
                      </h2>
                    </div>
                    <p className="max-w-md text-sm text-muted md:text-right">
                      Designed with security reviews, vendor due diligence, and
                      investor-ready documentation in mind.
                    </p>
                  </div>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {b.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-foreground"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
