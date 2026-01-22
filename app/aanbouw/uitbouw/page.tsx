import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { ServicesGrid } from "@/components/home/services-grid"
import { ExpertsSection } from "@/components/home/experts-section"
import { CTABanner } from "@/components/cta-banner"
import { FeaturesBanner } from "@/components/features-banner"

export const metadata: Metadata = {
  title: "Prefab Uitbouw | De Aanbouw Expert",
  description: "Extra woonruimte? Uw uitbouw op maat. Vraag nu een gratis offerte aan bij De Aanbouw Expert.",
}

export default function UitbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Extra woonruimte? uw uitbouw op Maat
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

              {/* Google Reviews */}
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">UITSTEKEND</span>
                <div className="flex items-center">
                  {[1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-[#fbbf24] text-[#fbbf24]"
                    />
                  ))}
                  <Star className="h-5 w-5 fill-[#fbbf24]/50 text-[#fbbf24]" />
                </div>
                <span className="text-muted-foreground">47 recensies</span>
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
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/images/uitbouw-house.jpg"
                alt="3D illustratie van een uitbouw met vrachtwagen"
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
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Voordelen van een uitbouw
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Met een uitbouw vergroot u een bestaande ruimte in uw woning. Denk aan een grotere 
                  woonkamer, keuken of slaapkamer. Een prefab uitbouw is snel geplaatst en zorgt voor 
                  minimale overlast tijdens de bouwperiode.
                </p>
                <p>
                  Een uitbouw is vaak vergunningsvrij tot 4 meter diepte. Dit betekent dat u snel aan 
                  de slag kunt zonder lange procedures. De waarde van uw woning stijgt direct en u 
                  geniet meteen van extra woonruimte en lichtinval.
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
                alt="Prefab uitbouw module op vrachtwagen"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner 
        title="Heeft u specifieke wensen voor uw uitbouw? De Aanbouw Expert levert maatwerk."
      />

      <ExpertsSection />
      <ServicesGrid />
    </>
  )
}
