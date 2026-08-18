'use client'

import { Newspaper } from 'lucide-react'

const mediaLogos = [
  { name: 'YourStory', style: 'font-serif italic font-bold' },
  { name: 'GeekWire', style: 'font-bold tracking-tight' },
  { name: 'The Seattle Times', style: 'font-serif font-bold' },
  { name: 'eHEALTH', style: 'font-bold tracking-wide' },
  { name: 'Livemint', style: 'font-bold italic' },
  { name: 'Yahoo Finance', style: 'font-bold tracking-tight' },
]

export function FeaturedIn() {
  return (
    <section className="py-14 bg-[#FAF8F4] dark:bg-[#12100E] border-y border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#6E675F] dark:text-[#A69E94] font-mono text-[11px] font-bold uppercase tracking-wider mb-2.5 shadow-subtle border border-[#EFECE6] dark:border-white/10">
            <Newspaper className="h-3.5 w-3.5 text-[#E85D42]" />
            FEATURED &amp; RECOGNIZED IN
          </div>
          <p className="text-[#6E675F] dark:text-[#A69E94] text-xs sm:text-sm">Trusted and covered by leading healthcare publications worldwide</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {mediaLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center h-14 px-4 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
            >
              <span className={`text-lg text-[#1E1A14] dark:text-[#F4F0E8] ${logo.style}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
