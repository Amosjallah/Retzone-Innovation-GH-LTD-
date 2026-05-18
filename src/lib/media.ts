import { unsplashPhoto } from "@/lib/image-url";

/**
 * Curated industry imagery — commerce, enterprise tech, retail, teams.
 * Replace with licensed brand photography when available.
 */
export const pageMedia = {
  servicesHero: {
    src: unsplashPhoto("1551434678-e076c223a692"),
    alt: "Technology team collaborating on digital strategy and implementation",
  },
  contactHero: {
    src: unsplashPhoto("1497366216548-37526070297c"),
    alt: "Modern corporate office and professional business environment",
  },
  aboutHero: {
    src: unsplashPhoto("1600880292203-757bb62b4baf"),
    alt: "Diverse business professionals in a strategy meeting",
  },
  statsFeature: {
    src: unsplashPhoto("1551288049-bebda4e38f71"),
    alt: "Executive reviewing business intelligence dashboards and KPIs",
  },
  partnersAmbient: {
    src: unsplashPhoto("1451187580459-43490279c0fa"),
    alt: "Global digital infrastructure and enterprise connectivity",
  },
  newsletterBg: {
    src: unsplashPhoto("1518770660439-4636190af475"),
    alt: "Abstract technology hardware and circuit patterns",
  },
  /**
   * Full-bleed hero — commerce, logistics, delivery teams (wide 16:9 crops, high quality).
   */
  heroBackgroundSlides: [
    {
      src: unsplashPhoto("1563013544-824ae1b704d3", 2560, 93, 1440),
      alt: "E-commerce professional working on laptop with online shopping and digital storefront context",
      caption: "Digital commerce & omnichannel retail",
      focalClass: "object-[center_32%]",
    },
    {
      src: unsplashPhoto("1586528116311-ad8dd3c8310d", 2560, 93, 1440),
      alt: "Warehouse racks and inventory for fulfillment and continental supply chain operations",
      caption: "Logistics, inventory & fulfillment",
      focalClass: "object-[center_40%]",
    },
    {
      src: unsplashPhoto("1522071820081-009f0129c71c", 2560, 93, 1440),
      alt: "Diverse product and engineering team collaborating on shipping digital initiatives",
      caption: "Teams building Africa-scale platforms",
      focalClass: "object-[center_35%]",
    },
  ],
} as const;

/** Retail capability cards — POS, supply chain, stores, loyalty */
export const retailCapabilityImages: { title: string; src: string; alt: string }[] = [
  {
    title: "POS orchestration",
    src: unsplashPhoto("1556742049-0cfed4f6a45d"),
    alt: "Retail checkout and point-of-sale technology",
  },
  {
    title: "RFID-ready inventory",
    src: unsplashPhoto("1586528116311-ad8dd3c8310d"),
    alt: "Warehouse inventory management and logistics",
  },
  {
    title: "Branch analytics",
    src: unsplashPhoto("1542744173-8e7e5348bb0e"),
    alt: "Corporate team analyzing regional performance data",
  },
  {
    title: "Loyalty & CRM hooks",
    src: unsplashPhoto("1521791136064-7986c2929126"),
    alt: "Customer loyalty and partnership collaboration",
  },
];

export const ecommerceFeatureImages: { label: string; src: string; alt: string }[] = [
  {
    label: "Headless & composable storefronts",
    src: unsplashPhoto("1563013544-824ae1b704d3"),
    alt: "Online shopping and secure digital commerce",
  },
  {
    label: "Subscription & membership commerce",
    src: unsplashPhoto("1556742049-0cfed4f6a45d"),
    alt: "Retail customer engagement and subscriptions",
  },
  {
    label: "Payment gateway orchestration",
    src: unsplashPhoto("1563986768609-322da13575f3"),
    alt: "Digital payments and financial technology",
  },
  {
    label: "Marketplace vendor onboarding",
    src: unsplashPhoto("1557804506-669a67965ba0"),
    alt: "Business partnership and marketplace collaboration",
  },
];

export const marketingFeatureImages: { label: string; src: string; alt: string }[] = [
  {
    label: "Omnichannel content systems",
    src: unsplashPhoto("1551434678-e076c223a692"),
    alt: "Creative marketing team planning omnichannel campaigns",
  },
  {
    label: "SEO & discoverability engineering",
    src: unsplashPhoto("1460925895917-afdab827c52f"),
    alt: "Search optimization and analytics dashboards",
  },
  {
    label: "Influencer & creator alliances",
    src: unsplashPhoto("1557804506-669a67965ba0"),
    alt: "Content creators and creative collaboration",
  },
  {
    label: "Brand governance playbooks",
    src: unsplashPhoto("1552664730-d307ca884978"),
    alt: "Brand strategy session and design governance",
  },
];

export const aiCapabilityImages: { title: string; src: string; alt: string }[] = [
  {
    title: "Merchandising AI",
    src: unsplashPhoto("1620712943543-bcc4688e7485"),
    alt: "Artificial intelligence and data-driven retail",
  },
  {
    title: "Realtime analytics",
    src: unsplashPhoto("1551434678-e076c223a692"),
    alt: "Real-time data monitoring and operations center",
  },
  {
    title: "Signal radar",
    src: unsplashPhoto("1550751827-4bd374c3f58b"),
    alt: "Cybersecurity and business intelligence signals",
  },
];
