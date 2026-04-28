"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const contactInfo = [
  {
    label: "Email Us",
    value: "hello@devorion.com",
    description: "For general inquiries and proposals",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "Call Us",
    value: "+1 (512) 555-0147",
    description: "Mon - Fri, 9:00 AM - 6:00 PM CT",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Visit Us",
    value: "Austin, TX 78701",
    description: "401 Congress Avenue, Suite 2100",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="Contact Us"
          title="Let's Start a Conversation"
          description="Tell us about your project and we'll get back to you within 24 hours with a free consultation."
          breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        />

        <section className="px-6 pb-24 md:pb-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <Card className="border-border/50 bg-card">
                  <CardContent className="p-6 md:p-8">
                    {submitted ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="hsl(199 89% 48%)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <h3 className="mt-6 font-heading text-2xl font-bold text-foreground">
                          Message Sent
                        </h3>
                        <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
                          Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                        </p>
                        <Button
                          className="mt-8"
                          variant="outline"
                          onClick={() => setSubmitted(false)}
                        >
                          Send Another Message
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              placeholder="John"
                              required
                              className="bg-secondary"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              placeholder="Smith"
                              required
                              className="bg-secondary"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="email">Work Email</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@company.com"
                            required
                            className="bg-secondary"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            placeholder="Your Company"
                            className="bg-secondary"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="budget">Project Budget</Label>
                          <Select>
                            <SelectTrigger id="budget" className="bg-secondary">
                              <SelectValue placeholder="Select a budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="25-50k">$25,000 - $50,000</SelectItem>
                              <SelectItem value="50-100k">$50,000 - $100,000</SelectItem>
                              <SelectItem value="100-250k">$100,000 - $250,000</SelectItem>
                              <SelectItem value="250k+">$250,000+</SelectItem>
                              <SelectItem value="unsure">Not Sure Yet</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="message">Project Details</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us about your project, goals, and timeline..."
                            rows={5}
                            required
                            className="bg-secondary resize-none"
                          />
                        </div>

                        <Button type="submit" size="lg" className="text-base">
                          Send Message
                        </Button>

                        <p className="text-xs text-muted-foreground">
                          By submitting this form, you agree to our privacy policy. We{"'"}ll never share your information with third parties.
                        </p>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info Sidebar */}
              <div className="flex flex-col gap-6 lg:col-span-2">
                {contactInfo.map((info) => (
                  <Card key={info.label} className="border-border/50 bg-card">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {info.label}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-foreground">
                          {info.value}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {info.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* FAQ quick links */}
                <Card className="border-border/50 bg-card">
                  <CardContent className="p-6">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      Frequently Asked
                    </h3>
                    <div className="mt-4 flex flex-col gap-4">
                      {[
                        {
                          q: "How long does a typical project take?",
                          a: "Most projects range from 8-16 weeks depending on complexity. We provide a detailed timeline during our free consultation.",
                        },
                        {
                          q: "Do you work with startups?",
                          a: "Absolutely. We work with companies at every stage, from pre-seed startups to established enterprises.",
                        },
                        {
                          q: "What's your pricing model?",
                          a: "We offer both fixed-price and time-and-materials engagements. The best model depends on your project scope.",
                        },
                      ].map((faq) => (
                        <div key={faq.q}>
                          <p className="text-sm font-medium text-foreground">
                            {faq.q}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {faq.a}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
