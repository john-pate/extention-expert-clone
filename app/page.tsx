import Link from "next/link"
import Image from "next/image"
import { Solutions } from "@/components/home/popular-solutions"
import { ReasonSection } from "@/components/home/reason-section"
import { StepSection } from "@/components/home/step-section"
import { ServiceArea } from "@/components/home/service-area"
import { FAQSection } from "@/components/home/faq-section"

export default function HomePage() {
  return (
    <>
    {/* Hero */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Aanbouw, opbouw of dakkapel? KM Aanbouw regelt extra ruimte — door heel Nederland.
              </h1>
              <p className="text-muted-foreground">
                  Meer licht, meer ruimte en meer wooncomfort zonder verhuizen. KM Aanbouw bouwt aanbouwen, uitbouwen, dakopbouwen en dakkapellen voor woningen door heel Nederland. Van eerste idee tot oplevering: één aanspreekpunt, duidelijke planning en een resultaat dat klopt.
              </p>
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
                  Adviesgesprek plannen
                </Link>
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
      <Solutions />
      <ReasonSection />
      <StepSection />
      <ServiceArea />
      <FAQSection />
    </>
  )
}
