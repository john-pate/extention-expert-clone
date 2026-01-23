import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { ServicesGrid } from "@/components/home/popular-solutions"
import { ExpertsSection } from "@/components/home/step-section"
import { CTABanner } from "@/components/cta-banner"
import { FeaturesBanner } from "@/components/features-banner"

export const metadata: Metadata = {
  title: "Prefab Dakopbouw | De Aanbouw Expert",
  description: "Prefab dakopbouw - meer ruimte nodig? Ga voor een dakopbouw. Snel geplaatst met minimale overlast. Vraag nu een gratis offerte aan.",
}

export default function PrefabOpbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Meer Ruimte Nodig?
                <br />
                Ga voor een
                <br />
                Dakopbouw
              </h1>

              {/* CTA Buttons */}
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

              {/* Google Reviews Badge */}
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
                <span className="font-semibold text-gray-800">UITSTEKEND</span>
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 half-star" />
                </div>
                <span className="text-gray-600">47 recensies</span>
                <span className="font-semibold">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </span>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <Image
                src="/images/dakopbouw-house.jpg"
                alt="3D illustratie van dakopbouw met kraan"
                width={600}
                height={500}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturesBanner />

      {/* Voordelen van Dakopbouw Section */}
      <section id="voordelen" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Voordelen van een Dakopbouw
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Een dakopbouw is de perfecte oplossing als u meer woonruimte nodig heeft maar uw 
                  tuinoppervlakte wilt behouden. Door naar boven te bouwen in plaats van naar achteren, 
                  creëert u extra leefruimte zonder dat dit ten koste gaat van uw buitenruimte. Een 
                  dakopbouw kan de waarde van uw woning aanzienlijk verhogen.
                </p>
                <p>
                  Met een prefab dakopbouw bent u snel klaar. De modules worden in onze fabriek 
                  geproduceerd en ter plaatse gemonteerd. Dit betekent minimale overlast en een 
                  snelle plaatsing. U kunt kiezen voor een volledige extra verdieping of een 
                  gedeeltelijke opbouw, afhankelijk van uw wensen en budget.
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
                src="/images/dakopbouw.jpg"
                alt="Dakopbouw project"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner 
        title="Heeft u specifieke wensen voor uw dakopbouw? De Aanbouw Expert levert maatwerk."
      />

      <ExpertsSection />
      <ServicesGrid />
    </>
  )
}
