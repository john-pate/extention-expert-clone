export function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: Visual */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-8">
              {/* Terminal mockup */}
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-chart-3/60" />
                <div className="h-3 w-3 rounded-full bg-chart-2/60" />
              </div>
              <div className="mt-6 space-y-3 font-mono text-sm">
                <p className="text-muted-foreground">
                  <span className="text-primary">{'$'}</span> devorion init project
                </p>
                <p className="text-muted-foreground">
                  <span className="text-chart-2">{'>'}</span> Analyzing requirements...
                </p>
                <p className="text-muted-foreground">
                  <span className="text-chart-2">{'>'}</span> Setting up architecture...
                </p>
                <p className="text-muted-foreground">
                  <span className="text-chart-2">{'>'}</span> Configuring cloud infrastructure...
                </p>
                <p className="text-muted-foreground">
                  <span className="text-chart-2">{'>'}</span> Deploying to production...
                </p>
                <p className="text-foreground">
                  <span className="text-primary">{'>'}</span>{" "}
                  Project launched successfully.
                </p>
              </div>
            </div>
            {/* Decorative glow */}
            <div
              className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl"
              aria-hidden="true"
            />
          </div>

          {/* Right: Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              About DevOrion
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              <span className="text-balance">
                Engineering Excellence, Delivered on Time
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Founded in Austin, Texas, DevOrion has spent over a decade
              partnering with startups and enterprises to build software that
              matters. Our team of 50+ engineers, designers, and strategists
              brings deep expertise across the entire technology stack.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              We believe in transparent communication, agile methodologies, and
              shipping code that performs. Every project is backed by our
              commitment to quality, security, and long-term maintainability.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                { label: "Agile Development", desc: "Sprint-based delivery" },
                { label: "24/7 Support", desc: "Dedicated account managers" },
                { label: "SOC 2 Compliant", desc: "Enterprise-grade security" },
                { label: "US-Based Team", desc: "Coast to coast coverage" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="hsl(199 89% 48%)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="2 6 5 9 10 3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
