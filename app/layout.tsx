import React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { LayoutWrapper } from "@/components/layout-wrapper"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KM Aanbouw | Aanbouw, Opbouw & Dakkapel in heel Nederland",
  description:
    "Meer ruimte nodig? KM Aanbouw realiseert prefab en traditionele aanbouwen, dakopbouwen en dakkapellen. Snel gebouwd, strak afgewerkt. Gratis offerte.",
  keywords: "",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.className} antialiased`}>
        <LayoutWrapper>{children}</LayoutWrapper>
        <Analytics />
      </body>
    </html>
  )
}
