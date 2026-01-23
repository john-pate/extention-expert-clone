"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const noLayoutRoutes = ["/gratis-offerte"]

export function LayoutWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  
  const hideLayout = noLayoutRoutes.some(route => pathname.startsWith(route))

  if (hideLayout) {
    return <>{children}</>
  }

  return (
    <>
      <Header />
      <main className="pt-20">{children}</main>
      <Footer />
    </>
  )
}
