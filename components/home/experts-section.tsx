import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function ExpertsSection() {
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
              Wij zijn experts voor aanbouw, opbouw en uitbouw
            </h2>
            
            <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8">
              Wanneer u meer ruimte in uw woning wilt, heeft u een aannemer nodig die gespecialiseerd is in aanbouw! 
              Er zijn er veel verschillende mogelijkheden. U kunt kiezen voor een aanbouw, uitbouw, dakopbouw, prefab 
              aanbouw en nog veel meer. Er is altijd wel een vorm die past bij uw woning, wensen en leefstijl. De 
              Aanbouw Expert is uw aannemer die zowel in heel Nederland voor u klaarstaat!
            </p>

            <Link 
              href="/over-ons"
              className="inline-flex items-center gap-2 text-[#f26522] hover:text-[#ff7a33] transition-colors group"
            >
              <span className="border-b-2 border-[#f26522] pb-0.5">Lees verder</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
