import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Eye, Sun, Gem, Home } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aanbouw Expert Den Haag | Aanbouw, Uitbouw & Dakkapel",
  description: "De Aanbouw Expert in Den Haag. Specialist in aanbouw, uitbouw, dakkapel en opbouw. Vraag nu een gratis offerte aan voor uw project in Den Haag.",
}

const benefits = [
  {
    icon: Eye,
    title: "Panoramisch Uitzicht",
    description: "Geniet van een breed uitzicht door de hoekramen.",
  },
  {
    icon: Sun,
    title: "Extra Lichtinval",
    description: "Ramen aan meerdere zijden zorgen voor veel daglicht.",
  },
  {
    icon: Gem,
    title: "Karakter",
    description: "Een erker geeft uw woning een klassieke, elegante uitstraling.",
  },
  {
    icon: Home,
    title: "Meer Ruimte",
    description: "Een compacte manier om extra vierkante meters te creëren.",
  },
]

const advantages = [
  "Klassieke, elegante uitstraling",
  "Extra woonruimte",
  "Veel natuurlijk licht",
  "Ideaal als leeshoek of zitplek",
  "Verschillende stijlen mogelijk",
  "Waardeverhoging woning",
]

export default function ErkerPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
                Erker
              </h1>
              <p className="mb-8 text-lg text-background/80 leading-relaxed">
                Een erker is een klassieke uitbouw die karakter toevoegt aan uw woning. Met ramen 
                aan meerdere zijden geniet u van panoramisch uitzicht en veel natuurlijk licht. 
                Ideaal als gezellige zithoek of leesplek.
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
            <h2 className="mb-4 text-3xl font-bold text-balance">Voordelen van een Erker</h2>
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

      {/* CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance">
            Interesse in een erker?
          </h2>
          <p className="mb-8 text-primary-foreground/80">
            Vraag vandaag nog een vrijblijvende offerte aan.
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
