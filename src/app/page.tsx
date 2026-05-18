import { HeroSection } from "@/components/home/hero-section";
import { OverviewSection } from "@/components/home/overview-section";
import { CoreServicesSection } from "@/components/home/core-services-section";
import { WhyRetzoneSection } from "@/components/home/why-retzone-section";
import { StatsSection } from "@/components/home/stats-section";
import { DigitalTransformationSection } from "@/components/home/digital-transformation-section";
import { RetailTechSection } from "@/components/home/retail-tech-section";
import { EcommerceSolutionsSection } from "@/components/home/ecommerce-solutions-section";
import { MarketingSection } from "@/components/home/marketing-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { PartnersSection } from "@/components/home/partners-section";
import { AIShowcaseSection } from "@/components/home/ai-showcase-section";
import { SustainabilitySection } from "@/components/home/sustainability-section";
import { BlogPreviewSection } from "@/components/home/blog-preview-section";
import { NewsletterSection } from "@/components/home/newsletter-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <CoreServicesSection />
      <WhyRetzoneSection />
      <StatsSection />
      <DigitalTransformationSection />
      <RetailTechSection />
      <EcommerceSolutionsSection />
      <MarketingSection />
      <TestimonialsSection />
      <PartnersSection />
      <AIShowcaseSection />
      <SustainabilitySection />
      <BlogPreviewSection />
      <NewsletterSection />
    </>
  );
}
