'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { Building2, Star, MapPin, BadgeCheck, ChevronLeft, ChevronRight, ArrowRight, GitCompareArrows } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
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
    <section id="hospitals" className="py-16 lg:py-24 bg-[#FAF8F4] dark:bg-[#171512] border-b border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#2D5A43] dark:text-[#366A50] border border-[#EFECE6] dark:border-white/10 font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle">
              <Building2 className="h-3.5 w-3.5" />
              ACCREDITED INSTITUTIONS
            </div>
            <h2 className="text-2xl lg:text-4xl font-bold tracking-tight text-[#1E1A14] dark:text-[#F4F0E8] mb-2 text-balance">
              Internationally Certified Hospitals
            </h2>
            <p className="text-[#6E675F] dark:text-[#A69E94] max-w-xl text-sm sm:text-base leading-relaxed">
              JCI &amp; NABH accredited tertiary medical centers with advanced robotic surgery and dedicated international lounges.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full bg-white dark:bg-white/5 border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] shadow-subtle"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full bg-white dark:bg-white/5 border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] shadow-subtle"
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
              <Card
                key={h.id}
                className="min-w-[310px] lg:min-w-[360px] snap-start bg-white dark:bg-[#1F1B16] rounded-3xl overflow-hidden border border-[#EFECE6] dark:border-white/10 shadow-warm-card hover:shadow-warm-hover transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#FAF8F4] dark:bg-black/20">
                  <img
                    src={h.image}
                    alt={h.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A14]/80 via-transparent to-transparent" />

                  {/* Accreditation badge */}
                  {h.accredited && (
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#2D5A43] text-xs font-semibold shadow-subtle">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      JCI &amp; NABH
                    </div>
                  )}

                  {/* Rating */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1E1A14]/80 text-amber-400 text-xs font-mono font-bold backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-amber-400" />
                    {h.rating}
                  </div>

                  {/* Name overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg leading-snug drop-shadow-sm">{h.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-white/80 mt-1">
                      <MapPin className="h-3 w-3 text-[#FEF08A]" />
                      <span>{h.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs text-[#6E675F] dark:text-[#A69E94] line-clamp-2 mb-4 min-h-[2.5rem] leading-relaxed">
                    {h.description}
                  </p>

                  {/* Specialities */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {h.specialities.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F2EFE9] dark:bg-white/5 text-[#1E1A14] dark:text-[#F4F0E8] font-medium"
                      >
                        {s}
                      </span>
                    ))}
                    {h.specialities.length > 3 && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-white/5 text-[#6E675F] dark:text-[#A69E94] font-medium">
                        +{h.specialities.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Reviews */}
                  <div className="flex items-center justify-between text-xs mb-5 pt-3 border-t border-[#EFECE6] dark:border-white/10">
                    <span className="text-[#6E675F] dark:text-[#A69E94] font-mono">
                      {h.reviews.toLocaleString()} verified reviews
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < Math.floor(h.rating) ? 'fill-amber-400 text-amber-400' : 'fill-[#EFECE6] text-[#EFECE6]'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href="/medical-inquiry"
                      className="flex-1 h-10 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-coral transition-all"
                    >
                      <span>Inquire Hospital</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <CompareButton hospital={h} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-[#6E675F] dark:text-[#A69E94]">
            <GitCompareArrows className="h-4 w-4 text-[#2D5A43]" />
            <span>Select <strong className="text-[#2D5A43] dark:text-[#366A50]">Compare</strong> on any card to evaluate doctors, bed capacity, and accreditation</span>
          </div>
        </div>
      </div>
    </section>
  )
}
