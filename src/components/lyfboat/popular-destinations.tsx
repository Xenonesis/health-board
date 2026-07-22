'use client'

import { MapPin, Building2, Stethoscope, ArrowRight, Plane } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'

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
      badge="POPULAR DESTINATIONS"
      badgeIcon={<Plane className="h-3.5 w-3.5" />}
      title="Top Medical Tourism Destinations"
      description="Compare quotations from different destinations. World-class treatment at a fraction of the cost."
    >
      {loading ? (
        <SkeletonCard count={4} variant="card" gridCols="grid-cols-4" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {destinations.map((d) => (
            <Card
              key={d.id}
              className="group overflow-hidden border-slate-100 dark:border-slate-800 hover:shadow-medical transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => openModal()}
            >
              <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-bold flex items-center gap-1.5">
                    <MapPin className="h-5 w-5 text-sky-300" />
                    {d.name}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                  <div className="px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 dark:bg-slate-900/90 dark:text-slate-200 text-xs font-semibold flex items-center gap-1">
                    <Building2 className="h-3 w-3 text-sky-600" />
                    {d.hospitals}+ Hospitals
                  </div>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 min-h-[3.5rem]">
                  {d.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Stethoscope className="h-3.5 w-3.5 text-sky-500" />
                    {d.treatments}+ treatments
                  </div>
                  <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl p-8 text-white text-center shadow-medical-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="relative">
          <h3 className="text-xl lg:text-2xl font-bold mb-2">Compare Quotations from Different Destinations</h3>
          <p className="text-sky-100 mb-5 max-w-xl mx-auto text-sm">
            Send us your requirements and receive personalized quotes from multiple hospitals across countries.
          </p>
          <Button
            onClick={() => openModal()}
            className="bg-white text-sky-600 hover:bg-sky-50 font-semibold px-6"
          >
            Get Free Comparison
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </SectionWrapper>
  )
}
