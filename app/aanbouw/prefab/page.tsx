import Image from "next/image"
import type { Metadata } from "next"
import { FAQSection } from "@/components/faq-section"
import { ChecklistSection } from "@/components/checklist-section"

export const metadata: Metadata = {
  title: "Prefab aanbouw | Snel extra ruimte met KM Aanbouw",
  description:
    "Prefab aanbouw laten plaatsen? Snelle bouwtijd, strakke planning en hoge kwaliteit. KM Aanbouw werkt door heel Nederland. Gratis offerte.",
}

const faqItems = [
  {
    id: "aanbouw",
    title: "Is prefab altijd goedkoper?",
    content: `Vaak wel, maar het hangt af van afwerking, fundering en installaties. We maken het transparant in de offerte.`,
  },
];

const listItems: string[] = [
  "Snellere realisatie op locatie",
  "Constante kwaliteit door gecontroleerde productie",
  "Minder afhankelijk van weer en doorlooptijd",
  "Efficiënt materiaalgebruik en nette montage",
];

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
  "Uitbouw aan de achterzijde",
  "Vergroten van keuken of woonkamer",
  "Extra kamer of thuiskantoor",
  "Strakke, moderne aanbouw met grote pui",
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


export default function PrefabAanbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8">
                Prefab aanbouw: snel, strak en efficiënt gebouwd
              </h1>
              <p>Met een prefab aanbouw wordt (een groot deel van) de aanbouw vooraf geproduceerd. Daardoor is de bouwtijd op locatie vaak korter en is de planning beter beheersbaar. Ideaal als je snel extra ruimte wilt met minimale overlast.</p>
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
      <ChecklistSection title="Voordelen van prefab"
        items={listItems}
        images={images} />

      <ChecklistSection title="Prefab is perfect voor"
        items={listItems1}
        images={images} />

      <FAQSection  items={faqItems} title="FAQs"/>
    </>
  )
}
