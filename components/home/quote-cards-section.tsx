"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function QuoteCardsSection() {
  const [email, setEmail] = useState("")
  const [service, setService] = useState("")

  return (
    <section className="py-12 px-4 md:px-8 lg:px-16 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Card - Maatwerk */}
          <div className="relative rounded-2xl overflow-hidden h-[400px]">
            <Image
              src="/images/maatwerk-house.jpg"
              alt="Modern house extension with large windows"
              fill
              className="object-cover"
            />
            {/* Dark gradient overlay on left side */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 pb-10">
              <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight max-w-xs mb-6">
                Heeft u specifieke wensen voor uw aanbouw? De Aanbouw Expert levert maatwerk
              </h3>
              <Link
                href="/aanbouw/kosten"
                className="inline-flex items-center justify-center bg-[#f26522] hover:bg-[#e55511] text-white font-semibold px-6 py-3 rounded-full transition-colors w-fit"
              >
                Kosten berekenen
              </Link>
            </div>
          </div>

          {/* Right Card - Quote Form */}
          <div className="relative rounded-2xl overflow-hidden h-[400px]">
            <Image
              src="/images/team-photo.jpg"
              alt="De Aanbouw Expert team"
              fill
              className="object-cover"
            />
            {/* Orange overlay */}
            <div className="absolute inset-0 bg-[#f26522]/80" />
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center p-8">
              <h3 className="text-white text-2xl md:text-3xl font-bold mb-8 text-center">
                Vraag makkelijk een offerte aan
              </h3>
              
              <form className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
                <Input
                  type="email"
                  placeholder="E-mailadres"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border-0 h-12 rounded-lg flex-1 text-gray-800 placeholder:text-gray-500"
                />
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger className="bg-white border-0 h-12 rounded-lg w-full sm:w-40 text-gray-800">
                    <SelectValue placeholder="Aanbouw" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aanbouw">Aanbouw</SelectItem>
                    <SelectItem value="uitbouw">Uitbouw</SelectItem>
                    <SelectItem value="dakopbouw">Dakopbouw</SelectItem>
                    <SelectItem value="dakkapel">Dakkapel</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  type="submit"
                  className="bg-white hover:bg-gray-100 text-gray-900 font-semibold h-12 px-8 rounded-lg"
                >
                  Verder
                </Button>
              </form>

              <div className="flex items-center gap-2 mt-6 text-white">
                <Clock className="h-5 w-5" />
                <span className="text-sm font-medium">Binnen 24 uur een offerte</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
