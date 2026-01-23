import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

export function ServiceArea() {
  return (
    <section className="relative w-full">
      <div className="relative mx-4 lg:mx-8 rounded-2xl overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')`,
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 lg:py-32">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              Zo werken wij (5 stappen)
            </h2>
            
            <ul className="mb-8 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                <span className="text-muted-foreground">Kennismaking + wensen (ruimte, stijl, budget)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                <span className="text-muted-foreground">Inmeten + ontwerp (indeling, kozijnen, licht)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                <span className="text-muted-foreground">Constructie/vergunning-check (waar nodig)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                <span className="text-muted-foreground">Bouw/plaatsing (prefab of traditioneel)</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                <span className="text-muted-foreground">Afwerking + oplevering (met opleverpuntenlijst)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
