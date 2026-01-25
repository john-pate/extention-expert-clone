import Link from "next/link"
import Image from "next/image"
import { ChecklistSection } from "@/components/checklist-section"
import type { Metadata } from "next"
import { CTABanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: " Traditionele aanbouw | Maatwerk door KM Aanbouw",
  description: "Traditionele aanbouw met metselwerk en maatwerkdetails. KM Aanbouw bouwt degelijk, mooi en passend bij jouw woning. Gratis offerte.",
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
                Traditionele aanbouw: maximaal maatwerk, perfect passend bij je woning
              </h1>

              <p>Traditionele aanbouw betekent bouwen op locatie, vaak met metselwerk en volledige vrijheid in details. Ideaal als je aanbouw echt ‘origineel’ moet aanvoelen bij de bestaande woning, of als de situatie complex is.
              </p>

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
      <ChecklistSection title="Populaire keuzes"
        items={listItems}
        images={images} />
      <section className="relative w-full">
        <div className="relative mx-4 lg:mx-8 rounded-2xl overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')`,
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 lg:py-32">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                Resultaat: één geheel
              </h2>
              <p className="text-white">
                We zorgen dat de aanbouw aansluit qua stijl, verhoudingen en materialen. Binnen letten we op looplijnen, licht en comfort (isolatie/ventilatie).
              </p>
            </div>
          </div>
        </div>
      </section>
      <CTABanner title="Wil je een aanbouw die eruitziet alsof hij er altijd al zat? Vraag een offerte aan.
" />
    </>
  )
}
