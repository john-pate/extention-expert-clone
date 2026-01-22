"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle } from "lucide-react"

export function QuoteForm() {
  const [email, setEmail] = useState("")
  const [product, setProduct] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-xl">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-balance">
              Vraag makkelijk een offerte aan
            </h2>
            <p className="text-muted-foreground">
              Vul uw gegevens in en ontvang binnen 24 uur een vrijblijvende offerte
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6 rounded-xl bg-card p-8 shadow-lg border">
            <div className="space-y-2">
              <Label htmlFor="email">E-mailadres</Label>
              <Input
                id="email"
                type="email"
                placeholder="uw@email.nl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product">Product</Label>
              <Select value={product} onValueChange={setProduct} required>
                <SelectTrigger id="product">
                  <SelectValue placeholder="Selecteer een product" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aanbouw">Aanbouw</SelectItem>
                  <SelectItem value="dakkapel">Dakkapel</SelectItem>
                  <SelectItem value="dakopbouw">Dakopbouw</SelectItem>
                  <SelectItem value="serre">Serre</SelectItem>
                  <SelectItem value="garage">Garage</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={submitted}>
              {submitted ? (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Verzonden!
                </>
              ) : (
                "Verder"
              )}
            </Button>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-primary" />
              Binnen 24 uur een offerte
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
