import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="m-8 bg-foreground text-background rounded-3xl">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">AE</span>
              </div>
              <span className="text-lg font-bold">De Aanbouw Expert</span>
            </div>
            <p className="mb-4 text-sm text-background/70">
              Specialisten in aanbouw, uitbouw en dakopbouw. Prefab en traditionele bouw door heel Nederland.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="tel:070-7370335" className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4" />
                070 - 737 03 35
              </Link>
              <Link href="mailto:info@deaanbouwexpert.nl" className="flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4" />
                info@deaanbouwexpert.nl
              </Link>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Hankweg 54, 2641WV Pijnacker</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Diensten</h3>
            <ul className="flex flex-col gap-2 text-sm text-background/70">
              <li>
                <Link href="/aanbouw/prefab" className="hover:text-background">Prefab Aanbouw</Link>
              </li>
              <li>
                <Link href="/aanbouw/traditioneel" className="hover:text-background">Traditionele Aanbouw</Link>
              </li>
              <li>
                <Link href="/opbouw/dakkapel" className="hover:text-background">Dakkapel</Link>
              </li>
              <li>
                <Link href="/opbouw/prefab" className="hover:text-background">Dakopbouw</Link>
              </li>
              <li>
                <Link href="/opties/serre" className="hover:text-background">Serre</Link>
              </li>
              <li>
                <Link href="/opties/garage" className="hover:text-background">Garage</Link>
              </li>
            </ul>
          </div>

          {/* Options */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Opties</h3>
            <ul className="flex flex-col gap-2 text-sm text-background/70">
              <li>
                <Link href="/opties/keuken" className="hover:text-background">Keuken</Link>
              </li>
              <li>
                <Link href="/opties/woonkamer" className="hover:text-background">Woonkamer</Link>
              </li>
              <li>
                <Link href="/opties/slaapkamer" className="hover:text-background">Slaapkamer</Link>
              </li>
              <li>
                <Link href="/opties/erker" className="hover:text-background">Erker</Link>
              </li>
              <li>
                <Link href="/opties/schuur" className="hover:text-background">Schuur</Link>
              </li>
              <li>
                <Link href="/opties/kelder" className="hover:text-background">Kelder</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Snelle Links</h3>
            <ul className="flex flex-col gap-2 text-sm text-background/70">
              <li>
                <Link href="/projecten" className="hover:text-background">Projecten</Link>
              </li>
              <li>
                <Link href="/over-ons" className="hover:text-background">Over Ons</Link>
              </li>
              <li>
                <Link href="/over-ons/garanties" className="hover:text-background">Garanties</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-background">Contact</Link>
              </li>
              <li>
                <Link href="/aanbouw/kosten" className="hover:text-background">Kosten Berekenen</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-background/70 md:flex-row">
            <p>&copy; {new Date().getFullYear()} De Aanbouw Expert. Alle rechten voorbehouden.</p>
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
