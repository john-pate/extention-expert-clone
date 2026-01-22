import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Clock, Lightbulb, Maximize, Euro } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Dakkapel | De Aanbouw Expert",
  description: "Prefab dakkapel - binnen één dag geplaatst. Meer ruimte en daglicht op uw zolder. Vraag nu een gratis offerte aan.",
}

const benefits = [
  {
    icon: Clock,
    title: "Binnen Één Dag Geplaatst",
    description: "Een prefab dakkapel kan binnen één dag worden geplaatst.",
  },
  {
    icon: Maximize,
    title: "Meer Ruimte",
    description: "Creëer extra sta-hoogte en bruikbare ruimte op zolder.",
  },
  {
    icon: Lightbulb,
    title: "Meer Daglicht",
    description: "Grote ramen zorgen voor volop natuurlijk licht.",
  },
  {
    icon: Euro,
    title: "Waardeverhoging",
    description: "Een dakkapel verhoogt de waarde van uw woning.",
  },
]

const types = [
  {
    title: "Platte Dakkapel",
    description: "De meest voorkomende dakkapel met een plat dak. Strak en modern.",
    price: "Vanaf €5.500",
  },
  {
    title: "Zadeldak Dakkapel",
    description: "Een dakkapel met een puntdak, passend bij traditionele woningen.",
    price: "Vanaf €7.000",
  },
  {
    title: "Lessenaarsdak Dakkapel",
    description: "Een dakkapel met een schuin aflopend dak naar één kant.",
    price: "Vanaf €6.000",
  },
  {
    title: "Brede Dakkapel",
    description: "Extra brede dakkapel voor maximale ruimtewinst.",
    price: "Vanaf €8.500",
  },
]

const advantages = [
  "Snel geplaatst (vaak binnen 1 dag)",
  "Vaak vergunningsvrij",
  "Minimale overlast",
  "Direct meer woonruimte",
  "Veel daglicht",
  "Waardestijging woning",
]

export default function DakkapelPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
                Dakkapel
              </h1>
              <p className="mb-8 text-lg text-background/80 leading-relaxed">
                Een prefab dakkapel kan binnen één dag worden geplaatst. Het is afhankelijk van de afwerking 
                of ook alles in één dag kan worden opgeleverd. Een dakkapel zorgt voor extra ruimte en 
                daglicht op uw zolder.
              </p>
              <ul className="mb-8 space-y-3">
                {advantages.slice(0, 4).map((advantage) => (
                  <li key={advantage} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Offerte Aanvragen
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-background/30 bg-transparent text-background hover:bg-background/10">
                  <Link href="/aanbouw/kosten">Kosten Berekenen</Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-[4/3] rounded-xl bg-background/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Voordelen van een Dakkapel</h2>
            <p className="text-muted-foreground">
              Waarom kiezen voor een dakkapel
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title}>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Soorten Dakkapellen</h2>
            <p className="text-muted-foreground">
              Kies de dakkapel die het beste bij uw woning past
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {types.map((type) => (
              <Card key={type.title}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{type.title}</span>
                    <span className="text-sm font-normal text-primary">{type.price}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Permits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold text-balance">
              Vergunning voor een dakkapel
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                In veel gevallen is een dakkapel vergunningsvrij. Dit geldt als de dakkapel aan bepaalde 
                voorwaarden voldoet, zoals:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>De dakkapel wordt aan de achterkant van de woning geplaatst</li>
                <li>De dakkapel is niet hoger dan 1,75 meter</li>
                <li>De dakkapel is niet breder dan 50% van het dakvlak</li>
                <li>De onderkant van de dakkapel ligt minimaal 0,5 meter boven de dakvoet</li>
              </ul>
              <p>
                Voldoet uw situatie niet aan deze voorwaarden? Geen probleem, wij helpen u graag met het 
                aanvragen van de benodigde vergunning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance">
            Interesse in een dakkapel?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            Vraag vandaag nog een vrijblijvende offerte aan en ontdek de mogelijkheden.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">
              Gratis Offerte Aanvragen
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
