import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About | DevOrion",
  description:
    "Learn about DevOrion's mission, team, and values. Over 12 years of building stellar digital experiences from Austin, TX.",
}

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
  { value: "50+", label: "Team Members" },
  { value: "12+", label: "Years in Business" },
]

const values = [
  {
    title: "Engineering Excellence",
    description:
      "We write clean, maintainable code that scales. Every line is reviewed, every architecture decision is intentional.",
  },
  {
    title: "Transparent Communication",
    description:
      "No black boxes. You get weekly demos, real-time project dashboards, and direct access to your dedicated team.",
  },
  {
    title: "Client-First Approach",
    description:
      "Your success is our success. We align our goals with yours and measure ourselves by the results we deliver for your business.",
  },
  {
    title: "Continuous Innovation",
    description:
      "We invest in R&D, attend conferences, and stay at the cutting edge so our clients always get the best technology available.",
  },
]

const team = [
  {
    name: "Alex Turner",
    role: "CEO & Founder",
    bio: "15+ years in tech leadership. Previously VP Engineering at a Fortune 500 fintech.",
    image: "/images/team-alex.jpg",
  },
  {
    name: "Maria Gonzalez",
    role: "CTO",
    bio: "Former principal engineer at a major cloud provider. Architect of distributed systems at scale.",
    image: "/images/team-maria.jpg",
  },
  {
    name: "David Park",
    role: "Design Director",
    bio: "Award-winning designer with 10+ years crafting digital products for global brands.",
    image: "/images/team-david.jpg",
  },
  {
    name: "Sarah Johnson",
    role: "VP of Engineering",
    bio: "Leads our 30+ engineering team. Expert in agile delivery and full-stack architecture.",
    image: "/images/team-sarah.jpg",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="About Us"
          title="The Team Behind DevOrion"
          description="We're a team of engineers, designers, and strategists who believe great software can change the trajectory of a business."
          breadcrumbs={[{ label: "About", href: "/about" }]}
        />

        {/* Story Section */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/office.jpg"
                  alt="DevOrion office in Austin, Texas"
                  width={640}
                  height={420}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>

              <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  <span className="text-balance">Our Story</span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  DevOrion was founded in 2014 in Austin, Texas with a simple
                  mission: build software that actually works. What started as a
                  three-person team working out of a co-working space has grown
                  into a 50+ person agency serving clients nationwide.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  We{"'"}ve delivered over 200 projects for startups, mid-market
                  companies, and Fortune 500 enterprises. Our work spans fintech,
                  healthcare, e-commerce, logistics, and SaaS - and we{"'"}re just
                  getting started.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  The name {"\""}Orion{"\""} reflects our guiding principle: like
                  the constellation that has guided explorers for millennia, we
                  help businesses navigate the digital landscape with clarity and
                  purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-border/50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-heading text-4xl font-bold text-foreground md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-border/50 px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Our Values
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">What Drives Us Every Day</span>
              </h2>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <Card key={value.title} className="border-border/50 bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="border-t border-border/50 px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Leadership
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Meet Our Team</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                The people behind every successful project.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <Card key={member.name} className="overflow-hidden border-border/50 bg-card">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-primary">{member.role}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card px-6 py-16 text-center md:px-16 md:py-20">
              <div
                className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  <span className="text-balance">Want to Work With Us?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  We{"'"}re always looking for great talent and exciting projects.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button size="lg" asChild className="min-w-[180px] text-base">
                    <Link href="/contact">Start a Project</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="min-w-[180px] text-base bg-transparent">
                    <Link href="/work">See Our Work</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
