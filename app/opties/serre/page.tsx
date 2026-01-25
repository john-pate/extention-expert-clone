import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"

export const metadata: Metadata = {
  title: "Serre aanbouw | Meer licht & ruimte | KM Aanbouw",
  description: "Serre laten bouwen? KM Aanbouw realiseert serres en tuinkamers met goede isolatie, veel glas en nette afwerking. Gratis offerte",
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
  "Isolatie (vloer/dak/wanden) voor comfortabel gebruik",
  "Zonwering of glaskeuze tegen oververhitting",
  "Schuifpui of openslaande deuren naar de tuin",
  "Verlichting en stopcontacten op de juiste plekken",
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
                Serre aanbouw: extra licht en een ruimtelijk gevoel
              </h1>
              <p className="text-muted-foreground">
                Een serre (of tuinkamer) geeft je woning direct meer licht en een open gevoel. Wij helpen je de juiste balans te vinden tussen glas, isolatie en comfort, zodat je serre niet alleen mooi is, maar ook praktisch.              </p>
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
      <ChecklistSection title="Keuzes die het verschil maken"
        items={listItems1}
        images={images} />
      <CTABanner title="Offerte aanvragen voor een serre die echt bij je woning past." />
    </>
  )
}
