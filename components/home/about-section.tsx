import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="mb-6 text-3xl font-bold md:text-4xl text-balance">
              Aanbouw aan huis laten plaatsen
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Overweegt u een moderne aanbouw aan uw woning te plaatsen, dan kan de Aanbouw Expert u van dienst zijn. 
                Wij zijn op de hoogte van wet- en regelgeving en kunnen u adviseren over de mogelijkheden.
              </p>
              <p>
                Wij komen graag bij u kijken en kunnen u helpen bij het aanvragen van de benodigde vergunningen voor 
                een aanbouw aan uw huis. Er geldt tegenwoordig een vrijstelling van vergunningen voor aanbouwen tot 
                4 meter diepte.
              </p>
              <p>
                Een moderne aanbouw aan uw huis levert direct een hoop extra functionele vierkante meters op en 
                vaak verdubbelt u hiermee direct het bruikbare oppervlakte van bijvoorbeeld de woonkamer.
              </p>
            </div>
            <Button asChild className="mt-6">
              <Link href="/contact">
                Contact Opnemen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <span className="text-sm">Aanbouw Project 1</span>
                  </div>
                </div>
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <span className="text-sm">Aanbouw Project 2</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <span className="text-sm">Aanbouw Project 3</span>
                  </div>
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <span className="text-sm">Aanbouw Project 4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
