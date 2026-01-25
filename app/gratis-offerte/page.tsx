import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"
import { InfoSection } from "@/components/info-section"

export const metadata: Metadata = {
  title: "Gratis offerte | KM Aanbouw (Aanbouw, Opbouw, Dakkapel)",
  description: "Vraag een gratis offerte aan bij KM Aanbouw. Snel inzicht in kosten, planning en mogelijkheden. Werkgebied: heel Nederland.",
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
  "Gewenste afmetingen (ongeveer is prima)",
  "Foto’s van de huidige situatie (voor/achter/zij)",
  "Jouw wens: aanbouw/uitbouw/opbouw/dakkapel + afwerkingsniveau",
  "Postcode (voor planning en bereikbaarheid)",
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
const contentItems = [
  {
    title: "Belangrijk: constructie & vergunning",
    description:
      "We starten altijd met een haalbaarheidscheck: draagkracht, constructie, bereikbaarheid en regels van jouw gemeente.",
  },
];
export default function SerrePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
                Gratis offerte aanvragen (snel en vrijblijvend)
              </h1>
              <p className="text-muted-foreground">
                Voor een scherpe en realistische offerte ontvangen we graag:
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
      <ChecklistSection title=""
        items={listItems1}
        images={images} />
      <CTABanner title="Offerte aanvragen (formulier)." />
    </>
  )
}
