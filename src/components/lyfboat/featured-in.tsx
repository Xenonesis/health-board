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
    <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 text-xs font-semibold mb-2">
            <Newspaper className="h-3.5 w-3.5" />
            FEATURED IN
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Trusted and recognized by leading media publications worldwide</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {mediaLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center h-16 px-4 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-105"
            >
              <span className={`text-xl text-slate-700 dark:text-slate-200 ${logo.style}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
