import React from "react"
import Image from "next/image"
import { Check } from "lucide-react"

interface ImageItem {
  src: string
  alt: string
  width: number
  height: number
  spanX?: number
  spanY?: number
  aspect?: string
}

interface ContentSectionProps {
  title: string
  items: string[]
  images: ImageItem[]
}

export function ChecklistSection({ title, items, images }: ContentSectionProps) {
  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <h1 className="mb-8 text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              {title}
            </h1>
            <ul className="mb-8 flex flex-col gap-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" strokeWidth={3} />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Images Grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-3 gap-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`col-span-${img.spanX || 1} row-span-${img.spanY || 1}`}
                >
                  <div
                    className={`aspect-[${img.aspect || '1/1'}] overflow-hidden rounded-2xl shadow-lg`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}