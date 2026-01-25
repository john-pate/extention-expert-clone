import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Leaf, Shield, Wrench } from "lucide-react"
import type { Metadata } from "next"
import { ReasonSection } from "@/components/aanbouw/reason-section"
import { StepSection } from "@/components/aanbouw/step-section"
import { CTABanner } from "@/components/aanbouw/cta-banner"

export const metadata: Metadata = {
  title: "Aanbouw laten plaatsen | KM Aanbouw (Prefab & Traditioneel)",
  description: "Aanbouw of uitbouw laten plaatsen? KM Aanbouw bouwt prefab en traditionele aanbouwen met focus op isolatie, licht en afwerking. Gratis offerte.",
}

const features = [
  {
    icon: Leaf,
    title: "Duurzaam Bouwen",
    description: "Door uw aanbouw efficiënt en doordacht te bouwen, kunnen wij zuiniger omgaan met materialen, sneller bouwen en een hogere kwaliteit leveren.",
  },
  {
    icon: Shield,
    title: "Levenslange Funderingen",
    description: "Doordat de funderingen van De Aanbouw Expert niet van staal zijn gemaakt gaan ze levenslang mee.",
  },
  {
    icon: Wrench,
    title: "100% Maatwerk",
    description: "Wij denken met u mee en kijken naar uw behoeften. Als Prefab niet bij uw wensen past kijken wij verder met maatwerk oplossingen.",
  },
]

const factors = [
  "De grootte van de aanbouw",
  "Het soort aanbouw",
  "Prefab of casco aanbouw",
  "Gebruikte materialen",
  "De afwerking van de aanbouw",
  "Overige factoren",
]

export default function AanbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
                Welke aanbouw past bij jou?
              </h1>
              <p className="text-muted-foreground">
                Een aanbouw is een van de meest effectieve manieren om je woning te vergroten. Denk aan een grotere woonkamer, een leefkeuken, een extra (werk)kamer of zelfs een slaapkamer op de begane grond. KM Aanbouw bouwt zowel prefab aanbouwen (snel) als traditionele aanbouwen (maximaal maatwerk).
              </p>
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
      <ReasonSection />
      <StepSection />
      <CTABanner />
    </>
  )
}
