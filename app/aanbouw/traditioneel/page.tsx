import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { ServicesGrid } from "@/components/home/services-grid"
import { ExpertsSection } from "@/components/home/experts-section"
import { CTABanner } from "@/components/cta-banner"
import { FeaturesBanner } from "@/components/features-banner"

export const metadata: Metadata = {
  title: "Traditionele Aanbouw | De Aanbouw Expert",
  description: "Traditionele aanbouw op maat. Klassiek vakmanschap voor uw woning. Vraag nu een gratis offerte aan.",
}

export default function TraditioneleAanbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Extra woonruimte? Traditionele aanbouw op maat.
              </h1>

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
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md border border-gray-100">
                <span className="font-semibold text-gray-800">GOED</span>
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <Star className="h-5 w-5 fill-yellow-400/50 text-yellow-400" />
                </div>
                <span className="text-gray-600">26 recensies</span>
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
                src="/images/traditioneel-house.jpg"
                alt="Traditionele aanbouw 3D illustratie"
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

      {/* Voordelen van Traditionele aanbouw Section */}
      <section id="voordelen" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Voordelen van Traditionele aanbouw
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Een traditionele aanbouw biedt onbeperkte mogelijkheden qua ontwerp en materialen. 
                  In tegenstelling tot prefab, wordt een traditionele aanbouw volledig op maat gemaakt 
                  voor uw specifieke woning en wensen. Dit betekent dat u kunt kiezen uit alle 
                  beschikbare materialen zoals hout, steen, glas en combinaties hiervan.
                </p>
                <p>
                  Bij traditioneel bouwen werken onze ervaren vakmensen ter plaatse aan uw aanbouw. 
                  Dit maakt het mogelijk om tijdens de bouw nog aanpassingen te doen en zorgt voor 
                  een perfecte aansluiting op uw bestaande woning. De Aanbouw Expert begeleidt u 
                  door het hele proces, van ontwerp tot oplevering.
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
                alt="Traditionele aanbouw in aanbouw"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner 
        title="Heeft u specifieke wensen voor uw aanbouw? De Aanbouw Expert levert maatwerk."
      />

      <ExpertsSection />
      <ServicesGrid />
    </>
  )
}
