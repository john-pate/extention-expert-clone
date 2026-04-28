import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Services | DevOrion",
  description:
    "Explore DevOrion's full range of web development services including custom development, e-commerce, UI/UX design, cloud infrastructure, and more.",
}

const services = [
  {
    title: "Custom Web Development",
    description:
      "Tailored web applications built with modern frameworks like React, Next.js, and Node.js. Scalable architecture designed for your specific business needs. We handle everything from SPAs to complex enterprise platforms.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "E-Commerce Solutions",
    description:
      "High-converting online stores with seamless checkout experiences. Integrated payment processing, inventory management, analytics dashboards, and headless commerce architectures that scale with your growth.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered design that converts visitors into customers. Wireframing, prototyping, user research, and pixel-perfect interfaces that elevate your brand and create memorable digital experiences.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    title: "Cloud & DevOps",
    description:
      "Reliable cloud infrastructure on AWS, Azure, and GCP. CI/CD pipelines, containerization with Docker and Kubernetes, monitoring, and auto-scaling for maximum uptime and performance.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    title: "API & Integrations",
    description:
      "Connect your systems with robust REST and GraphQL APIs. Third-party integrations with CRMs, payment gateways, analytics platforms, and custom middleware solutions.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    title: "Performance Optimization",
    description:
      "Speed up your existing applications with comprehensive audits, code splitting, lazy loading, CDN configuration, image optimization, and Core Web Vitals improvements.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
]

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We dive deep into your business goals, target audience, and competitive landscape to create a comprehensive project roadmap.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    description:
      "Our designers create wireframes, high-fidelity mockups, and interactive prototypes. We iterate based on your feedback until it's perfect.",
  },
  {
    step: "03",
    title: "Development & Testing",
    description:
      "Our engineers build your solution using agile sprints with continuous integration, automated testing, and regular demo sessions.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We handle deployment, monitoring, and provide ongoing maintenance and support to ensure your platform thrives long after launch.",
  },
]

const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Python",
  "PostgreSQL", "MongoDB", "Redis", "AWS", "Azure",
  "GCP", "Docker", "Kubernetes", "GraphQL", "Tailwind CSS",
  "Vercel", "Stripe", "Shopify", "Figma", "GitHub",
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="Our Services"
          title="What We Build"
          description="We offer a complete suite of web development services to take your idea from concept to a scalable, production-ready product."
          breadcrumbs={[{ label: "Services", href: "/services" }]}
        />

        {/* All Services */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="group border-border/50 bg-card transition-colors hover:border-primary/30"
                >
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                      {service.icon}
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="border-t border-border/50 px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Our Process
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">How We Work Together</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                A proven 4-step process that keeps projects on track, on budget,
                and aligned with your vision.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((item) => (
                <div key={item.step} className="relative">
                  <span className="font-heading text-5xl font-bold text-primary/15">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="border-t border-border/50 px-6 py-24 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                Tech Stack
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                <span className="text-balance">Technologies We Use</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                We stay current with the best tools in the industry to deliver
                high-performance solutions.
              </p>
            </div>

            <div className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-center gap-3">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/50 bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                >
                  {tech}
                </span>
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
                  <span className="text-balance">Ready to Start Your Project?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Tell us about your idea and get a free consultation with our team.
                </p>
                <div className="mt-8">
                  <Button size="lg" asChild className="min-w-[200px] text-base">
                    <Link href="/contact">Get in Touch</Link>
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
