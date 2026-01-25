import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"
import { InfoSection } from "@/components/info-section"

export const metadata: Metadata = {
  title: "Over KM Aanbouw | Betrouwbaar bouwen in heel Nederland",
  description: "KM Aanbouw is specialist in aanbouw, uitbouw, dakopbouw en dakkapel. Eén aanspreekpunt, heldere afspraken, strak resultaat. Lees meer.",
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
  "Duidelijke communicatie en planning",
  "Netjes werken en minimale overlast",
  "Comfort door goede isolatie en luchtdicht bouwen",
  "Oplossingen die passen bij jouw woning én budget",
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
    title: "Samenwerking & kwaliteit",
    description:
      "We werken met vaste partners en duidelijke kwaliteitscontrole. Zo houden we grip op planning en eindresultaat.",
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
                Over KM Aanbouw: extra ruimte bouwen met duidelijke afspraken
              </h1>
              <p className="text-muted-foreground">
                 KM Aanbouw helpt huiseigenaren die willen vergroten zonder gedoe. We combineren vakmanschap met een helder proces: goed luisteren, slim ontwerpen, strak bouwen en netjes opleveren.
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
      <ChecklistSection title="Waar wij voor staan"
        items={listItems1}
        images={images} />
      <InfoSection items={contentItems} />
      <CTABanner title="Maak kennis met KM Aanbouw: plan een adviesgesprek." />
    </>
  )
}
