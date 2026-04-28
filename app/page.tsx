import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ServicesPreview } from "@/components/landing/services-preview"
import { AboutPreview } from "@/components/landing/about-preview"
import { WorkPreview } from "@/components/landing/work-preview"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesPreview />
        <AboutPreview />
        <WorkPreview />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
