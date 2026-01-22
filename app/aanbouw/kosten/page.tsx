"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { ArrowRight, Calculator } from "lucide-react"

export default function KostenPage() {
  const [width, setWidth] = useState([5])
  const [depth, setDepth] = useState([3])
  const [buildType, setBuildType] = useState("prefab")
  const [finish, setFinish] = useState("standaard")

  const basePrice = buildType === "prefab" ? 1700 : 1500
  const finishMultiplier = finish === "standaard" ? 1 : finish === "klassiek" ? 1.2 : 1.4
  const area = width[0] * depth[0]
  const estimatedPrice = Math.round(area * basePrice * finishMultiplier)
  const priceRange = {
    min: Math.round(estimatedPrice * 0.9),
    max: Math.round(estimatedPrice * 1.1),
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2">
              <Calculator className="h-5 w-5" />
              <span className="font-medium">Kosten Calculator</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl text-balance">
              Aanbouw Kosten Berekenen
            </h1>
            <p className="text-lg text-background/80">
              Bereken hieronder een indicatie van de kosten voor uw aanbouw
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Configureer uw aanbouw</CardTitle>
                  <CardDescription>
                    Pas de instellingen aan om een prijsindicatie te krijgen
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Width */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Breedte</Label>
                      <span className="font-semibold">{width[0]} meter</span>
                    </div>
                    <Slider
                      value={width}
                      onValueChange={setWidth}
                      min={3}
                      max={10}
                      step={0.5}
                      className="w-full"
                    />
                  </div>

                  {/* Depth */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Diepte</Label>
                      <span className="font-semibold">{depth[0]} meter</span>
                    </div>
                    <Slider
                      value={depth}
                      onValueChange={setDepth}
                      min={2}
                      max={6}
                      step={0.5}
                      className="w-full"
                    />
                  </div>

                  {/* Build Type */}
                  <div className="space-y-4">
                    <Label>Type Bouw</Label>
                    <RadioGroup value={buildType} onValueChange={setBuildType}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="prefab" id="prefab" />
                        <Label htmlFor="prefab" className="cursor-pointer">Prefab (sneller, minder overlast)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="casco" id="casco" />
                        <Label htmlFor="casco" className="cursor-pointer">Casco (meer maatwerk mogelijk)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Finish */}
                  <div className="space-y-4">
                    <Label>Afwerking</Label>
                    <RadioGroup value={finish} onValueChange={setFinish}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="standaard" id="standaard" />
                        <Label htmlFor="standaard" className="cursor-pointer">Standaard</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="klassiek" id="klassiek" />
                        <Label htmlFor="klassiek" className="cursor-pointer">Klassiek/Modern</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="luxe" id="luxe" />
                        <Label htmlFor="luxe" className="cursor-pointer">Luxe (incl. vloerverwarming, schuifpui)</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Result */}
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle>Geschatte Kosten</CardTitle>
                  <CardDescription className="text-primary-foreground/70">
                    Op basis van uw selectie
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="mb-2 text-sm text-primary-foreground/70">Prijsindicatie</div>
                    <div className="text-4xl font-bold">
                      €{priceRange.min.toLocaleString()} - €{priceRange.max.toLocaleString()}
                    </div>
                  </div>
                  <div className="space-y-2 border-t border-primary-foreground/20 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-foreground/70">Oppervlakte</span>
                      <span>{area} m²</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-foreground/70">Type</span>
                      <span className="capitalize">{buildType}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-foreground/70">Afwerking</span>
                      <span className="capitalize">{finish}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card>
                <CardContent className="pt-6">
                  <h3 className="mb-2 text-lg font-semibold">
                    Exacte offerte nodig?
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Dit is een indicatie. Voor een exacte prijsopgave komen wij graag bij u langs.
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/contact">
                      Gratis Offerte Aanvragen
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Note */}
              <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground mb-2">Let op:</p>
                <p>
                  De bovenstaande prijzen zijn indicaties. De daadwerkelijke kosten zijn afhankelijk van 
                  verschillende factoren zoals de staat van de fundering, benodigde vergunningen en 
                  specifieke wensen. Neem contact met ons op voor een accurate offerte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
