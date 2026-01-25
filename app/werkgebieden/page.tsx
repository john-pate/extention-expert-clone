import Image from "next/image"
import type { Metadata } from "next"
import { CTABanner } from "@/components/aanbouw/cta-banner"
import { ChecklistSection } from "@/components/checklist-section"
import { InfoSection } from "@/components/info-section"

export const metadata: Metadata = {
  title: "Werkgebied KM Aanbouw | Heel Nederland (alle grote & middelgrote steden)",
  description: "KM Aanbouw werkt door heel Nederland: Randstad, Brabant, Limburg, Gelderland, Overijssel, Groningen, Friesland, Drenthe, Flevoland en Zeeland. Bekijk alle steden.",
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

const contentItems = [
  {
    title: "Randstad & grote steden (altijd in beeld)",
    description:
      "Amsterdam, Rotterdam, Den Haag, Utrecht, Eindhoven, Groningen, Tilburg, Almere, Breda, Nijmegen, Apeldoorn, Haarlem, Arnhem, Zaanstad, Amersfoort, ’s‑Hertogenbosch, Maastricht, Leiden, Dordrecht, Zoetermeer, Zwolle, Deventer, Delft, Heerlen, Leeuwarden, Alkmaar.",
  },
  {
    title: "Noord-Holland",
    description:
      "Amsterdam, Haarlem, Zaanstad (Zaandam), Haarlemmermeer (Hoofddorp), Alkmaar, Hilversum, Amstelveen, Purmerend, Hoorn, Den Helder, Heerhugowaard (Dijk en Waard), Beverwijk, Velsen (IJmuiden), Heemskerk, Castricum, Bussum, Laren, Uithoorn.",
  },
  {
    title: "Zuid-Holland",
    description:
      "Rotterdam, Den Haag, Leiden, Delft, Zoetermeer, Dordrecht, Gouda, Schiedam, Vlaardingen, Nissewaard (Spijkenisse), Capelle aan den IJssel, Rijswijk, Leidschendam-Voorburg, Westland (Naaldwijk), Alphen aan den Rijn, Katwijk, Ridderkerk, Barendrecht, Maassluis, Lansingerland (Bergschenhoek/Bleiswijk), Papendrecht, Sliedrecht, Hellevoetsluis, Brielle, Krimpen aan den IJssel, Voorne aan Zee.",
  },
  {
    title: "Utrecht",
    description:
      "Utrecht, Amersfoort, Nieuwegein, Veenendaal, Zeist, Houten, Woerden, IJsselstein, Soest, De Bilt, Maarssen (Stichtse Vecht), Wijk bij Duurstede.",
  },
  {
    title: "Noord-Brabant",
    description:
      "Eindhoven, Tilburg, Breda, ’s‑Hertogenbosch, Helmond, Roosendaal, Oss, Bergen op Zoom, Oosterhout, Etten-Leur, Waalwijk, Veldhoven, Best, Geldrop-Mierlo, Meierijstad (Veghel), Maashorst (Uden), Boxtel, Gemert-Bakel, Dongen, Drimmelen.",
  },
  {
    title: "Limburg",
    description:
      "Maastricht, Heerlen, Venlo, Sittard-Geleen, Roermond, Weert, Kerkrade, Venray, Brunssum, Landgraaf, Echt-Susteren.",
  },
{
    title: "Gelderland",
    description:
      "Arnhem, Nijmegen, Apeldoorn, Ede, Doetinchem, Zutphen, Harderwijk, Tiel, Wageningen, Barneveld, Nijkerk, Culemborg, Wijchen, Rheden (Dieren), Overbetuwe (Elst), Lingewaard (Bemmel), Zevenaar.",
  },
  {
    title: "Overijssel",
    description:
      "Enschede, Zwolle, Deventer, Hengelo, Almelo, Kampen, Hardenberg, Oldenzaal, Rijssen-Holten, Steenwijk.",
  },
  {
    title: "Flevoland",
    description:
      "Almere, Lelystad, Dronten, Noordoostpolder (Emmeloord), Zeewolde.",
  },
  {
    title: "Groningen",
    description:
      "Groningen, Veendam, Stadskanaal, Midden-Groningen (Hoogezand-Sappemeer), Oldambt (Winschoten), Eemsdelta (Delfzijl/Appingedam), Westerkwartier (Leek), Het Hogeland (Winsum).",
  },
  {
    title: "Friesland",
    description:
      "Leeuwarden, Smallingerland (Drachten), Súdwest-Fryslân (Sneek), Heerenveen, Harlingen, Waadhoeke (Franeker), Dantumadiel (Damwâld), Noardeast-Fryslân (Dokkum).",
  },
  {
    title: "Drenthe",
    description:
      "Emmen, Assen, Hoogeveen, Meppel, Coevorden.",
  },
  {
    title: "Zeeland",
    description:
      "Middelburg, Vlissingen, Goes, Terneuzen, Hulst, Schouwen-Duiveland (Zierikzee).",
  },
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
                Werkgebieden: KM Aanbouw werkt door heel Nederland
              </h1>
              <p className="text-muted-foreground">
                KM Aanbouw is actief in alle provincies en bedient alle grote én middelgrote steden in Nederland. Ook in omliggende plaatsen en dorpen kun je ons inschakelen. Staat jouw woonplaats er niet tussen? Dan is de kans groot dat we er gewoon komen.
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
      <InfoSection items={contentItems} />
      <CTABanner title="Woon je ergens anders? Vraag een offerte aan — we werken landelijk en plannen efficiënt." />
    </>
  )
}
