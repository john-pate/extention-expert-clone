import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Metadata } from "next"
import { FeaturesBanner } from "@/components/features-banner"
import { CTABanner } from "@/components/cta-banner"
import { ExpertsSection } from "@/components/home/step-section"
import { ServicesGrid } from "@/components/home/popular-solutions"

export const metadata: Metadata = {
  title: "Projecten | De Aanbouw Expert",
  description: "Bekijk onze gerealiseerde projecten. Aanbouw, uitbouw, dakopbouw en meer. Vraag nu een gratis offerte aan.",
}

const projects = [
  { id: 1, type: "Aanbouw", location: "Den Haag", image: "/images/project-1.jpg" },
  { id: 2, type: "Dakkapel", location: "Rotterdam", image: "/images/project-2.jpg" },
  { id: 3, type: "Uitbouw", location: "Leiden", image: "/images/project-3.jpg" },
  { id: 4, type: "Dakopbouw", location: "Delft", image: "/images/project-4.jpg" },
  { id: 5, type: "Serre", location: "Zoetermeer", image: "/images/project-5.jpg" },
  { id: 6, type: "Aanbouw", location: "Pijnacker", image: "/images/project-1.jpg" },
  { id: 7, type: "Garage", location: "Den Haag", image: "/images/project-2.jpg" },
  { id: 8, type: "Dakkapel", location: "Rotterdam", image: "/images/project-3.jpg" },
]

export default function ProjectenPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Meer woonruimte nodig? Bekijk hier onze gerealiseerde projecten
              </h1>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-8 py-4 rounded-full transition-colors"
                >
                  Gratis offerte aanvragen
                </Link>
                <Link
                  href="#projecten"
                  className="inline-flex items-center justify-center border-2 border-[#f26522] text-[#f26522] hover:bg-[#f26522] hover:text-white font-semibold px-8 py-4 rounded-full transition-colors"
                >
                  Bekijk de voordelen
                </Link>
              </div>

              {/* Google Reviews Badge */}
              <div className="inline-flex items-center gap-3 bg-white rounded-full px-5 py-3 shadow-md">
                <span className="font-semibold text-gray-800">UITSTEKEND</span>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="h-5 w-5 fill-yellow-400/50 text-yellow-400" />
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
                src="/images/projecten-hero.jpg"
                alt="Prefab aanbouw module op vrachtwagen"
                width={700}
                height={500}
                className="w-full h-auto rounded-2xl shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturesBanner />

      {/* Projects Grid */}
      <section id="projecten" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Onze gerealiseerde projecten
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {projects.map((project) => (
              <div key={project.id} className="group overflow-hidden rounded-2xl bg-white shadow-md">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.type} project in ${project.location}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-foreground">{project.type}</p>
                  <p className="text-sm text-muted-foreground">{project.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner 
        title="Heeft u specifieke wensen voor uw project? De Aanbouw Expert levert maatwerk."
      />

      <ExpertsSection />
      <ServicesGrid />
    </>
  )
}
