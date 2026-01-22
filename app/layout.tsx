import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'De Aanbouw Expert | Aanbouw, Uitbouw & Dakopbouw',
  description: 'Specialisten in aanbouw, uitbouw en dakopbouw. Prefab en traditionele bouw. Binnen een week staat je aanbouw. Vraag nu een gratis offerte aan.',
  keywords: 'aanbouw, uitbouw, dakopbouw, prefab aanbouw, dakkapel, verbouwing, aannemer',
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
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
