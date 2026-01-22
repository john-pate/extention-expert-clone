import Link from "next/link"

interface CTABannerProps {
  title?: string
  buttonText?: string
  buttonHref?: string
}

export function CTABanner({
  title = "Heeft u specifieke wensen voor uw aanbouw? De Aanbouw Expert levert maatwerk.",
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
          <Link
            href={buttonHref}
            className="inline-flex items-center justify-center bg-white text-[#0077be] font-semibold px-8 py-3 rounded-md hover:bg-gray-100 transition-colors"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  )
}
