import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Testimonials } from "@/components/testimonials"

export const metadata: Metadata = {
  title: "Work | DevOrion",
  description:
    "Browse DevOrion's portfolio of web development projects across fintech, healthcare, e-commerce, logistics, and more.",
}

const projects = [
  {
    title: "FinEdge Dashboard",
    category: "FinTech",
    description:
      "A real-time financial analytics dashboard processing 2M+ transactions daily with sub-200ms response times. Built with a micro-frontend architecture to enable independent team deployments across 12 product modules.",
    tags: ["React", "Node.js", "PostgreSQL", "AWS", "Redis"],
    image: "/images/finedge.jpg",
    results: [
      { metric: "2M+", label: "Daily Transactions" },
      { metric: "<200ms", label: "Response Time" },
      { metric: "99.99%", label: "Uptime" },
    ],
  },
  {
    title: "MedConnect Portal",
    category: "Healthcare",
    description:
      "HIPAA-compliant patient portal serving 500K+ users with secure messaging, appointment scheduling, and telehealth integration. Full end-to-end encryption with SOC 2 Type II compliance.",
    tags: ["Next.js", "TypeScript", "Azure", "FHIR", "WebRTC"],
    image: "/images/medconnect.jpg",
    results: [
      { metric: "500K+", label: "Active Users" },
      { metric: "HIPAA", label: "Compliant" },
      { metric: "40%", label: "No-Show Reduction" },
    ],
  },
  {
    title: "RetailFlow Commerce",
    category: "E-Commerce",
    description:
      "Headless e-commerce platform driving $15M+ in annual revenue with 99.99% uptime and blazing-fast page loads. Custom recommendation engine increased average order value by 28%.",
    tags: ["Next.js", "Shopify", "Stripe", "Vercel", "Algolia"],
    image: "/images/retailflow.jpg",
    results: [
      { metric: "$15M+", label: "Annual Revenue" },
      { metric: "28%", label: "AOV Increase" },
      { metric: "1.2s", label: "Avg Load Time" },
    ],
  },
  {
    title: "LogiTrack Platform",
    category: "Logistics",
    description:
      "Fleet management system tracking 10,000+ vehicles in real time with route optimization and predictive maintenance alerts that reduced downtime by 35%.",
    tags: ["React", "GraphQL", "MongoDB", "GCP", "TensorFlow"],
    image: "/images/logitrack.jpg",
    results: [
      { metric: "10K+", label: "Vehicles Tracked" },
      { metric: "35%", label: "Downtime Reduction" },
      { metric: "Real-Time", label: "GPS Tracking" },
    ],
  },
  {
    title: "EduSync Platform",
    category: "EdTech",
    description:
      "An interactive online learning platform supporting 100K+ students with live sessions, adaptive quizzes, progress analytics, and a content management system for instructors.",
    tags: ["Next.js", "Python", "PostgreSQL", "AWS", "WebSocket"],
    image: "/images/edusync.jpg",
    results: [
      { metric: "100K+", label: "Students" },
      { metric: "92%", label: "Completion Rate" },
      { metric: "4.8/5", label: "User Rating" },
    ],
  },
  {
    title: "GreenGrid Analytics",
    category: "Sustainability",
    description:
      "An enterprise sustainability dashboard tracking carbon emissions, energy usage, and ESG compliance across 200+ facilities with automated regulatory reporting.",
    tags: ["React", "Node.js", "TimescaleDB", "Azure", "D3.js"],
    image: "/images/greengrid.jpg",
    results: [
      { metric: "200+", label: "Facilities" },
      { metric: "22%", label: "Emission Reduction" },
      { metric: "Automated", label: "ESG Reporting" },
    ],
  },
]

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="Our Work"
          title="Projects That Deliver Results"
          description="Explore our portfolio of successful projects across multiple industries. Each one is a story of collaboration, innovation, and measurable outcomes."
          breadcrumbs={[{ label: "Work", href: "/work" }]}
        />

        {/* Projects Grid */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.title}
                  className="group overflow-hidden rounded-2xl border border-border/50 bg-card transition-colors hover:border-primary/30"
                >
                  <div className={`grid items-center gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden sm:h-80 lg:h-full lg:min-h-[400px]">
                      <Image
                        src={project.image}
                        alt={`${project.title} project screenshot`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-background/10" />
                    </div>

                    {/* Content */}
                    <div className={`p-8 md:p-10 ${index % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                      <span className="text-xs font-medium uppercase tracking-wider text-primary">
                        {project.category}
                      </span>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      {/* Results */}
                      <div className="mt-6 grid grid-cols-3 gap-4">
                        {project.results.map((result) => (
                          <div key={result.label}>
                            <p className="font-heading text-xl font-bold text-foreground">
                              {result.metric}
                            </p>
                            <p className="text-xs text-muted-foreground">{result.label}</p>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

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
                  <span className="text-balance">Have a Project in Mind?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Let{"'"}s discuss how we can help you achieve similar results.
                </p>
                <div className="mt-8">
                  <Button size="lg" asChild className="min-w-[200px] text-base">
                    <Link href="/contact">Start a Conversation</Link>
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
