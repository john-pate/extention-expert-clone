import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, CheckCircle2 } from "lucide-react"

const reviews = [
  {
    name: "Hans Diepstraten",
    date: "23 December 2025",
    avatar: null,
    avatarColor: "bg-gray-300",
    initial: "H",
    hasPhoto: true,
    text: "De naam zegt het al: de Aanbouw expert. Onze ervaringen zijn 100% positief...",
    hasImage: true,
  },
  {
    name: "Anja Wagner",
    date: "10 November 2025",
    avatar: null,
    avatarColor: "bg-green-500",
    initial: "A",
    hasPhoto: false,
    text: "Betrouwbaar, behulpzaam, vrolijk, deskundig. Heel blij mee, zou dit bedrijf aanraden aan iedereen die...",
    hasImage: false,
  },
  {
    name: "Ruud Poot",
    date: "4 November 2025",
    avatar: null,
    avatarColor: "bg-gray-300",
    initial: "R",
    hasPhoto: true,
    text: "Uitermate blij dat we met De Aanbouw Expert in zee zijn gegaan. Na vier weken in de puin zitten stond er een super...",
    hasImage: false,
  },
  {
    name: "Sander D",
    date: "23 Oktober 2025",
    avatar: null,
    avatarColor: "bg-gray-300",
    initial: "S",
    hasPhoto: true,
    text: "Eind vorig jaar heeft De Aanbouw Expert bij ons een opbouw en aanbouw geplaatst. We waren voorafgaand best skeptisch: 'W...",
    hasImage: false,
  },
  {
    name: "Tim Hooghuis",
    date: "18 September 2025",
    avatar: null,
    avatarColor: "bg-blue-500",
    initial: "T",
    hasPhoto: false,
    text: "Wij zijn ontzettend tevreden over het werk dat dit team heeft geleverd! Vanaf het eerste contact op kantoor tot en met...",
    hasImage: false,
  },
  {
    name: "Naomi",
    date: "6 Augustus 2025",
    avatar: null,
    avatarColor: "bg-green-500",
    initial: "N",
    hasPhoto: false,
    text: "Fijn, betrouwbaar bedrijf met leuke mensen. Ze hebben bij ons een mooie aanbouw geplaatst, een gevel...",
    hasImage: false,
  },
  {
    name: "Xichen Sun",
    date: "14 Juli 2025",
    avatar: null,
    avatarColor: "bg-gray-300",
    initial: "X",
    hasPhoto: true,
    text: "Great building company! Efficient and sustainable",
    hasImage: false,
  },
  {
    name: "Rienk Steffens",
    date: "8 April 2025",
    avatar: null,
    avatarColor: "bg-pink-500",
    initial: "R",
    hasPhoto: false,
    text: "Door de Aanbouwexpert een aanbouw van 5,5 bij 3 laten plaatsen. Al met al was al het werk binnen 4 weken gedaan....",
    hasImage: false,
  },
]

// Google G logo component
function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" className="flex-shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-bold">
            <span className="text-[#f26522] italic">De Aanbouw Expert </span>
            <span className="text-foreground">wordt 100% aanbevolen</span>
          </h2>
          <Button asChild className="bg-black hover:bg-gray-800 text-white w-fit">
            <Link href="/recensies">Bekijk alle recensies</Link>
          </Button>
        </div>

        {/* Reviews Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-[#f5f5f5] border-0 shadow-none">
              <CardContent className="p-5">
                {/* Header with avatar, name, date, and Google logo */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    {review.hasPhoto ? (
                      <div className="h-10 w-10 rounded-full bg-gray-300 overflow-hidden">
                        <Image
                          src={`https://i.pravatar.cc/40?u=${review.name}`}
                          alt={review.name}
                          width={40}
                          height={40}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`h-10 w-10 rounded-full ${review.avatarColor} flex items-center justify-center text-white font-semibold`}>
                        {review.initial}
                      </div>
                    )}
                    {/* Name and date */}
                    <div>
                      <p className="font-semibold text-sm text-foreground">{review.name}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  {/* Google logo */}
                  <GoogleLogo />
                </div>

                {/* Stars with verified checkmark */}
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#f5b000] text-[#f5b000]" />
                  ))}
                  <CheckCircle2 className="h-4 w-4 text-[#4285F4] ml-1" />
                </div>

                {/* Review text */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                  {review.text}
                </p>

                {/* Optional image */}
                {review.hasImage && (
                  <div className="mb-2">
                    <Image
                      src="/images/project-1.jpg"
                      alt="Project foto"
                      width={120}
                      height={80}
                      className="rounded-lg object-cover"
                    />
                  </div>
                )}

                {/* Read more link */}
                <button className="text-sm text-muted-foreground hover:text-foreground underline-offset-2">
                  Lees verder
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
