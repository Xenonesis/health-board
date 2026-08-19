'use client'

import { Newspaper } from 'lucide-react'

const mediaLogos = [
  { name: 'YourStory', style: 'font-semibold tracking-tight' },
  { name: 'GeekWire', style: 'font-semibold tracking-tight' },
  { name: 'The Seattle Times', style: 'font-medium' },
  { name: 'eHEALTH', style: 'font-semibold tracking-wide' },
  { name: 'Livemint', style: 'font-semibold tracking-tight' },
  { name: 'Yahoo Finance', style: 'font-semibold tracking-tight' },
]

export function FeaturedIn() {
  return (
    <section className="py-14 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 mb-2">
            <Newspaper className="h-3.5 w-3.5 text-foreground" />
            <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
              FEATURED &amp; RECOGNIZED IN
            </span>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm">Trusted and covered by leading healthcare publications worldwide</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {mediaLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center h-12 px-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-opacity"
            >
              <span className={`text-base text-foreground ${logo.style}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
