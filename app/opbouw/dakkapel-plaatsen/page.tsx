import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { FeaturesBanner } from "@/components/features-banner"
import { CTABanner } from "@/components/cta-banner"
import { ExpertsSection } from "@/components/home/step-section"
import { ServicesGrid } from "@/components/home/popular-solutions"

export const metadata: Metadata = {
  title: "Dakkapel Laten Plaatsen | De Aanbouw Expert",
  description: "Dakkapel laten plaatsen door professionals. Snel, vakkundig en met garantie. Vraag nu een gratis offerte aan.",
}

export default function DakkapelPlaatsenPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Een Dakkapel op Maat?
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
                  className="inline-flex items-center justify-center border-2 border-[#f26522] text-[#f26522] hover:bg-[#f26522] hover:text-white font-semibold px-8 py-4 rounded-full transition-colors bg-transparent"
                >
                  Bekijk de voordelen
                </Link>
              </div>

              {/* Google Reviews Badge */}
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100">
                <span className="font-semibold text-sm text-gray-800">UITSTEKEND</span>
                <div className="flex items-center gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
                </div>
                <span className="text-sm text-gray-600">47 recensies</span>
                <span className="font-semibold text-sm">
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
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/images/dakkapel-house.jpg"
                alt="Dakkapel plaatsen met kraan"
                width={600}
                height={500}
                className="w-full max-w-lg h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturesBanner />

      {/* Voordelen Section */}
      <section id="voordelen" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Voordelen van een Dakkapel
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Een dakkapel is een uitstekende manier om meer ruimte en licht te creëren op uw 
                  zolder. Door het plaatsen van een dakkapel kunt u de zolderruimte optimaal benutten 
                  als extra slaapkamer, werkkamer of hobbyruimte.
                </p>
                <p>
                  Onze dakkapellen worden prefab geproduceerd in onze eigen fabriek, waardoor we 
                  een constante kwaliteit kunnen garanderen. De plaatsing gebeurt meestal binnen 
                  één dag, waardoor de overlast voor u en uw omgeving minimaal is. Bovendien 
                  verhoogt een dakkapel de waarde van uw woning.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Gratis offerte aanvragen
              </Link>
            </div>

            <div className="relative">
              <Image
                src="/images/prefab-delivery.jpg"
                alt="Dakkapel levering"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner 
        title="Heeft u specifieke wensen voor uw dakkapel? De Aanbouw Expert levert maatwerk."
        buttonText="Gratis offerte aanvragen"
        buttonHref="/contact"
      />

      <ExpertsSection />
      <ServicesGrid />
    </>
  )
}
