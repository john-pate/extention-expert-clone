import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Sun, Leaf, Home, Thermometer } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aanbouw Expert Pijnacker | Aanbouw, Uitbouw & Dakkapel",
  description: "De Aanbouw Expert in Pijnacker. Specialist in aanbouw, uitbouw, dakkapel en opbouw. Vraag nu een gratis offerte aan voor uw project in Pijnacker.",
}

const benefits = [
  {
    icon: Sun,
    title: "Veel Licht",
    description: "Grote glaspartijen zorgen voor optimale lichtinval.",
  },
  {
    icon: Leaf,
    title: "Verbinding met Tuin",
    description: "Geniet van uw tuin, ook bij slecht weer.",
  },
  {
    icon: Home,
    title: "Extra Woonruimte",
    description: "Vergroot uw leefruimte met een veelzijdige ruimte.",
  },
  {
    icon: Thermometer,
    title: "Isolatie",
    description: "Moderne serres zijn goed geïsoleerd voor jaarrond gebruik.",
  },
]

const advantages = [
  "Veel natuurlijk licht",
  "Verbinding tussen binnen en buiten",
  "Waardestijging van uw woning",
  "Veelzijdig gebruik (eethoek, werkplek, lounge)",
  "Verschillende stijlen mogelijk",
  "Optioneel met vloerverwarming",
]

export default function SerrePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
                Serre
              </h1>
              <p className="mb-8 text-lg text-background/80 leading-relaxed">
                Een serre is de perfecte manier om meer licht en ruimte aan uw woning toe te voegen. 
                Geniet van uw tuin, ook bij slecht weer, en creëer een veelzijdige ruimte die het hele 
                jaar door gebruikt kan worden.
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
            <h2 className="mb-4 text-3xl font-bold text-balance">Voordelen van een Serre</h2>
            <p className="text-muted-foreground">
              Waarom kiezen voor een serre aan uw woning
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

      {/* CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance">
            Interesse in een serre?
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
