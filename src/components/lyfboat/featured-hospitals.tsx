'use client'

import { useState, useEffect, useRef } from 'react'
import { Building2, Star, MapPin, BadgeCheck, ChevronLeft, ChevronRight, ArrowRight, GitCompareArrows } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'
import { CompareButton } from '@/components/lyfboat/compare-hospitals'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  description: string
  rating: number
  reviews: number
  accredited: boolean
  specialities: string[]
}

export function FeaturedHospitals() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { openModal } = useQuoteStore()

  useEffect(() => {
    fetch('/api/hospitals?featured=true')
      .then(r => r.json())
      .then(data => {
        setHospitals(data.hospitals || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = 340
      scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
    }
  }

  return (
    <section id="hospitals" className="py-16 lg:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
              <Building2 className="h-3.5 w-3.5" />
              FEATURED HOSPITALS
            </div>
            <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2 text-balance">
              World-Class Accredited Hospitals
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-xl">
              Hand-picked, internationally accredited hospitals delivering exceptional care to patients worldwide.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Hospitals carousel */}
        {loading ? (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="min-w-[320px] animate-pulse overflow-hidden">
                <div className="h-40 bg-slate-200 dark:bg-slate-800" />
                <div className="p-5">
                  <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                  <div className="h-3 w-1/2 bg-slate-100 dark:bg-slate-800 rounded mb-4" />
                  <div className="h-8 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 scrollbar-medical snap-x snap-mandatory"
          >
            {hospitals.map((h) => (
              <Card
                key={h.id}
                className="min-w-[300px] lg:min-w-[340px] snap-start overflow-hidden border-slate-100 dark:border-slate-800 hover:shadow-medical transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                  {/* Accreditation badge */}
                  {h.accredited && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-emerald-600 text-xs font-semibold">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Accredited
                    </div>
                  )}
                  {/* Rating */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-amber-400 text-white text-xs font-bold">
                    <Star className="h-3 w-3 fill-white" />
                    {h.rating}
                  </div>
                  {/* Name overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-bold text-lg leading-tight">{h.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-sky-100 mt-0.5">
                      <MapPin className="h-3 w-3" />
                      {h.location}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3 min-h-[2.5rem]">
                    {h.description}
                  </p>

                  {/* Specialities */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {h.specialities.slice(0, 3).map((s) => (
                      <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300 font-medium">
                        {s}
                      </span>
                    ))}
                    {h.specialities.length > 3 && (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                        +{h.specialities.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="text-slate-500 dark:text-slate-400">{h.reviews.toLocaleString()} reviews</span>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < Math.floor(h.rating) ? 'fill-amber-400' : 'fill-slate-200 dark:fill-slate-700 text-slate-200 dark:text-slate-700'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => openModal()}
                      size="sm"
                      variant="outline"
                      className="flex-1 border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-colors"
                    >
                      Get Free Quote
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                    <CompareButton hospital={h} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <GitCompareArrows className="h-4 w-4 text-emerald-500" />
            <span>Tip: Use the <strong className="text-emerald-600 dark:text-emerald-400">Compare</strong> button on hospital cards to compare up to 3 hospitals side by side</span>
          </div>
          <Button variant="outline" className="border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 px-6">
            View All Hospitals
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
