import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Leaf, Shield, Wrench } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aanbouw Berekenen | De Aanbouw Expert",
  description: "Bereken de kosten van uw aanbouw. Prefab of traditioneel, wij leveren kwaliteit en duurzaamheid.",
}

const features = [
  {
    icon: Leaf,
    title: "Duurzaam Bouwen",
    description: "Door uw aanbouw efficiënt en doordacht te bouwen, kunnen wij zuiniger omgaan met materialen, sneller bouwen en een hogere kwaliteit leveren.",
  },
  {
    icon: Shield,
    title: "Levenslange Funderingen",
    description: "Doordat de funderingen van De Aanbouw Expert niet van staal zijn gemaakt gaan ze levenslang mee.",
  },
  {
    icon: Wrench,
    title: "100% Maatwerk",
    description: "Wij denken met u mee en kijken naar uw behoeften. Als Prefab niet bij uw wensen past kijken wij verder met maatwerk oplossingen.",
  },
]

const factors = [
  "De grootte van de aanbouw",
  "Het soort aanbouw",
  "Prefab of casco aanbouw",
  "Gebruikte materialen",
  "De afwerking van de aanbouw",
  "Overige factoren",
]

export default function AanbouwPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm">
              <span className="font-semibold">GOED</span>
              <span className="text-background/70">26 recensies</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
              Aanbouw Berekenen
            </h1>
            <p className="mb-8 text-lg text-background/80 leading-relaxed">
              Een woning aanbouw levert direct meer leefruimte op. Een extra slaapkamer, een grotere woonkamer, 
              een garage, serre of andere aanbouw. Op deze pagina kunt u uitgebreide informatie vinden over de 
              aanbouw kosten die u kunt verwachten.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                Offerte Aanvragen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Factors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-balance">Wat zijn de kosten van een aanbouw?</h2>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Wilt u gaan verbouwen? Dan zult u daar een bepaald budget voor moeten reserveren. 
                &apos;Wat zijn de kosten voor een aanbouw?&apos; is een vraag die wij regelmatig ontvangen. 
                Op deze vraag is geen eenduidig antwoord te geven, want de gemiddelde kosten van een aanbouw 
                zijn afhankelijk van allerlei factoren:
              </p>
              <ul className="mb-6 space-y-3">
                {factors.map((factor, index) => (
                  <li key={factor} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {index + 1}
                    </span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link href="/contact">
                  Gratis Offerte Aanvragen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="rounded-xl bg-muted p-8">
              <h3 className="mb-4 text-xl font-semibold">Prijsvoorbeelden aanbouw</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Gebaseerd op een breedte van 5 meter en een diepte van 3 meter:
              </p>
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Standaard Uitvoering</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Prefab</span>
                      <span className="font-semibold">€25.500 - €29.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Casco</span>
                      <span className="font-semibold">€18.750 - €23.000</span>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Klassiek/Modern Uitvoering</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Prefab</span>
                      <span className="font-semibold">€30.000 - €34.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Casco</span>
                      <span className="font-semibold">€26.000 - €29.000</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Sections */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-12">
            <div>
              <h2 className="mb-4 text-2xl font-bold">
                Verdient u de kosten voor een aanbouw terug door waardeverhoging van uw woning?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Het realiseren van een aanbouw aan de woning heeft tal van voordelen. Allereerst het voordeel 
                van de extra ruimte. Een extra slaapkamer, een werkkamer, bijkeuken, garage, een grotere 
                woonkamer of een andere ruimte geeft u extra woongenot. Uw woning krijgt door de extra 
                slaapkamer, de garage of de grotere badkamer meer waarde. Door in een aanbouw te investeren, 
                verdient u de kosten altijd terug.
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">
                Wat is het verschil tussen aanbouw, uitbouw en opbouw?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Een aanbouw aan de woning houdt in dat een afzonderlijke ruimte aan het hoofdgebouw wordt 
                toegevoegd. Met een uitbouw vergroot u een bestaande ruimte. Een opbouw is een extra 
                verdieping bovenop de bestaande bouw, ook wel een dakopbouw genoemd.
              </p>
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-bold">
                Zelf uw aanbouw verzorgen of door een expert?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Het aanbouwen van ruimtes aan de woning vraagt om uitgebreide expertise. De fundering moet 
                goed zijn, de materiaalkeuze moet in orde zijn, er is vakkennis nodig op het gebied van 
                metselen, stukwerk, elektra en er moet goed worden gemeten. Mocht u fouten maken bij de 
                uitvoering dan kan dit ongewenste kosten met zich meebrengen voor herstelwerkzaamheden.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance">Aanbouw, uitbouw tot opbouw.</h2>
          <p className="mb-2 text-xl text-muted-foreground">Prefab tot Maatwerk.</p>
          <p className="mb-8 text-xl text-primary font-semibold">Door heel Nederland!</p>
          <Button size="lg" asChild>
            <Link href="/contact">Stuur ons een bericht</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
