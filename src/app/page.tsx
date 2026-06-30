import { AboutSection } from "@/components/home/AboutSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqPreview } from "@/components/home/FaqPreview";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FeatureBand } from "@/components/home/FeatureBand";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      <AboutSection />
      <ServicesSection />
      <FeatureBand />
      <TestimonialsSection />
      <FaqPreview />
      <BlogPreview />
      <ContactSection />
    </>
  );
}
