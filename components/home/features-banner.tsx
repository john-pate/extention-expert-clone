"use client"

interface Feature {
  title: string
  description: string
}

interface FeaturesBannerProps {
  features?: Feature[]
}

const defaultFeatures: Feature[] = [
  {
    title: "Duurzaam bouwen",
    description:
      "Door uw aanbouw efficiënt en doordacht te bouwen, kunnen wij zuiniger omgaan met materialen, sneller bouwen en een hogere kwaliteit leveren.",
  },
  {
    title: "Levenslange funderingen",
    description:
      "Doordat de funderingen van De Aanbouw Expert niet van staal zijn gemaakt gaan ze levenslang mee.",
  },
  {
    title: "100% Maatwerk",
    description:
      "Wij denken met u mee en kijken naar uw behoeften. Als Prefab niet bij uw wensen past kijken wij verder met maatwerk oplossingen.",
  },
  {
    title: "Levenslange funderingen",
    description:
      "Doordat de funderingen van De Aanbouw Expert niet van staal zijn gemaakt gaan ze levenslang mee.",
  },
  {
    title: "100% Maatwerk",
    description:
      "Wij denken met u mee en kijken naar uw behoeften. Als Prefab niet bij uw wensen past kijken wij verder met maatwerk oplossingen.",
  },
]

export function FeaturesBanner({ features = defaultFeatures }: FeaturesBannerProps) {
  return (
    <section className="py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#0077be] rounded-3xl px-8 py-12 md:px-12 md:py-16">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {features.map((feature, index) => (
              <div key={index}>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-white/90 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
