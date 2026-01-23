import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="m-8 bg-foreground text-background rounded-3xl">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>

            <p className="mb-4 text-sm text-background/70">
              KM Aanbouw staat voor netjes bouwen en duidelijke afspraken.
              We werken met heldere oplevermomenten en controleren stap voor stap: fundering, constructie, isolatie, waterdichting en afwerking.
            </p>
            <h3 className="mb-4 text-lg font-semibold">Wat je van ons mag verwachten</h3>
            <div className="mb-4 text-sm text-background/70">
              <p>Duidelijke offerte en werkbeschrijving</p>
              <p>Oplevering met opleverpuntenlijst</p>
              <p>Garantie-afspraken schriftelijk vastgelegd (projectafhankelijk)</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Recensies en klantervaringen</h3>
            <p className="mb-4 text-sm text-background/70">Klantfeedback zegt veel over samenwerking, netheid en opleverkwaliteit. Op deze pagina vind je ervaringen van klanten die kozen voor KM Aanbouw.
              CTA: Ook een plan? Vraag een offerte aan.</p>
          </div>

          {/* Options */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">tips, inspiratie en slimme keuzes</h3>
            <p className="">Onderwerpen die je hier vindt:</p>
            <ul className="mt-5 flex flex-col gap-2 text-sm text-background/70">
              <li>
                Aanbouw kosten & afwerking (casco tot turnkey)
              </li>
              <li>
                Vergunningen en regels (praktisch uitgelegd)
              </li>
              <li>
                Indelingen voor leefkeukens en woonkamers
              </li>
              <li>
                Isolatie, ventilatie en comfort
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Algemene voorwaarden</h3>
            <p>Hier vind je onze algemene voorwaarden met afspraken over:</p>
            <ul className="mt-7 flex flex-col gap-2 text-sm text-background/70">
              <li>
                Offertes en prijsafspraken
              </li>
              <li>
                Planning en uitvoering
              </li>
              <li>
                Meer- en minderwerk
              </li>
              <li>
                Oplevering en betaling
              </li>
              <li>
                Garantie en aansprakelijkheid
              </li>
              <li>
                Tip: voeg op de website bij voorkeur een downloadlink/PDF toe.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-background/70 md:flex-row">
            <p>&copy; {new Date().getFullYear()} KM aanbouw. Alle rechten voorbehouden.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-background">Privacy Policy</Link>
              <Link href="/voorwaarden" className="hover:text-background">Algemene Voorwaarden</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
