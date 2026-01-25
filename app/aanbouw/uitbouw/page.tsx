import Image from "next/image"
import type { Metadata } from "next"
import { ChecklistSection } from "@/components/checklist-section"
import { CTABanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: " Prefab uitbouw | Meer leefruimte met KM Aanbouw",
  description: "Prefab uitbouw aan de achterzijde: grotere woonkamer of leefkeuken. KM Aanbouw levert snelle plaatsing en nette afwerking. Gratis offerte.",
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
const listItems: string[] = [
  "3 meter uitbouw voor leefkeuken",
  "Schuifpui of harmonicapui voor veel licht",
  "Daklicht/koepel voor extra daglicht",
  "Vloerverwarming en strakke wandafwerking",
];
const listItems1: string[] = [
  "Doorlopende isolatieschil (koudebruggen voorkomen)",
  "Nette aansluiting op bestaande vloer en gevel",
  "Correcte afwatering en dakopbouw",
  "Installaties veilig en logisch aangelegd",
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
                Prefab uitbouw: een grotere woonkamer of leefkeuken, zonder verhuizen
              </h1>
              <p>Een uitbouw is meestal een vergroting aan de achterzijde van de woning. Met prefab kunnen we vaak sneller schakelen, terwijl je wel een hoogwaardige, goed geïsoleerde uitbreiding krijgt.</p>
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

      <ChecklistSection title="Populaire keuzes"
        items={listItems}
        images={images} />

      <ChecklistSection title="Waar we op letten"
        items={listItems1}
        images={images} />

      <CTABanner title="Laat ons meedenken over indeling en licht: vraag gratis offerte aan." />
    </>
  )
}
