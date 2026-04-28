import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card px-6 py-16 text-center md:px-16 md:py-24">
          {/* Background glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Ready to Launch?
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              <span className="text-balance">
                Let{"'"}s Build Something Extraordinary
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Whether you{"'"}re launching a new product or scaling an existing
              platform, our team is ready to make it happen. Get a free
              consultation today.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild className="min-w-[200px] text-base">
                <Link href="/contact">Schedule a Call</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="min-w-[200px] text-base bg-transparent"
              >
                <Link href="/contact">Send a Message</Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              No commitment required. Response within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
