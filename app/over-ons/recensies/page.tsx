import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Star, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Recensies | De Aanbouw Expert",
  description: "Lees wat onze klanten zeggen over De Aanbouw Expert. 100% aanbevolen door tevreden klanten.",
}

const reviews = [
  {
    id: 1,
    name: "Hans Diepstraten",
    date: "23 December 2025",
    rating: 5,
    text: "De naam zegt het al: de Aanbouw expert. Onze ervaringen zijn 100% positief. Van het eerste contact tot de oplevering, alles verliep vlekkeloos. De communicatie was uitstekend en het eindresultaat heeft onze verwachtingen overtroffen.",
    avatar: "/images/project-1.jpg",
    hasPhoto: true,
  },
  {
    id: 2,
    name: "Anja Wagner",
    date: "10 November 2025",
    rating: 5,
    text: "Betrouwbaar, behulpzaam, vrolijk, deskundig. Heel blij mee, zou dit bedrijf aanraden aan iedereen die een aanbouw overweegt. Het team was altijd bereikbaar en dacht actief mee over oplossingen.",
    initial: "A",
    bgColor: "bg-green-500",
  },
  {
    id: 3,
    name: "Ruud Poot",
    date: "4 November 2025",
    rating: 5,
    text: "Uitermate blij dat we met De Aanbouw Expert in zee zijn gegaan. Na vier weken in de puin zitten stond er een super mooie aanbouw. De vakmensen weten wat ze doen en werken netjes.",
    avatar: "/images/project-2.jpg",
    hasPhoto: true,
  },
  {
    id: 4,
    name: "Sander D",
    date: "23 Oktober 2025",
    rating: 5,
    text: "Eind vorig jaar heeft De Aanbouw Expert bij ons een opbouw en aanbouw geplaatst. We waren voorafgaand best skeptisch: 'Wat als het niet past?' Maar alle zorgen waren onterecht. Perfect werk geleverd!",
    avatar: "/images/project-3.jpg",
    hasPhoto: true,
  },
  {
    id: 5,
    name: "Tim Hooghuis",
    date: "18 September 2025",
    rating: 5,
    text: "Wij zijn ontzettend tevreden over het werk dat dit team heeft geleverd! Vanaf het eerste contact op kantoor tot en met de oplevering was alles top geregeld. Aanrader!",
    initial: "T",
    bgColor: "bg-blue-500",
  },
  {
    id: 6,
    name: "Naomi",
    date: "6 Augustus 2025",
    rating: 5,
    text: "Fijn, betrouwbaar bedrijf met leuke mensen. Ze hebben bij ons een mooie aanbouw geplaatst, een gevel vernieuwd en het dak vernieuwd. Alles binnen de afgesproken tijd en budget.",
    initial: "N",
    bgColor: "bg-green-600",
  },
  {
    id: 7,
    name: "Xichen Sun",
    date: "14 Juli 2025",
    rating: 5,
    text: "Great building company! Efficient and sustainable. They completed our extension on time and the quality exceeded our expectations. Highly recommended!",
    avatar: "/images/project-4.jpg",
    hasPhoto: true,
  },
  {
    id: 8,
    name: "Rienk Steffens",
    date: "8 April 2025",
    rating: 5,
    text: "Door de Aanbouwexpert een aanbouw van 5,5 bij 3 laten plaatsen. Al met al was al het werk binnen 4 weken gedaan. Zeer tevreden over de kwaliteit en de service.",
    initial: "R",
    bgColor: "bg-pink-500",
  },
]

export default function RecensiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                <span className="text-[#f26522] italic">De Aanbouw Expert</span>{" "}
                wordt 100% aanbevolen
              </h1>
              <p className="text-gray-600 mt-4 max-w-2xl">
                Lees wat onze klanten zeggen over hun ervaring met De Aanbouw Expert.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex items-center gap-4">
              <div className="text-center">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold">UITSTEKEND</span>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">47 recensies op Google</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <div 
                key={review.id}
                className="bg-gray-100 rounded-2xl p-6"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {review.hasPhoto ? (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          src={review.avatar || ""}
                          alt={review.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`w-10 h-10 rounded-full ${review.bgColor} flex items-center justify-center text-white font-semibold`}>
                        {review.initial}
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.name}</h3>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  {/* Google Logo */}
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CheckCircle className="w-4 h-4 text-blue-500 ml-1" />
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mt-4 text-sm line-clamp-5">
                  {review.text}
                </p>

                {/* Read More */}
                <button className="text-gray-500 text-sm mt-3 hover:text-gray-700">
                  Lees verder
                </button>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Link
              href="https://www.google.com/search?q=de+aanbouw+expert+recensies"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-gray-900 text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors"
            >
              Bekijk alle recensies op Google
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0077be]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ook tevreden klant worden?
          </h2>
          <p className="text-white/90 mt-4 max-w-2xl mx-auto">
            Neem contact met ons op voor een vrijblijvende offerte en ontdek wat wij voor u kunnen betekenen.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-[#0077be] font-semibold px-8 py-3 rounded-full mt-8 hover:bg-gray-100 transition-colors"
          >
            Gratis offerte aanvragen
          </Link>
        </div>
      </section>
    </>
  )
}
