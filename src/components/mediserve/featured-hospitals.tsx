'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { Building2, Star, MapPin, BadgeCheck, ChevronLeft, ChevronRight, ArrowRight, GitCompareArrows } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SkeletonCard } from '@/components/mediserve/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'
import { CompareButton } from '@/components/mediserve/compare-hospitals'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  logo?: string | null
  description: string
  rating: number
  reviews: number
  accredited: boolean
  specialities: string[]
}

export function FeaturedHospitals() {
  const { data, loading } = useApi<{ hospitals: Hospital[] }>('/api/hospitals?featured=true')
  const scrollRef = useRef<HTMLDivElement>(null)
  const { openModal } = useQuoteStore()
  const hospitals = data?.hospitals ?? []

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = 360
      scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
    }
  }

  return (
    <section id="hospitals" className="py-20 lg:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 mb-3.5">
              <Building2 className="h-3.5 w-3.5 text-foreground" />
              <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
                ACCREDITED INSTITUTIONS
              </span>
            </div>
            <h2 className="font-display-lg text-foreground mb-2 text-balance">
              Internationally Certified Hospitals
            </h2>
            <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
              JCI &amp; NABH accredited tertiary medical centers with advanced robotic surgery and dedicated international lounges.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => scroll('left')}
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-[4px] border-border hover:border-foreground/50 bg-background hover:bg-accent text-foreground transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer shadow-2xs"
              aria-label="Previous hospitals"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              onClick={() => scroll('right')}
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-[4px] border-border hover:border-foreground/50 bg-background hover:bg-accent text-foreground transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer shadow-2xs"
              aria-label="Next hospitals"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Hospitals carousel */}
        {loading ? (
          <SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />
        ) : (
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-medical snap-x snap-mandatory"
          >
            {hospitals.map((h) => (
              <div
                key={h.id}
                className="min-w-[310px] lg:min-w-[360px] snap-start bg-card rounded-[8px] overflow-hidden border border-border hover:border-primary/50 dark:hover:border-primary/40 hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.65)] hover:-translate-y-2.5 transition-all duration-300 ease-out flex flex-col justify-between group"
              >
                {/* 16:9 Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-112 group-hover:brightness-105 transition-all duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Accreditation badge */}
                  {h.accredited && (
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-white/95 text-[#080808] text-[11px] font-medium shadow-xs group-hover:scale-105 group-hover:shadow-md transition-all duration-200">
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                      JCI &amp; NABH
                    </div>
                  )}

                  {/* Rating */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-black/80 text-white text-xs font-mono font-medium shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {h.rating}
                  </div>

                  {/* Name overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end gap-2.5">
                    {h.logo && (
                      <div className="bg-white/95 rounded-[6px] px-2 py-1 border border-white/25 shrink-0 shadow-xs flex items-center justify-center">
                        <img
                          src={h.logo}
                          alt={`${h.name} logo`}
                          className="h-8 w-auto max-w-[100px] object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <Link href={`/hospitals/${h.id}`}>
                        <h3 className="font-semibold text-lg leading-snug group-hover:text-primary transition-colors cursor-pointer truncate">{h.name}</h3>
                      </Link>
                      <div className="flex items-center gap-1.5 text-xs text-white/80 mt-0.5">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{h.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4 min-h-[2.5rem] leading-relaxed">
                      {h.description}
                    </p>

                    {/* Specialities */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {h.specialities.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="text-[11px] px-2.5 py-0.5 rounded-[2px] bg-muted border border-border text-foreground font-medium group-hover:border-foreground/20 transition-colors"
                        >
                          {s}
                        </span>
                      ))}
                      {h.specialities.length > 3 && (
                        <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-muted border border-border text-muted-foreground font-medium">
                          +{h.specialities.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Reviews */}
                    <div className="flex items-center justify-between text-xs mb-1 pt-3 border-t border-border">
                      <span className="text-muted-foreground font-mono text-xs">
                        {h.reviews.toLocaleString()} patient reviews
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < Math.floor(h.rating) ? 'fill-amber-400 text-amber-400' : 'fill-border text-border'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground mb-3">{PATIENT_FEEDBACK_NOTE}</p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Link
                      href={`/hospitals/${h.id}`}
                      className="flex-1 h-10 rounded-[6px] bg-primary hover:bg-[#222222] dark:hover:bg-[#f0f0f0] text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer shadow-xs hover:shadow-md"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <CompareButton hospital={h} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <GitCompareArrows className="h-4 w-4 text-foreground" />
            <span>Select <strong>Compare</strong> on any card to evaluate doctors, bed capacity, and accreditation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
