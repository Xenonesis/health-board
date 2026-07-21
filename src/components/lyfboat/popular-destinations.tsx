'use client'

import { useState, useEffect } from 'react'
import { MapPin, Building2, Stethoscope, ArrowRight, Plane } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading, setLoading] = useState(true)
  const { openModal } = useQuoteStore()

  useEffect(() => {
    fetch('/api/destinations')
      .then(r => r.json())
      .then(data => {
        setDestinations(data.destinations || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section id="destinations" className="py-16 lg:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Plane className="h-3.5 w-3.5" />
            POPULAR DESTINATIONS
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Top Medical Tourism Destinations
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Compare quotations from different destinations. World-class treatment at a fraction of the cost.
          </p>
        </div>

        {/* Destinations grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="overflow-hidden animate-pulse">
                <div className="h-56 bg-slate-200 dark:bg-slate-800" />
                <div className="p-4">
                  <div className="h-5 w-1/2 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              </Card>
            ))}
          </div>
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
                  {/* Country flag / name */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold flex items-center gap-1.5">
                      <MapPin className="h-5 w-5 text-sky-300" />
                      {d.name}
                    </h3>
                  </div>
                  {/* Stats badges */}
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

        {/* Comparison CTA */}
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
      </div>
    </section>
  )
}
