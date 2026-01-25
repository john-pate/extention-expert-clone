"use client"

import { useState } from "react"
import { ChevronRight, ChevronUp } from "lucide-react"

interface FAQItem {
  id: string
  title: string
  content: string
}

interface FAQSectionProps {
  items: FAQItem[]
  title?: string
}

export function FAQSection({ items, title }: FAQSectionProps) {
  const [openItem, setOpenItem] = useState<string>(items[0]?.id || "")

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? "" : id)
  }

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Optional Header */}
        {title && (
          <div>
            <p className="text-[#f26522] font-medium text-2xl mb-2">{title}</p>
          </div>
        )}
        {/* FAQ List */}
        <div className="space-y-0 px-10 mt-10">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`border-t border-gray-200 ${
                index === items.length - 1 ? "border-b" : ""
              }`}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="flex items-center justify-between w-full py-6 text-left"
              >
                <span className="text-lg font-bold text-gray-900">{item.title}</span>
                {openItem === item.id ? (
                  <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openItem === item.id && (
                <div className="pb-6">
                  <p className="text-gray-600 leading-relaxed">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}