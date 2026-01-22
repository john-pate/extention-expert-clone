import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Blog | De Aanbouw Expert",
  description: "Lees onze laatste artikelen over aanbouw, verbouwing en woninguitbreiding.",
}

const blogPosts = [
  {
    id: 1,
    title: "De voordelen van een prefab aanbouw",
    excerpt: "Ontdek waarom steeds meer huiseigenaren kiezen voor een prefab aanbouw. Van snelle plaatsing tot duurzame materialen.",
    date: "15 januari 2026",
    image: "/images/project-1.jpg",
    slug: "voordelen-prefab-aanbouw",
  },
  {
    id: 2,
    title: "Wat kost een aanbouw in 2026?",
    excerpt: "Een compleet overzicht van de kosten voor verschillende soorten aanbouw. Van materiaal tot arbeidskosten.",
    date: "10 januari 2026",
    image: "/images/project-2.jpg",
    slug: "kosten-aanbouw-2026",
  },
  {
    id: 3,
    title: "Vergunning nodig voor je aanbouw?",
    excerpt: "Alles wat je moet weten over de vergunningen voor een aanbouw. Wanneer wel en wanneer niet?",
    date: "5 januari 2026",
    image: "/images/project-3.jpg",
    slug: "vergunning-aanbouw",
  },
  {
    id: 4,
    title: "Duurzaam bouwen met De Aanbouw Expert",
    excerpt: "Hoe wij duurzaamheid integreren in elke aanbouw. Van isolatie tot zonnepanelen.",
    date: "28 december 2025",
    image: "/images/project-4.jpg",
    slug: "duurzaam-bouwen",
  },
  {
    id: 5,
    title: "Dakkapel of dakopbouw: wat past bij jouw woning?",
    excerpt: "De verschillen tussen een dakkapel en dakopbouw uitgelegd. Maak de juiste keuze voor jouw situatie.",
    date: "20 december 2025",
    image: "/images/project-5.jpg",
    slug: "dakkapel-of-dakopbouw",
  },
  {
    id: 6,
    title: "Tips voor het inrichten van je nieuwe aanbouw",
    excerpt: "Van lichtinval tot meubelkeuze: praktische tips voor het optimaal benutten van je nieuwe ruimte.",
    date: "15 december 2025",
    image: "/images/maatwerk-house.jpg",
    slug: "inrichten-aanbouw",
  },
]

export default function BlogPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <span className="text-[#f26522] font-medium">Blog</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Nieuws en artikelen
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl">
            Blijf op de hoogte van de laatste ontwikkelingen in de wereld van aanbouw en verbouwing. 
            Lees onze tips, inspiratie en nieuws.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <Link href={`/over-ons/blog/${post.slug}`}>
                  <div className="relative h-48">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <h2 className="text-xl font-bold text-gray-900 mt-2 hover:text-[#f26522] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mt-3 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center text-[#f26522] font-medium mt-4">
                      Lees meer
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0077be]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white">
            Klaar om te beginnen met uw aanbouw?
          </h2>
          <p className="text-white/90 mt-4 max-w-2xl mx-auto">
            Neem contact met ons op voor een vrijblijvende offerte. Wij denken graag met u mee.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-[#0077be] font-semibold px-8 py-3 rounded-full mt-8 hover:bg-gray-100 transition-colors"
          >
            Contact opnemen
          </Link>
        </div>
      </section>
    </>
  )
}
