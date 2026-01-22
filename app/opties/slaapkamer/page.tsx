import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Bed, Bath, Moon, Baby } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Slaapkamer Uitbreiding | De Aanbouw Expert",
  description: "Extra slaapkamer aan uw woning. Ideaal voor gezinsuitbreiding of logeerkamer. Vraag nu een gratis offerte aan.",
}

const benefits = [
  {
    icon: Bed,
    title: "Extra Slaapruimte",
    description: "Ruimte voor een extra bed of grotere slaapkamer.",
  },
  {
    icon: Baby,
    title: "Kinderkamer",
    description: "Perfect voor gezinsuitbreiding of aparte kinderkamers.",
  },
  {
    icon: Bath,
    title: "En-Suite",
    description: "Combineer met een eigen badkamer voor luxe.",
  },
  {
    icon: Moon,
    title: "Rust & Ruimte",
    description: "Een rustige plek om te ontspannen en te slapen.",
  },
]

const reasons = [
  "Gezinsuitbreiding",
  "Logeerkamer voor gasten",
  "Aparte kinderkamers",
  "Thuiskantoor/slaapkamer",
  "Master bedroom met badkamer",
  "Waardestijging woning",
]

export default function SlaapkamerPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
                Slaapkamer Uitbreiding
              </h1>
              <p className="mb-8 text-lg text-background/80 leading-relaxed">
                Heeft u een extra slaapkamer nodig? Of wilt u uw huidige slaapkamer vergroten? 
                Met een aanbouw of dakopbouw creëert u de slaapruimte die u nodig heeft. Ideaal 
                voor gezinsuitbreiding, logeerkamer of een luxe master bedroom.
              </p>
              <ul className="mb-8 space-y-3">
                {reasons.slice(0, 4).map((reason) => (
                  <li key={reason} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{reason}</span>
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
            <h2 className="mb-4 text-3xl font-bold text-balance">Voordelen van een extra slaapkamer</h2>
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

      {/* Options */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-balance">Mogelijkheden</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-2 font-semibold">Aanbouw</h3>
                  <p className="text-muted-foreground">
                    Een slaapkamer op de begane grond, ideaal als u de trap wilt vermijden.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-2 font-semibold">Dakopbouw</h3>
                  <p className="text-muted-foreground">
                    Extra slaapkamer(s) op de bovenverdieping met behoud van uw tuin.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance">
            Heeft u een extra slaapkamer nodig?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Vraag vandaag nog een vrijblijvende offerte aan.
          </p>
          <Button size="lg" asChild>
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
