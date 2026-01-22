import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calculator } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-primary py-20 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl text-balance">
            Heeft u specifieke wensen voor uw aanbouw?
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            De Aanbouw Expert levert maatwerk. Neem vandaag nog contact met ons op voor een vrijblijvende offerte.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/aanbouw/kosten">
                <Calculator className="mr-2 h-4 w-4" />
                Kosten Berekenen
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/contact">
                Gratis Offerte Aanvragen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
