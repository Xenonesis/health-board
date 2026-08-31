'use client'

import { MapPin, Building2, Stethoscope, ArrowRight, Plane } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { SkeletonCard } from '@/components/mediserve/skeleton-card'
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
      badge="TOP MEDICAL HUBS"
      badgeIcon={<Plane className="h-3.5 w-3.5" />}
      title="Global Medical Hubs"
      description="Compare hospital networks, clinical expertise, and estimated expenses across leading healthcare hubs."
      variant="white"
    >
      {loading ? (
        <SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((d) => (
            <div
              key={d.id}
              className="group overflow-hidden rounded-[12px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              onClick={() => openModal()}
            >
              <div className="relative h-52 overflow-hidden bg-muted">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold flex items-center gap-1.5 drop-shadow-sm group-hover:text-primary-foreground transition-colors">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    {d.name}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                  <div className="px-2.5 py-1 rounded-[4px] bg-black/80 backdrop-blur-md text-white text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-sm border border-white/10">
                    <Building2 className="h-3.5 w-3.5 text-primary" />
                    {d.hospitals}+ Centers
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4 min-h-[3rem]">
                  {d.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-border/80">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono font-medium">
                    <Stethoscope className="h-3.5 w-3.5 text-primary" />
                    {d.treatments}+ procedures
                  </div>
                  <span className="text-xs font-bold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comparison Callout Banner */}
      <div className="mt-14 bg-card rounded-[8px] p-8 lg:p-12 text-center border border-border">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="eyebrow-uppercase-sm text-muted-foreground">
            Free Hospital Comparison
          </div>
          <h3 className="font-display-md text-foreground">
            Compare Hospital Price Quotes Worldwide
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Send your medical reports and obtain itemized quote estimates from accredited medical centers.
          </p>
          <div className="pt-3">
            <Link
              href="/medical-inquiry"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors cursor-pointer"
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
