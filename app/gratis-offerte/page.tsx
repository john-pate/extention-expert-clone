import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gratis Offerte Aanvragen | De Aanbouw Expert",
  description: "Vraag een gratis offerte aan voor uw aanbouw, uitbouw of dakkapel. Kies tussen prefab of maatwerk oplossingen.",
}

const prefabFeatures = [
  "Online configurator",
  "Snel geplaatst",
  "Voordeliger",
  "Direct prijs inzicht",
]

export default function GratisOffertePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Logo */}
      <div className="py-8 flex justify-center">
        <Link href="/" className="flex items-center gap-1">
          <div className="flex flex-col items-start">
            <span className="text-xs font-bold text-[#0077be] leading-none">DE</span>
            <span className="text-xl font-bold text-[#0077be] leading-tight tracking-tight">AANBOUW</span>
            <span className="text-xl font-bold text-[#0077be] leading-tight tracking-tight">EXPERT</span>
          </div>
          <svg viewBox="0 0 50 50" className="h-12 w-12 ml-1" fill="#0077be">
            <path d="M10 45 L10 25 L25 10 L40 25 L40 45 L28 45 L28 32 L22 32 L22 45 Z" />
            <rect x="30" y="30" width="6" height="10" />
          </svg>
        </Link>
      </div>

      {/* Main Content */}
      <main className="px-4 md:px-8 lg:px-16 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-foreground mb-12">
            Maak een keuze: Prefab of Maatwerk?
          </h1>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Prefab: Aanbouw Card */}
            <div className="border border-gray-200 rounded-2xl p-8 relative">
              {/* Vertical dashed line on right side for desktop */}
              <div className="hidden md:block absolute right-0 top-8 bottom-8 border-r border-dashed border-gray-300" />
              
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Prefab: Aanbouw
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Met prefab kies je voor snelheid en gemak. Dankzij onze handige configurator 
                stel je zelf jouw aanbouw samen en zie je direct de mogelijkheden en prijs. 
                Als je snel wilt uitbreiden tegen een scherpe prijs.
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {prefabFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href="/gratis-offerte/aanbouw"
                className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Offerte aanvragen
              </Link>

              {/* House Image */}
              <div className="mt-8">
                <Image
                  src="/images/uitbouw-house.jpg"
                  alt="Prefab Aanbouw"
                  width={400}
                  height={300}
                  className="w-full max-w-sm h-auto"
                />
              </div>
            </div>

            {/* Prefab: Dakkapel Card */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Prefab: Dakkapel
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Met prefab kies je voor extra woonruimte zonder gedoe. Dankzij onze handige 
                configurator stel je zelf jouw dakopbouw samen en zie je direct de 
                mogelijkheden en prijs.
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {prefabFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href="/gratis-offerte/dakkapel"
                className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Offerte aanvragen
              </Link>

              {/* House Image */}
              <div className="mt-8">
                <Image
                  src="/images/dakkapel-house.jpg"
                  alt="Prefab Dakkapel"
                  width={400}
                  height={300}
                  className="w-full max-w-sm h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
