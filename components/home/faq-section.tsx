"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, ChevronUp } from "lucide-react"

const faqItems = [
  {
    id: "aanbouw",
    title: "Aanbouw aan huis laten plaatsen",
    content: `Overweegt u een moderne aanbouw aan uw woning te plaatsen, dan kan de Aanbouw Expert u van dienst zijn. Wij zijn op de hoogte van wet- en regelgeving en kunnen u adviseren over de mogelijkheden. Wij komen graag bij u kijken en kunnen u helpen bij het aanvragen van de benodigde vergunningen voor een aanbouw aan uw huis. Er geldt tegenwoordig een vrijstelling van vergunningen voor aanbouwen tot 4 meter diepte (voorheen 2,5 meter). U kunt derhalve bijvoorbeeld 5 meter breed, 4 meter diep en 4 meter hoog vergunningsvrij bouwen. Een moderne aanbouw aan uw huis levert direct een hoop extra functionele vierkante meters op op en vaak verdubbelt u hiermee direct het bruikbare oppervlakte van bijvoorbeeld de woonkamer. Wij verzorgen graag de benodigde bouwtekeningen en maken samen met u de benodigde berekeningen voor een moderne aanbouw voor uw woning. De Aanbouw Expert biedt naast een keuze uit een groot aantal modellen voor een aanbouw ook het bouwen van een moderne aanbouw op maat. Ook op het gebied van materialen heeft u een grote keuze: hout, glas, steen en combinaties van deze materialen. Kies uit eenvoudige en zeer betaalbare modellen, moderne aanbouwen en uit allerlei extra mogelijkheden zoals schuifdeuren, zonnepanelen, een groendak, extra isolatie of lichtstraten.`,
  },
  {
    id: "aannemer",
    title: "Eén aannemer, verschillende mogelijkheden",
    content: `Bij De Aanbouw Expert kunt u terecht voor alle soorten aanbouwen en uitbouwen. Of u nu kiest voor een prefab aanbouw, een traditionele aanbouw of een combinatie van beide, wij leveren altijd maatwerk. Onze ervaren vakmensen zorgen voor een perfecte afwerking en denken graag met u mee over de beste oplossing voor uw situatie. Van het eerste ontwerp tot de oplevering: wij begeleiden u door het hele proces.`,
  },
  {
    id: "kosten",
    title: "Aanbouw kosten",
    content: `De kosten voor een aanbouw zijn afhankelijk van verschillende factoren zoals de grootte, het type aanbouw, de materialen en de afwerking. Een prefab aanbouw is over het algemeen voordeliger dan een traditionele aanbouw. Bij De Aanbouw Expert krijgt u altijd een transparante offerte zonder verborgen kosten. Neem contact met ons op voor een vrijblijvende prijsopgave voor uw specifieke situatie.`,
  },
]

export function FAQSection() {
  const [openItem, setOpenItem] = useState<string>("aanbouw")

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? "" : id)
  }

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div>
            <p className="text-[#f26522] font-medium text-lg mb-2">
              Aanbouw plaatsen
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
              Lees hier alles over het plaatsen van een aanbouw
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Overweegt u een moderne aanbouw aan uw woning te plaatsen, dan kan de Aanbouw Expert u van dienst zijn. Wij zijn op de hoogte van wet- en regelgeving en kunnen u adviseren over de mogelijkheden.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Contact opnemen
            </Link>
          </div>

          {/* Right Column - Accordion */}
          <div className="space-y-0">
            {faqItems.map((item, index) => (
              <div
                key={item.id}
                className={`border-t border-gray-200 ${index === faqItems.length - 1 ? "border-b" : ""}`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center justify-between w-full py-6 text-left"
                >
                  <span className="text-lg font-bold text-gray-900">
                    {item.title}
                  </span>
                  {openItem === item.id ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {openItem === item.id && (
                  <div className="pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
