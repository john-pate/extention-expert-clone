import Link from "next/link"
import Image from "next/image"
import { ChecklistSection } from "@/components/checklist-section"
import type { Metadata } from "next"
import { CTABanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: " Aanbouw kosten | Prijs per m² & factoren | KM Aanbouw",
  description: "Wat kost een aanbouw? Ontdek prijsfactoren, keuzes in afwerking (casco tot turnkey) en bespaartips. Vraag een gratis offerte aan.",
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
  "Afmetingen (m²) en gewenste indeling",
  "Fundering (grondsoort, bereikbaarheid, benodigde diepte)",
  "Constructie (dragende doorbraak, staal, lateien)",
  "Kozijnen en glas (HR++/triple, schuifpui, daklicht)",
  "Dak (plat dak/kap, isolatie, afwatering)",
  "Installaties (elektra, verwarming, ventilatie, water)",
  "Afwerking: casco / wind- en waterdicht / volledig afgewerkt",
  "Vergunning/constructieberekening (indien nodig)",
];
const listItems1: string[] = [
  "Kies casco + eigen afwerking waar je handig bent",
  "Standaard maatvoering waar mogelijk",
  "Maak keuzes in kozijnen en pui (grootte/variant)",
  "Denk vooraf goed na over stopcontacten en lichtpunten (wijzigingen kosten geld)",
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


export default function KostenPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Aanbouw kosten: wat bepaalt de prijs (en hoe houd je grip op je budget)?
              </h1>

              <p>De kosten van een aanbouw hangen sterk af van afmeting, constructie, fundering, afwerking en installaties. Daarom werkt KM Aanbouw met duidelijke fases en opties, zodat je keuzes kunt maken die bij je budget passen.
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
      <ChecklistSection title="Belangrijkste prijsfactoren"
        items={listItems}
        images={images} />
      <ChecklistSection title="Slim besparen (zonder kwaliteitsverlies)"
        items={listItems1}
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
                Transparante offerte
              </h2>
              <p className="text-white">
                Wij splitsen de offerte logisch op (ruwbouw, constructie, installaties, afwerking) zodat je precies ziet waar je voor betaalt.              </p>
            </div>
          </div>
        </div>
      </section>
      <CTABanner title="Gratis offerte aanvragen (met afmetingen + foto’s kunnen we sneller en scherper rekenen).
" />
    </>
  )
}
