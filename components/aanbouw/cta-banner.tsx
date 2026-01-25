import Link from "next/link"

interface CTABannerProps {
  title?: string
  buttonText?: string
  buttonHref?: string
}

export function CTABanner({
  title = "Vraag een gratis offerte aan en ontvang een helder plan van aanpak.",
  buttonText = "Gratis offerte aanvragen",
  buttonHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0077be] rounded-2xl py-16 px-8 text-center">
          <h2 className="text-white text-2xl md:text-3xl font-bold italic max-w-3xl mx-auto mb-8 leading-relaxed">
            {title}
          </h2>
        </div>
      </div>
    </section>
  )
}
