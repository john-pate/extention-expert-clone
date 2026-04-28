import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    quote:
      "DevOrion transformed our legacy system into a modern, scalable platform. Their team delivered ahead of schedule and the results exceeded every expectation.",
    name: "Sarah Mitchell",
    role: "CTO, FinEdge Technologies",
    initials: "SM",
  },
  {
    quote:
      "Working with DevOrion felt like having an extension of our own team. Their technical expertise and communication style are truly world-class.",
    name: "James Rodriguez",
    role: "VP Engineering, MedConnect",
    initials: "JR",
  },
  {
    quote:
      "Our e-commerce revenue increased 340% within six months of launching the new platform. DevOrion doesn't just build websites, they build growth engines.",
    name: "Emily Chen",
    role: "CEO, RetailFlow",
    initials: "EC",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <span className="text-balance">Trusted by Industry Leaders</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Hear what our clients have to say about partnering with DevOrion.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="border-border/50 bg-card"
            >
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex gap-1 text-primary" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {`"${t.quote}"`}
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary/10">
                    <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
