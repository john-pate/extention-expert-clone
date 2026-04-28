import Link from "next/link"
import { Button } from "@/components/ui/button"

function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle radial glow */}
      <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      {/* Small star dots */}
      <div className="absolute left-[10%] top-[20%] h-1 w-1 rounded-full bg-primary/40" />
      <div className="absolute left-[25%] top-[15%] h-0.5 w-0.5 rounded-full bg-foreground/30" />
      <div className="absolute left-[70%] top-[25%] h-1 w-1 rounded-full bg-primary/30" />
      <div className="absolute left-[85%] top-[10%] h-0.5 w-0.5 rounded-full bg-foreground/20" />
      <div className="absolute left-[50%] top-[8%] h-0.5 w-0.5 rounded-full bg-primary/50" />
      <div className="absolute left-[15%] top-[60%] h-0.5 w-0.5 rounded-full bg-foreground/20" />
      <div className="absolute left-[80%] top-[55%] h-1 w-1 rounded-full bg-primary/20" />
      <div className="absolute left-[40%] top-[70%] h-0.5 w-0.5 rounded-full bg-foreground/15" />
      <div className="absolute left-[60%] top-[80%] h-0.5 w-0.5 rounded-full bg-primary/25" />
      <div className="absolute left-[90%] top-[40%] h-0.5 w-0.5 rounded-full bg-foreground/20" />
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 pt-20">
      <StarField />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-sm font-medium text-primary">
            Trusted by 200+ businesses nationwide
          </span>
        </div>

        <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="text-balance">
            We Build Digital{" "}
            <span className="text-primary">Experiences</span>{" "}
            That Drive Growth
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          DevOrion is a full-service web development agency crafting
          high-performance websites and applications for forward-thinking
          companies across the United States.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild className="min-w-[180px] text-base">
            <Link href="/contact">Start a Project</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="min-w-[180px] text-base bg-transparent"
          >
            <Link href="/work">View Our Work</Link>
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            { value: "200+", label: "Projects Delivered" },
            { value: "98%", label: "Client Retention" },
            { value: "50+", label: "Team Members" },
            { value: "12+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl font-bold text-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
