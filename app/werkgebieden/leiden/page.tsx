import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"
import { InfoSection } from "@/components/info-section"

export const metadata: Metadata = {
  title: "Aanbouw, opbouw & dakkapel in Rotterdam | KM Aanbouw",
  description: "KM Aanbouw realiseert aanbouwen, dakopbouwen en dakkapellen in Rotterdam en omgeving. Heldere planning, nette afwerking en één aanspreekpunt. Gratis offerte.",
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
  "Uitbouw aan de achterzijde voor een grotere woonkamer of leefkeuken",
  "Zij-aanbouw of hoekaanbouw voor extra kamer of berging",
  "Dakopbouw voor extra slaapkamer(s) en badkamer",
  "Dakkapel voor meer licht en stahoogte op zolder",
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
    title: "Ook actief in de omgeving",
    description:
      "Schiedam, Vlaardingen, Capelle aan den IJssel, Barendrecht, Ridderkerk, Krimpen aan den IJssel, Hoogvliet, Spijkenisse.",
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
                Aanbouw in Rotterdam? KM Aanbouw bouwt extra ruimte, strak en betrouwbaar.
              </h1>
              <p className="text-muted-foreground">
                Woon je in Rotterdam en wil je vergroten zonder te verhuizen? Wij bouwen aanbouwen/uitbouwen, dakopbouwen en dakkapellen die passen bij jouw woning en woonwensen. We denken mee over indeling, lichtinval, isolatie en afwerking.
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
      <ChecklistSection title="Wat we vaak maken in deze regio"
        items={listItems1}
        images={images} />
      <InfoSection items={contentItems} />
      <CTABanner title="Vraag een gratis offerte aan (met foto’s en globale maten kunnen we snel schakelen)." />
    </>
  )
}
