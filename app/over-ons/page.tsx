import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Het Bedrijf | De Aanbouw Expert",
  description:
    "Leer meer over De Aanbouw Expert. Jarenlange ervaring in aanbouw, uitbouw en dakopbouw door heel Zuid-Holland.",
}

export default function OverOnsPage() {
  return (
    <>
      {/* Blue Hero Banner */}
      <section className="py-8 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#0077be] rounded-3xl py-16 md:py-24 px-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold italic text-white text-center">
              De Aanbouw Expert
            </h1>
          </div>
        </div>
      </section>

      {/* Wie zijn wij? Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Team Photo */}
            <div className="relative">
              <Image
                src="/images/team-photo.jpg"
                alt="Het team van De Aanbouw Expert"
                width={600}
                height={450}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold italic text-foreground mb-6">
                Wie zijn wij?
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  De Aanbouw Expert is opgericht door Rob Broekman. Hij en zijn team van toegewijde 
                  bouwvakkers verlenen u graag hun uitgebreide service en leveren topkwaliteit 
                  werkzaamheden op het gebied van schilderwerk, stukadoorwerk, behangen, spuitwerk 
                  en meer. Al vele jaren zet de Aanbouw Expert zich in om mooie en kwalitatieve 
                  aanbouwen, verbouwingen en renovaties te realiseren. Het werkgebied beslaat de 
                  gehele provincie Zuid-Holland.
                </p>
                <p>
                  De Aanbouw Expert heeft passie voor het vak, oog voor detail en aandacht voor de 
                  klant hoog in het vaandel staan. Van kleine renovatie tot gehele nieuwbouw, het 
                  team van experts van de Aanbouw Expert staat voor u klaar.
                </p>
                <p>
                  De werkwijze van De Aanbouw Expert is gericht op kwaliteit en duurzaamheid, 
                  lagere kosten en langere tevredenheid. De Aanbouw Expert geeft vooraf een 
                  complete kostenopgave met specificatie van werkwijze, planning en materialen. 
                  Tevens is voor de bouw een CAR-verzekering afgesloten om schade die tijdens de 
                  verbouwing zou kunnen ontstaan te vergoeden.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verbouwingen van hoge kwaliteit Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold italic text-white mb-6">
            Verbouwingen van hoge kwaliteit
          </h2>
          <p className="text-white/90 leading-relaxed text-sm md:text-base">
            Tegenwoordig zijn er ruimere voorwaarden waaronder mag worden gebouwd, zonder dat daarvoor een vergunning nodig is. Mocht u toch een bouwvergunning nodig hebben, dan regelen wij alles voor u met de gemeente. Bij de Aanbouw Expert werken wij graag met betrouwbare en duurzame materialen. Zo is al ons hout FSC gecertificeerd en van hoge kwaliteit. Ook in de details zoeken wij naar betere alternatieven; zo gebruiken wij geen isolatiematerialen meer zoals glaswol en steenwol, maar gebruiken we BioFoam en vlaswol. Deze materialen zijn beter voor het milieu en dat is belangrijk voor nu én de toekomst. Door veel te bouwen met hout en dikkere isolatielagen aan te brengen, houden onze constructies langer en meer warmte vast, waardoor u minder gas hoeft te stoken. Zo zijn onze aanbouw constructies niet alleen milieuvriendelijk, maar ook nog eens goed voor uw portemonnee. Als u besluit een aanbouw door de Aanbouw Expert te laten plaatsen, dan adviseren wij u graag over andere verbeteringen die u kunt laten doen om uw woning nog groter, fijner en zuiniger te maken. Wilt u bijvoorbeeld geen hoge elektriciteitsrekeningen meer betalen? Laat dan door onze professionals zonnepanelen op uw dak plaatsen. Verder kunnen wij u helpen bij de aanleg van een groendak of een lichtstraat en plaatsen we met plezier een dakkapel, opbouw of spouwmuurisolatie voor u. Maak gerust een afspraak met één van de architect met wie wij samenwerken en hij komt graag vrijblijvend langs om alle mogelijkheden met u te bespreken.
          </p>
        </div>
      </section>

      {/* Onze visie Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold italic text-foreground mb-6">
                Onze visie
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Bij de Aanbouw Expert is duurzaam bouwen zowel een centraal begrip als een 
                  noodzaak. Energie wordt schaarser en duurder, onze hulpbronnen raken uitgeput, 
                  waardoor we zuiniger en verstandiger moeten omgaan met wat wij hebben. 
                  Duurzaamheid is het efficiënt gebruiken van wat je al hebt. Met andere woorden: 
                  waarom een nieuw huis kopen als je samen met de Aanbouw Expert je huidige 
                  woning kunt verbeteren? Groter, zuiniger én milieuvriendelijker met behulp van de 
                  Aanbouw Expert. Door uw aanbouw efficiënt en doordacht te bouwen, kunnen wij 
                  zuiniger omgaan met materialen, sneller bouwen en een hogere kwaliteit leveren – 
                  en dat allemaal voor een veel lagere prijs dan onze concurrenten!
                </p>
              </div>

              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-[#1a1a1a] hover:bg-black text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Contact opnemen
              </a>
            </div>

            {/* Right - Company Vans Photo */}
            <div className="relative">
              <Image
                src="/images/company-vans.jpg"
                alt="De Aanbouw Expert bedrijfswagens"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Onze werkwijze Section */}
      <section className="relative h-[500px] md:h-[450px]">
        {/* Background Image */}
        <Image
          src="/images/werkwijze-bg.jpg"
          alt="Moderne glazen aanbouw"
          fill
          className="object-cover"
        />
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="w-full lg:w-1/2 h-full bg-gradient-to-r from-black/80 via-black/70 to-transparent flex items-center">
            <div className="px-8 md:px-16 lg:px-20 max-w-2xl">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold italic text-white mb-6">
                Onze werkwijze
              </h2>
              <p className="text-white/90 leading-relaxed text-sm md:text-base mb-6">
                Vraag via deze website een offerte aan op een van onze unieke aanbouw ontwerpen. U ontvangt van ons 
                een voorlopige offerte via uw e-mail. Deze offerte is duidelijk onderbouwd en geheel vrijblijvend. Wij maken 
                hierna graag een afspraak met u om uw wensen door te nemen. Vaak kunnen wij pas bij u thuis zien welke 
                werkzaamheden noodzakelijk zijn om de gewenste aanbouw te realiseren. Zo kunnen we kijken of er een 
                muur doorgebroken moet worden, bijvoorbeeld en kunnen we direct met elkaar de mogelijkheden 
                bespreken. Als u de Aanbouw Expert wilt inschakelen voor meerwerk, dan kunnen wij alle mogelijkheden en 
                opties tijdens ons bezoek bespreken. Na ons bezoek en het overleg sturen wij u graag een definitieve 
                offerte en met uw goedkeuring van de offerte gaan wij snel van start met de werkzaamheden.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-[#f26522] hover:text-[#e55511] font-semibold transition-colors"
              >
                Offerte aanvragen
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Alles naar eigen wens Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Meeting Room Photo */}
            <div className="relative">
              <Image
                src="/images/meeting-room.jpg"
                alt="Presentatie bij De Aanbouw Expert"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Right - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold italic text-foreground mb-6">
                Alles naar eigen wens
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  Heeft u liever alles exact naar eigen smaak? Ook dat kan met de Aanbouw Expert. 
                  Omdat wij samenwerken met een architectenbureau, kan één van deze architecten 
                  voor een aantrekkelijk prijs uw aanbouw, van schets tot detail, geheel naar uw 
                  smaak ontwerpen. Omdat wij met de uitgebreide en informatieve tekeningen van 
                  de architect voor u een exacte offerte kunnen maken, verdienen de kosten van een 
                  architect zich ook nog eens deels terug. De architect helpt u tevens graag verder 
                  met de rest van uw huis. U krijgt deskundig advies over energiebesparing, lichtinval, 
                  verwarmen, isoleren en uw interieur. Tijdens de bouw komt de architect controleren 
                  of alles inderdaad verloopt naar uw wensen en specificaties. Zo heeft u binnen 
                  enkele weken meer ruimte en meer luxe en dat allemaal zonder zorgen.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-[#1a1a1a] hover:bg-black text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Stuur ons een bericht
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
