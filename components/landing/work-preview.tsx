import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "FinEdge Dashboard",
    category: "FinTech",
    description:
      "A real-time financial analytics dashboard processing 2M+ transactions daily.",
    tags: ["React", "Node.js", "PostgreSQL"],
    image: "/images/finedge.jpg",
  },
  {
    title: "MedConnect Portal",
    category: "Healthcare",
    description:
      "HIPAA-compliant patient portal serving 500K+ users with telehealth integration.",
    tags: ["Next.js", "TypeScript", "Azure"],
    image: "/images/medconnect.jpg",
  },
]

export function WorkPreview() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Work
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <span className="text-balance">Projects That Speak For Themselves</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From startups to Fortune 500 companies, we deliver solutions that
            make an impact.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-colors hover:border-primary/30"
            >
              <div className="relative h-52 overflow-hidden sm:h-56">
                <Image
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-background/20" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild className="bg-transparent">
            <Link href="/work">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
