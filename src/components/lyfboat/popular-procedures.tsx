'use client'

import { useState, useEffect } from 'react'
import { Heart, Brain, Bone, Dna, Activity, Circle, ArrowRight, Star, MapPin, Clock, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useQuoteStore } from '@/lib/quote-store'
import { cn, formatPrice } from '@/lib/utils'

interface Procedure {
  id: string
  name: string
  category: string
  description: string
  icon: string
  startingPrice: number
  destinations: string[]
  duration: string
}

const categories = [
  { id: 'Bariatric Surgery', label: 'Bariatric', icon: Circle },
  { id: 'Cardiology', label: 'Cardiology', icon: Heart },
  { id: 'Transplants', label: 'Transplants', icon: Dna },
  { id: 'Neurology', label: 'Neurology', icon: Brain },
  { id: 'Oncology', label: 'Oncology', icon: Activity },
  { id: 'Orthopedics', label: 'Orthopedics', icon: Bone },
] as const

const iconMap: Record<string, typeof Heart> = {
  Circle, Heart, Brain, Bone, Dna, Activity,
}

export function PopularProcedures() {
  const [activeCategory, setActiveCategory] = useState<string>('Cardiology')
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const { openModal } = useQuoteStore()

  useEffect(() => {
    let cancelled = false
    fetch(`/api/procedures?category=${encodeURIComponent(activeCategory)}`)
      .then(r => r.json())
      .then(data => {
        if (!cancelled) {
          setProcedures(data.procedures || [])
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [activeCategory])

  const handleCategoryChange = (cat: string) => {
    setLoading(true)
    setActiveCategory(cat)
  }

  return (
    <section id="procedures" className="py-16 lg:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Heart className="h-3.5 w-3.5" />
            POPULAR PROCEDURES
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Explore Top Medical Procedures
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Find the right treatment at the best hospitals worldwide. Compare prices, doctors and accreditation.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all border',
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white border-transparent shadow-medical'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 hover:text-sky-600 dark:hover:text-sky-400'
              )}
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Procedures grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="p-5 animate-pulse">
                <div className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-slate-800 mb-4" />
                <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded mb-1" />
                <div className="h-3 w-4/5 bg-slate-100 dark:bg-slate-800 rounded mb-4" />
                <div className="h-8 w-full bg-slate-100 dark:bg-slate-800 rounded" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {procedures.map((proc, idx) => {
              const Icon = iconMap[proc.icon] || Heart
              return (
                <Card
                  key={proc.id}
                  className="group relative p-5 border border-slate-100 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700 hover:shadow-medical transition-all duration-300 cursor-pointer overflow-hidden"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {/* Hover gradient bg */}
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-50 dark:from-sky-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative">
                    <div className="flex items-start justify-between mb-3">
                      <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-sky-100 dark:from-sky-950/50 to-sky-50 dark:to-slate-800 flex items-center justify-center group-hover:from-sky-500 group-hover:to-sky-600 transition-all">
                        <Icon className="h-5 w-5 text-sky-600 dark:text-sky-400 group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-amber-400" />
                        <span className="text-xs font-semibold">4.8</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {proc.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 min-h-[2rem]">
                      {proc.description}
                    </p>

                    <div className="space-y-2 mb-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <IndianRupee className="h-3.5 w-3.5" /> Starting from
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {formatPrice(proc.startingPrice, 'INR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> Duration
                        </span>
                        <span className="font-medium text-slate-700 dark:text-slate-200">{proc.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" /> Available in
                        </span>
                        <span className="font-medium text-slate-700 dark:text-slate-200">{proc.destinations.join(', ')}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => openModal(proc.name)}
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white"
                      >
                        Get Free Quote
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-200 dark:border-slate-700 group-hover:border-sky-300 dark:group-hover:border-sky-700"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {/* View all */}
        <div className="text-center mt-10">
          <Button
            variant="outline"
            className="border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-400 px-6"
          >
            View All Procedures
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
