import { ServicesGrid } from "@/components/home/popular-solutions"
import { ExpertsSection } from "@/components/home/step-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { QuoteCardsSection } from "@/components/home/quote-cards-section"
import { CTASection } from "@/components/home/cta-section"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Garanties | De Aanbouw Expert",
  description: "Onze garanties voor uw aanbouw. Kwaliteit en zekerheid gegarandeerd.",
}

export default function GarantiesPage() {
  return (
     <>
      <ExpertsSection />
      <HeroSection />
      <ServicesGrid />
      <QuoteCardsSection />
      <FAQSection />
      <TestimonialsSection />
    </>
  )
}
