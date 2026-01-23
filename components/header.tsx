"use client"

import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

const aanbouwItems = [
  { title: "Prefab aanbouw", href: "/aanbouw/prefab" },
  { title: "Prefab uitbouw", href: "/aanbouw/uitbouw" },
  { title: "Traditionele aanbouw", href: "/aanbouw/traditioneel" },
  { title: "Aanbouw kosten", href: "/aanbouw/kosten" },
]

const optiesItems = [
  { title: "Serre", href: "/opties/serre" },
  { title: "Keuken", href: "/opties/keuken" },
  { title: "Erker", href: "/opties/erker" },
  { title: "Garage", href: "/opties/garage" },
  { title: "Schuur", href: "/opties/schuur" },
  { title: "Kelder", href: "/opties/kelder" },
  { title: "Woonkamer", href: "/opties/woonkamer" },
  { title: "Slaapkamer", href: "/opties/slaapkamer" },
]

const werkgebiedenItems = [
  { title: "Den Haag", href: "/werkgebieden/den-haag" },
  { title: "Rotterdam", href: "/werkgebieden/rotterdam" },
  { title: "Leiden", href: "/werkgebieden/leiden" },
  { title: "Delft", href: "/werkgebieden/delft" },
  { title: "Zoetermeer", href: "/werkgebieden/zoetermeer" },
  { title: "Pijnacker", href: "/werkgebieden/pijnacker" },
]

const opbouwItems = [
  { title: "Prefab opbouw", href: "/opbouw/prefab" },
]

const dakkapelItems = [
  { title: "Dakkapel laten plaatsen", href: "/opbouw/dakkapel-plaatsen" },
]

const overOnsItems = [
  { title: "Het bedrijf", href: "/over-ons" },
  { title: "Garanties", href: "/over-ons/garanties" },
  { title: "Blog", href: "/over-ons/blog" },
  { title: "Recensies", href: "/over-ons/recensies" },
]

// Project images for the mega menu
const projectImages = [
  "/placeholder.svg?height=120&width=160",
  "/placeholder.svg?height=120&width=160",
  "/placeholder.svg?height=120&width=160",
  "/placeholder.svg?height=120&width=160",
  "/placeholder.svg?height=120&width=160",
]

type SubmenuType = "aanbouw" | "opbouw" | "dakkapel" | "over-ons" | null
type NestedSubmenuType = "opties" | "werkgebieden" | null

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<SubmenuType>(null)
  const [activeNestedSubmenu, setActiveNestedSubmenu] = useState<NestedSubmenuType>(null)
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null)
  const [mobileNestedSubmenu, setMobileNestedSubmenu] = useState<string | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  const handleMouseEnter = (menu: SubmenuType) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setActiveSubmenu(menu)
    setActiveNestedSubmenu(null)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null)
      setActiveNestedSubmenu(null)
    }, 150)
  }

  const handleNestedMouseEnter = (menu: NestedSubmenuType) => {
    setActiveNestedSubmenu(menu)
  }

  const toggleMobileSubmenu = (menu: string) => {
    setMobileSubmenu(mobileSubmenu === menu ? null : menu)
    setMobileNestedSubmenu(null)
  }

  const toggleMobileNestedSubmenu = (menu: string) => {
    setMobileNestedSubmenu(mobileNestedSubmenu === menu ? null : menu)
  }

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + "/")
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <header 
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">
          <div className="flex flex-col items-start">
            <span className="text-xs font-bold text-[#0077be] leading-none">DE</span>
            <span className="text-xl font-bold text-[#0077be] leading-tight tracking-tight">AANBOUW</span>
            <span className="text-xl font-bold text-[#0077be] leading-tight tracking-tight">EXPERT</span>
          </div>
          <svg viewBox="0 0 50 50" className="h-12 w-12 ml-1" fill="#0077be">
            <path d="M10 45 L10 25 L25 10 L40 25 L40 45 L28 45 L28 32 L22 32 L22 45 Z" />
            <rect x="30" y="30" width="6" height="10" />
          </svg>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Home */}
          <Link 
            href="/" 
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors relative",
              isActive("/") && pathname === "/" 
                ? "text-[#f26522]" 
                : "text-gray-700 hover:text-[#f26522]"
            )}
          >
            Home
            {isActive("/") && pathname === "/" && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#f26522]" />
            )}
          </Link>

          {/* Aanbouw Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("aanbouw")}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={cn(
                "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                isActive("/aanbouw") || activeSubmenu === "aanbouw"
                  ? "text-[#f26522]" 
                  : "text-gray-700 hover:text-[#f26522]"
              )}
            >
              Aanbouw
              <ChevronDown className="h-4 w-4" />
            </button>
            {isActive("/aanbouw") && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#f26522]" />
            )}

            {/* Aanbouw Dropdown Content */}
            {activeSubmenu === "aanbouw" && (
              <div className="absolute top-full left-0 pt-2">
                <div className="flex items-start bg-white rounded-lg shadow-xl border border-gray-100">
                  {/* Left column - Menu items */}
                  <div className="w-56 py-2">
                    {aanbouwItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      >
                        {item.title}
                      </Link>
                    ))}
                    
                    {/* Opties with nested submenu */}
                    <div 
                      className="relative"
                      onMouseEnter={() => handleNestedMouseEnter("opties")}
                    >
                      <button 
                        className={cn(
                          "flex items-center justify-between w-full px-4 py-2.5 text-sm transition-colors",
                          activeNestedSubmenu === "opties" 
                            ? "bg-[#0077be] text-white" 
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        Opties
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Werkgebieden with nested submenu */}
                    <div 
                      className="relative"
                      onMouseEnter={() => handleNestedMouseEnter("werkgebieden")}
                    >
                      <button 
                        className={cn(
                          "flex items-center justify-between w-full px-4 py-2.5 text-sm transition-colors",
                          activeNestedSubmenu === "werkgebieden" 
                            ? "bg-[#0077be] text-white" 
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        Werkgebieden
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Nested submenu - Opties */}
                  {activeNestedSubmenu === "opties" && (
                    <div 
                      className="w-48 bg-white border-l border-gray-100 py-2"
                      onMouseEnter={() => handleNestedMouseEnter("opties")}
                    >
                      {optiesItems.map((item, index) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className={cn(
                            "block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#0077be] hover:text-white",
                            index === 0 && "bg-[#0077be] text-white"
                          )}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}

                  {/* Nested submenu - Werkgebieden */}
                  {activeNestedSubmenu === "werkgebieden" && (
                    <div 
                      className="w-48 bg-white border-l border-gray-100 py-2"
                      onMouseEnter={() => handleNestedMouseEnter("werkgebieden")}
                    >
                      {werkgebiedenItems.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#0077be] hover:text-white"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Opbouw Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("opbouw")}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={cn(
                "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                isActive("/opbouw") || activeSubmenu === "opbouw"
                  ? "text-[#f26522]" 
                  : "text-gray-700 hover:text-[#f26522]"
              )}
            >
              Opbouw
              <ChevronDown className="h-4 w-4" />
            </button>

            {activeSubmenu === "opbouw" && (
              <div className="absolute top-full left-0 pt-2">
                <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                  {opbouwItems.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dakkapel Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("dakkapel")}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={cn(
                "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                isActive("/opbouw/dakkapel") || activeSubmenu === "dakkapel"
                  ? "text-[#f26522]" 
                  : "text-gray-700 hover:text-[#f26522]"
              )}
            >
              Dakkapel
              <ChevronDown className="h-4 w-4" />
            </button>

            {activeSubmenu === "dakkapel" && (
              <div className="absolute top-full left-0 pt-2">
                <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                  {dakkapelItems.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Projecten */}
          <Link 
            href="/projecten" 
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors relative",
              isActive("/projecten") 
                ? "text-[#f26522]" 
                : "text-gray-700 hover:text-[#f26522]"
            )}
          >
            Projecten
            {isActive("/projecten") && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#f26522]" />
            )}
          </Link>

          {/* Over ons Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => handleMouseEnter("over-ons")}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={cn(
                "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                isActive("/over-ons") || activeSubmenu === "over-ons"
                  ? "text-[#f26522]" 
                  : "text-gray-700 hover:text-[#f26522]"
              )}
            >
              Over ons
              <ChevronDown className="h-4 w-4" />
            </button>

            {activeSubmenu === "over-ons" && (
              <div className="absolute top-full left-0 pt-2">
                <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                  {overOnsItems.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact */}
          <Link 
            href="/contact" 
            className={cn(
              "px-4 py-2 text-sm font-medium transition-colors relative",
              isActive("/contact") 
                ? "text-[#f26522]" 
                : "text-gray-700 hover:text-[#f26522]"
            )}
          >
            Contact
            {isActive("/contact") && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#f26522]" />
            )}
          </Link>

          {/* CTA Button */}
          <Button 
            asChild 
            className="ml-4 bg-gray-900 hover:bg-gray-800 text-white rounded-md px-6"
          >
            <Link href="/gratis-offerte">Gratis offerte</Link>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menu openen</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] overflow-y-auto">
            <nav className="flex flex-col gap-2 mt-8">
              <Link 
                href="/" 
                className="text-lg font-medium py-2" 
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              
              {/* Mobile Aanbouw */}
              <div>
                <button 
                  onClick={() => toggleMobileSubmenu('aanbouw')}
                  className="flex w-full items-center justify-between text-lg font-medium py-2"
                >
                  Aanbouw
                  <ChevronDown className={cn("h-5 w-5 transition-transform", mobileSubmenu === 'aanbouw' && "rotate-180")} />
                </button>
                {mobileSubmenu === 'aanbouw' && (
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                    {aanbouwItems.map((item) => (
                      <Link 
                        key={item.title} 
                        href={item.href} 
                        className="py-2 text-gray-600 hover:text-gray-900"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                    
                    {/* Nested Opties */}
                    <div>
                      <button 
                        onClick={() => toggleMobileNestedSubmenu('opties')}
                        className="flex w-full items-center justify-between py-2 text-gray-600"
                      >
                        Opties
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileNestedSubmenu === 'opties' && "rotate-180")} />
                      </button>
                      {mobileNestedSubmenu === 'opties' && (
                        <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                          {optiesItems.map((item) => (
                            <Link 
                              key={item.title} 
                              href={item.href} 
                              className="py-1.5 text-sm text-gray-500 hover:text-gray-900"
                              onClick={() => setIsOpen(false)}
                            >
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Nested Werkgebieden */}
                    <div>
                      <button 
                        onClick={() => toggleMobileNestedSubmenu('werkgebieden')}
                        className="flex w-full items-center justify-between py-2 text-gray-600"
                      >
                        Werkgebieden
                        <ChevronDown className={cn("h-4 w-4 transition-transform", mobileNestedSubmenu === 'werkgebieden' && "rotate-180")} />
                      </button>
                      {mobileNestedSubmenu === 'werkgebieden' && (
                        <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                          {werkgebiedenItems.map((item) => (
                            <Link 
                              key={item.title} 
                              href={item.href} 
                              className="py-1.5 text-sm text-gray-500 hover:text-gray-900"
                              onClick={() => setIsOpen(false)}
                            >
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Opbouw */}
              <div>
                <button 
                  onClick={() => toggleMobileSubmenu('opbouw')}
                  className="flex w-full items-center justify-between text-lg font-medium py-2"
                >
                  Opbouw
                  <ChevronDown className={cn("h-5 w-5 transition-transform", mobileSubmenu === 'opbouw' && "rotate-180")} />
                </button>
                {mobileSubmenu === 'opbouw' && (
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                    {opbouwItems.map((item) => (
                      <Link 
                        key={item.title} 
                        href={item.href} 
                        className="py-2 text-gray-600 hover:text-gray-900"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Dakkapel */}
              <div>
                <button 
                  onClick={() => toggleMobileSubmenu('dakkapel')}
                  className="flex w-full items-center justify-between text-lg font-medium py-2"
                >
                  Dakkapel
                  <ChevronDown className={cn("h-5 w-5 transition-transform", mobileSubmenu === 'dakkapel' && "rotate-180")} />
                </button>
                {mobileSubmenu === 'dakkapel' && (
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                    {dakkapelItems.map((item) => (
                      <Link 
                        key={item.title} 
                        href={item.href} 
                        className="py-2 text-gray-600 hover:text-gray-900"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link 
                href="/projecten" 
                className="text-lg font-medium py-2" 
                onClick={() => setIsOpen(false)}
              >
                Projecten
              </Link>

              {/* Mobile Over ons */}
              <div>
                <button 
                  onClick={() => toggleMobileSubmenu('over-ons')}
                  className="flex w-full items-center justify-between text-lg font-medium py-2"
                >
                  Over ons
                  <ChevronDown className={cn("h-5 w-5 transition-transform", mobileSubmenu === 'over-ons' && "rotate-180")} />
                </button>
                {mobileSubmenu === 'over-ons' && (
                  <div className="ml-4 flex flex-col gap-1 border-l-2 border-gray-200 pl-4">
                    {overOnsItems.map((item) => (
                      <Link 
                        key={item.title} 
                        href={item.href} 
                        className="py-2 text-gray-600 hover:text-gray-900"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link 
                href="/contact" 
                className="text-lg font-medium py-2" 
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>

              <Button asChild className="mt-4 bg-gray-900 hover:bg-gray-800">
                <Link href="/gratis-offerte" onClick={() => setIsOpen(false)}>Gratis offerte</Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
