import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { ServicesGrid } from "@/components/home/popular-solutions"
import { ExpertsSection } from "@/components/home/step-section"
import { CTABanner } from "@/components/cta-banner"
import { FeaturesBanner } from "@/components/features-banner"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { QuoteCardsSection } from "@/components/home/quote-cards-section"

export const metadata: Metadata = {
  title: "Prefab Aanbouw | De Aanbouw Expert",
  description:
    "Prefab aanbouw - In 5 dagen staat je prefab aanbouw. Vraag nu een gratis offerte aan.",
}

export default function PrefabAanbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Meer woonruimte?
                <br />
                In 5 dagen staat
                <br />
                je prefab
                <br />
                aanbouw.
              </h1>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-4 rounded-full transition-colors"
                >
                  Gratis offerte aanvragen
                </Link>
                <Link
                  href="#voordelen"
                  className="inline-flex items-center justify-center border-2 border-[#f26522] text-[#f26522] hover:bg-[#f26522] hover:text-white font-semibold px-8 py-4 rounded-full transition-colors"
                >
                  Bekijk de voordelen
                </Link>
              </div>

              {/* Google Reviews */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  UITSTEKEND
                </span>
                <div className="flex items-center">
                  {[1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#fbbc04] text-[#fbbc04]"
                    />
                  ))}
                  <Star className="w-5 h-5 fill-[#fbbc04]/50 text-[#fbbc04]" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-600">47 recensies</span>
                  <span className="text-sm font-medium">
                    <span className="text-[#4285f4]">G</span>
                    <span className="text-[#ea4335]">o</span>
                    <span className="text-[#fbbc04]">o</span>
                    <span className="text-[#4285f4]">g</span>
                    <span className="text-[#34a853]">l</span>
                    <span className="text-[#ea4335]">e</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <Image
                src="/images/aanbouw-prefab.jpg"
                alt="3D render van prefab aanbouw met kraan"
                width={700}
                height={500}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturesBanner />

      {/* Voordelen van Prefab aanbouw Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Voordelen van Prefab aanbouw
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Prefab bouwen heeft zeker voordelen ten opzichte van traditioneel bouwen. Ten eerste 
                  is de periode dat er gewerkt wordt rondom het huis een stuk korter. Daarbij komt dat 
                  een prefab aanbouw voordeliger is dan casco. Een prefab aanbouw wordt namelijk al in 
                  de fabriek geproduceerd, waarna deze naar uw woning gebracht wordt en dus alleen 
                  nog maar geïnstalleerd moet worden. Dit scheelt een hoop tijd en geld, waardoor u dus 
                  goedkoper uit bent. Een prefab aanbouw is dus goedkoop en makkelijk geplaatst.
                </p>
                <p>
                  Ook veranderingen aan een prefab uitbouw kunnen gemakkelijker worden gedaan dan 
                  aan een uitbouw die op de traditionele manier is gebouwd. Extra ruimte aan een woning 
                  geeft niet alleen meerwaarde aan het woongenot, het zorgt ook voor een hogere waarde 
                  van het huis. Een prefab aanbouw is verder misschien minder uitgebreid dan een op 
                  maat gemaakte uitbouw, maar bij een prefab aanbouw is nog steeds heel veel mogelijk. 
                  Zo kunt u bijvoorbeeld een prefab aanbouw met verdieping laten plaatsen.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Gratis offerte aanvragen
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative">
              <Image
                src="/images/prefab-delivery.jpg"
                alt="Prefab aanbouw module op vrachtwagen"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <ExpertsSection />
      <ServicesGrid />
      <CTABanner />
      <TestimonialsSection />
      <QuoteCardsSection />
      <FAQSection />
    </>
  )
}
