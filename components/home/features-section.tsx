import { Leaf, Shield, Wrench } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "Duurzaam Bouwen",
    description: "Door uw aanbouw efficiënt en doordacht te bouwen, kunnen wij zuiniger omgaan met materialen, sneller bouwen en een hogere kwaliteit leveren.",
  },
  {
    icon: Shield,
    title: "Levenslange Funderingen",
    description: "Doordat de funderingen van De Aanbouw Expert niet van staal zijn gemaakt gaan ze levenslang mee.",
  },
  {
    icon: Wrench,
    title: "100% Maatwerk",
    description: "Wij denken met u mee en kijken naar uw behoeften. Als Prefab niet bij uw wensen past kijken wij verder met maatwerk oplossingen.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-muted py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
