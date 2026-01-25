import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"

export const metadata: Metadata = {
  title: "Aanbouw opties | Serre, Keuken, Erker, Garage & meer | KM",
  description: "Bekijk alle aanbouw-opties: serre, keukenaanbouw, erker, garage, schuur, kelder, woonkamer of slaapkamer. KM Aanbouw werkt in heel Nederland.",
}

interface ImageItem {
  src: string
  alt: string
  width: number
  height: number
  spanX?: number
  spanY?: number
  aspect?: string
}

const listItems1: string[] = [
  "Serre / tuinkamer",
  "Keukenaanbouw / leefkeuken",
  "Erker (voorzijde/zijgevel)",
  "Garage-aanbouw",
  "Schuur / berging",
  "Kelder (extra opslag of woonruimte)",
  "Woonkamer-aanbouw",
  "Slaapkamer aanbouw (levensloopbestendig)",
];


const images: ImageItem[] = [
  {
    src: "/images/project-1.jpg",
    alt: "Serre project",
    width: 200,
    height: 200,
    spanX: 1,
    spanY: 1,
  },
  {
    src: "/images/project-2.jpg",
    alt: "Moderne aanbouw",
    width: 200,
    height: 200,
    spanX: 1,
    spanY: 1,
  },
  {
    src: "/images/project-3.jpg",
    alt: "Veranda project",
    width: 200,
    height: 300,
    spanX: 1,
    spanY: 2,
    aspect: "3/4",
  },
  {
    src: "/images/project-4.jpg",
    alt: "Balkon uitbouw",
    width: 200,
    height: 200,
    spanX: 1,
    spanY: 1,
  },
  {
    src: "/images/project-5.jpg",
    alt: "Dakkapel project",
    width: 200,
    height: 200,
    spanX: 1,
    spanY: 1,
  },
  {
    src: "/images/project-1.jpg",
    alt: "Extra project",
    width: 200,
    height: 200,
    spanX: 1,
    spanY: 1,
  },
];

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
                Aanbouw opties: kies de uitbreiding die bij jouw woning past
              </h1>
              <p className="text-muted-foreground">
                Elke woning en gezinssituatie is anders. Daarom bouwt KM Aanbouw uitbreidingen die passen bij jouw woonwensen: meer leefruimte, meer licht, extra kamers of praktische opslag.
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
      <ChecklistSection title="Slim besparen (zonder kwaliteitsverlies)"
        items={listItems1}
        images={images} />
      <CTABanner title="Klik door naar de optie die je zoekt of vraag direct een offerte aan." />
    </>
  )
}
