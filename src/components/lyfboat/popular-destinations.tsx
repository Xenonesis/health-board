'use client'

import { MapPin, Building2, Stethoscope, ArrowRight, Plane } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'
import Link from 'next/link'

interface Destination {
  id: string
  name: string
  country: string
  image: string
  description: string
  hospitals: number
  treatments: number
}

export function PopularDestinations() {
  const { data, loading } = useApi<{ destinations: Destination[] }>('/api/destinations')
  const { openModal } = useQuoteStore()
  const destinations = data?.destinations ?? []

  return (
    <SectionWrapper
      id="destinations"
      badge="TOP HUBS"
      badgeIcon={<Plane className="h-3.5 w-3.5" />}
      title="Global Medical Hubs"
      description="Compare hospital networks, clinical expertise, and estimated expenses across leading healthcare hubs."
      variant="paper"
    >
      {loading ? (
        <SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((d) => (
            <Card
              key={d.id}
              className="group overflow-hidden rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] hover:shadow-warm-card transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => openModal()}
            >
              <div className="relative h-56 overflow-hidden bg-[#FAF8F4] dark:bg-black/20">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A14]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#E85D42]" />
                    {d.name}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                  <div className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#1E1A14] text-xs font-mono font-bold flex items-center gap-1.5 shadow-subtle">
                    <Building2 className="h-3.5 w-3.5 text-[#2D5A43]" />
                    {d.hospitals}+ Centers
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed line-clamp-3 mb-4 min-h-[3.5rem]">
                  {d.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#EFECE6] dark:border-white/5">
                  <div className="flex items-center gap-1.5 text-xs text-[#6E675F] dark:text-[#A69E94] font-mono">
                    <Stethoscope className="h-3.5 w-3.5 text-[#E85D42]" />
                    {d.treatments}+ procedures
                  </div>
                  <span className="text-xs font-bold text-[#E85D42] dark:text-[#EB5A3C] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-14 bg-[#1E1A14] dark:bg-black rounded-3xl p-8 lg:p-12 text-white text-center shadow-warm-card relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#F4F0E8] font-mono text-[11px] font-bold uppercase tracking-wider">
            <span>Free Hospital Comparison</span>
          </span>
          <h3 className="text-2xl lg:text-3xl font-bold tracking-tight">Compare Hospital Price Quotes Worldwide</h3>
          <p className="text-xs sm:text-sm text-[#A69E94] leading-relaxed">
            Send your medical reports and obtain itemized quote estimates from accredited medical centers.
          </p>
          <div className="pt-3">
            <Link
              href="/medical-inquiry"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all"
            >
              <span>Get Free Hospital Comparison</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
