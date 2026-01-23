"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, ChevronUp } from "lucide-react"

const faqItems = [
  {
    id: "aanbouw",
    title: "Heb ik een vergunning nodig?",
    content: `Dat hangt af van afmetingen, locatie (voor/achter/zij), gemeenteregels en woningtype. Wij helpen met de check en voorbereiding.`,
  },
  {
    id: "aannemer",
    title: "Wat is sneller: prefab of traditioneel? ",
    content: `Prefab is vaak sneller op locatie; traditioneel is ideaal bij complexe maatwerkdetails.`,
  },
  {
    id: "kosten",
    title: "CTA onderaan: Wil je weten wat in jouw woning het slimst is?",
    content: `Vraag een gratis offerte aan.`,
  },
]

export function FAQSection() {
  const [openItem, setOpenItem] = useState<string>("aanbouw")

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? "" : id)
  }

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="">
          {/* Left Column */}
          <div>
            <p className="text-[#f26522] font-medium text-2xl mb-2">
              FAQ (voor SEO/AI-snippets)
            </p>
          </div>
          <div className="space-y-0 px-10 mt-10">
            {faqItems.map((item, index) => (
              <div
                key={item.id}
                className={`border-t border-gray-200 ${index === faqItems.length - 1 ? "border-b" : ""}`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center justify-between w-full py-6 text-left"
                >
                  <span className="text-lg font-bold text-gray-900">
                    {item.title}
                  </span>
                  {openItem === item.id ? (
                    <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {openItem === item.id && (
                  <div className="pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
