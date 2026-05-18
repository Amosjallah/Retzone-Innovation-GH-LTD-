import { unsplashPhoto } from "@/lib/image-url";

export const company = {
  name: "Retzone Innovation (GH) LTD",
  shortName: "Retzone",
  tagline: "Driving Africa’s Digital Commerce Revolution",
  subtagline:
    "Innovative E-commerce, Retail & Digital Solutions For Businesses Across Africa",
  address: "Accra Central, Greater Accra, Ghana",
  addressLine: "Accra, Greater Accra, Ghana",
  phone: "0303930305",
  phoneIntl: "+233303930305",
  email: "hello@retzonegh.com",
  facebook: "https://facebook.com/RetzoneGhana",
  whatsapp: "https://wa.me/233303930305",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const coreServices = [
  {
    title: "E-Commerce Ecosystems",
    description:
      "Multi-vendor marketplaces, enterprise storefronts, and payment-ready commerce rails.",
    icon: "store",
    image: unsplashPhoto("1563013544-824ae1b704d3"),
    imageAlt: "Online commerce and digital shopping experience",
  },
  {
    title: "Retail Intelligence",
    description:
      "POS, inventory, and real-time analytics that synchronize online and offline sales.",
    icon: "barChart",
    image: unsplashPhoto("1586528116311-ad8dd3c8310d"),
    imageAlt: "Retail supply chain and inventory operations",
  },
  {
    title: "Digital Marketing",
    description:
      "Performance-led content, SEO, and brand systems engineered for African markets.",
    icon: "megaphone",
    image: unsplashPhoto("1552664730-d307ca884978"),
    imageAlt: "Marketing professionals and brand storytelling",
  },
  {
    title: "Transformation Consulting",
    description:
      "Roadmaps for cloud, automation, and AI-assisted operations at enterprise scale.",
    icon: "cpu",
    image: unsplashPhoto("1451187580459-43490279c0fa"),
    imageAlt: "Enterprise cloud technology and digital infrastructure",
  },
];

export const whyRetzone = [
  {
    title: "Enterprise engineering",
    body: "Architecture designed for reliability, security, and measurable commercial outcomes.",
    image: unsplashPhoto("1460925895917-afdab827c52f"),
    imageAlt: "Business analytics and performance metrics on displays",
  },
  {
    title: "Africa-first insights",
    body: "Localization, logistics realities, and mobile-first journeys baked into every build.",
    image: unsplashPhoto("1522071820081-009f0129c71c"),
    imageAlt: "Collaborative product and engineering team at work",
  },
  {
    title: "Velocity with governance",
    body: "Rapid delivery without compromising compliance, data ethics, or brand trust.",
    image: unsplashPhoto("1504384308090-c894fdcc538d"),
    imageAlt: "Focused professionals in a fast-paced delivery environment",
  },
];

export const stats = [
  { value: 120, suffix: "+", label: "Digital programs launched" },
  { value: 48, suffix: "%", label: "Avg. revenue uplift (Y1)" },
  { value: 15, suffix: "+", label: "African markets served" },
  { value: 99.9, suffix: "%", label: "Uptime on flagship stacks" },
];

export const testimonials = [
  {
    quote:
      "Retzone rebuilt our retail stack in months — unified inventory, POS, and eCommerce with executive-grade reporting.",
    author: "Chief Operating Officer",
    company: "Regional retail group",
    image: unsplashPhoto("1560250097-0b93528c311a", 400),
    imageAlt: "Portrait of a senior business executive",
  },
  {
    quote:
      "Their team treats digital transformation like a product: disciplined, innovative, and obsessively client-focused.",
    author: "Growth Lead",
    company: "Pan-African logistics brand",
    image: unsplashPhoto("1573496359142-b8d87734a5a2", 400),
    imageAlt: "Portrait of a professional marketing leader",
  },
  {
    quote:
      "From onboarding to launch, the attention to detail and local market nuance was unmatched.",
    author: "Founder",
    company: "Fashion marketplace",
    image: unsplashPhoto("1519345182560-3f2917c472ef", 400),
    imageAlt: "Portrait of a startup founder",
  },
];

export const partners = [
  "Flutterwave",
  "Shopify",
  "AWS",
  "Microsoft",
  "Visa",
  "MTN MoMo",
];

export const blogPosts = [
  {
    slug: "african-ecommerce-2026",
    title: "The New Playbook for African E-Commerce in 2026",
    excerpt: "Omnichannel maturity, embedded finance, and trust architecture.",
    category: "Commerce",
    date: "Apr 12, 2026",
    image: unsplashPhoto("1556742049-0cfed4f6a45d"),
    imageAlt: "Retail technology and customer checkout experience",
  },
  {
    slug: "retail-ai-operations",
    title: "How AI Is Reshaping Retail Operations",
    excerpt: "Forecasting, fulfillment, and clienteling without losing the human touch.",
    category: "Innovation",
    date: "Mar 28, 2026",
    image: unsplashPhoto("1551288049-bebda4e38f71"),
    imageAlt: "Data analytics screens and retail operations",
  },
  {
    slug: "brand-trust-digital",
    title: "Building Trust in Digital-First African Brands",
    excerpt: "Security signals, CX design, and reputational leverage.",
    category: "Marketing",
    date: "Feb 14, 2026",
    image: unsplashPhoto("1542744173-8e7e5348bb0e"),
    imageAlt: "Executive brand and trust discussion",
  },
];

export const caseStudies = [
  {
    title: "Unified commerce for a national retailer",
    industry: "Retail",
    summary:
      "Consolidated 40+ branches with cloud POS, inventory intelligence, and same-day delivery integration.",
    metrics: [
      { label: "Checkout speed", value: "+32%" },
      { label: "Stock variance", value: "-67%" },
      { label: "Online attach rate", value: "2.4×" },
    ],
    image: unsplashPhoto("1556742049-0cfed4f6a45d"),
  },
  {
    title: "B2B marketplace launch",
    industry: "Marketplace",
    summary:
      "Vendor onboarding, escrow-style settlements, and analytics for a multi-category trading platform.",
    metrics: [
      { label: "Vendor activation", value: "18 days" },
      { label: "GMV growth", value: "+210%" },
      { label: "Support tickets", value: "-41%" },
    ],
    image: unsplashPhoto("1460925895917-afdab827c52f"),
  },
  {
    title: "AI-assisted customer intelligence",
    industry: "SaaS",
    summary:
      "Predictive segments, automated outreach, and executive dashboards for a FinTech scale-up.",
    metrics: [
      { label: "Campaign ROI", value: "+59%" },
      { label: "Churn reduction", value: "-18%" },
      { label: "Time-to-insight", value: "-74%" },
    ],
    image: unsplashPhoto("1551288049-bebda4e38f71"),
  },
];

export const timeline = [
  { year: "2019", title: "Foundation", detail: "Corporate formation and first retail pilots." },
  { year: "2021", title: "Platform era", detail: "E-commerce accelerators and POS integrations." },
  { year: "2023", title: "Enterprise scale", detail: "Consulting practice and cloud-native architectures." },
  { year: "2025", title: "AI copilots", detail: "Operational AI, analytics suites, and partner ecosystem." },
  { year: "2026", title: "Continent-wide", detail: "Expansion of digital commerce infrastructure." },
];

export const values = [
  { badge: "S", title: "Service", desc: "Relentless execution for clients and communities." },
  { badge: "A", title: "Accuracy", desc: "Data integrity and accountable delivery." },
  { badge: "Ac", title: "Accomplishment", desc: "Measurable milestones, not vanity metrics." },
  { badge: "R", title: "Respect", desc: "Inclusive collaboration and ethical technology." },
  { badge: "T", title: "Teamwork", desc: "One system from strategy to shipped software." },
];

export const searchIndex: { title: string; href: string; desc: string }[] = [
  { title: "Home", href: "/", desc: "Hero, services overview, and innovation story." },
  { title: "Solutions Showcase", href: "/solutions", desc: "SaaS, mobile, AI, and retail systems." },
  { title: "Enterprise Services", href: "/services", desc: "Commerce, marketing, retail, consulting." },
  { title: "About Retzone", href: "/about", desc: "Mission, vision, values, and timeline." },
  { title: "Case Studies", href: "/projects", desc: "Transformations and performance outcomes." },
  { title: "Blog & Insights", href: "/blog", desc: "Commerce and innovation editorials." },
  { title: "Contact & Consultation", href: "/contact", desc: "Book a strategy session with our team." },
  { title: "Privacy", href: "/privacy", desc: "Data protection and GDPR-aligned practices." },
  { title: "Terms", href: "/terms", desc: "Legal terms for using our digital properties." },
];
