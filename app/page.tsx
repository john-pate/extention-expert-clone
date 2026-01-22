import { HeroSection } from "@/components/home/hero-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { ExpertsSection } from "@/components/home/experts-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { QuoteCardsSection } from "@/components/home/quote-cards-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <ExpertsSection />
      <TestimonialsSection />
      <QuoteCardsSection />
      <FAQSection />
    </>
  )
}
