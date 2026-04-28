import Link from "next/link"

interface PageHeaderProps {
  label: string
  title: string
  description: string
  breadcrumbs?: { label: string; href: string }[]
}

export function PageHeader({ label, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative px-6 pt-32 pb-16 md:pt-40 md:pb-20">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        {breadcrumbs && (
          <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span className="text-border">/</span>
                <Link href={crumb.href} className="transition-colors hover:text-foreground">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          {label}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          <span className="text-balance">{title}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          {description}
        </p>
      </div>
    </section>
  )
}
