'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Brain, Bone, Dna, Activity, Circle, ArrowRight, Star, MapPin, Clock, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'
import { cn, formatPrice } from '@/lib/utils'
import type { Procedure } from '@/lib/types'

const categories = [
  { id: 'Cardiology', label: 'Cardiology', icon: Heart },
  { id: 'Orthopedics', label: 'Orthopedics', icon: Bone },
  { id: 'Oncology', label: 'Oncology', icon: Activity },
  { id: 'Transplants', label: 'Transplants', icon: Dna },
  { id: 'Neurology', label: 'Neurology', icon: Brain },
  { id: 'Bariatric Surgery', label: 'Bariatric', icon: Circle },
] as const

const iconMap: Record<string, typeof Heart> = {
  Circle,
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
}

export function PopularProcedures() {
  const [activeCategory, setActiveCategory] = useState<string>('Cardiology')
  const { data, loading } = useApi<{ procedures: Procedure[] }>(
    `/api/procedures?category=${encodeURIComponent(activeCategory)}`,
    [activeCategory]
  )
  const { openModal } = useQuoteStore()
  const procedures = data?.procedures ?? []

  return (
    <SectionWrapper
      id="procedures"
      badge="CLINICAL EXCELLENCE"
      badgeIcon={<Heart className="h-3.5 w-3.5" />}
      title="Explore Specialized Medical Treatments"
      description="Compare accredited Indian tertiary-care hospitals, NABH/JCI certified doctors, and transparent procedure prices."
      variant="white"
    >
      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all',
              activeCategory === cat.id
                ? 'bg-[#E85D42] text-white shadow-coral scale-[1.02]'
                : 'bg-[#F2EFE9] dark:bg-white/5 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#EDE9E1] hover:text-[#1E1A14]'
            )}
          >
            <cat.icon className="h-3.5 w-3.5" />
            {cat.label}
          </button>
        ))}
      </div>

      {/* Procedures grid */}
      {loading ? (
        <SkeletonCard count={6} variant="list-item" gridCols="grid-cols-3" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {procedures.map((proc) => {
            const Icon = iconMap[proc.icon] || Heart
            return (
              <Card
                key={proc.id}
                className="group relative p-6 bg-white dark:bg-[#1F1B16] rounded-3xl border border-[#EFECE6] dark:border-white/10 shadow-warm-card hover:shadow-warm-hover hover:border-[#E85D42]/30 transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42] group-hover:bg-[#E85D42] group-hover:text-white transition-all shadow-subtle">
                      <Icon className="h-5 w-5 transition-colors" />
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-amber-700 dark:text-amber-400 font-mono text-[11px] font-semibold">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span>4.9</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2 group-hover:text-[#E85D42] transition-colors">
                    {proc.name}
                  </h3>
                  <p className="text-xs text-[#6E675F] dark:text-[#A69E94] line-clamp-2 mb-5 min-h-[2rem] leading-relaxed">
                    {proc.description}
                  </p>

                  <div className="space-y-2.5 mb-6 p-3.5 rounded-2xl bg-[#FAF8F4] dark:bg-black/20 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#6E675F] dark:text-[#A69E94] flex items-center gap-1 text-[11px]">
                        <IndianRupee className="h-3 w-3 text-[#E85D42]" /> Indicative Cost
                      </span>
                      <span className="font-mono font-bold text-[#1E1A14] dark:text-[#F4F0E8]">
                        {formatPrice(proc.startingPrice, 'INR')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#6E675F] dark:text-[#A69E94] flex items-center gap-1 text-[11px]">
                        <Clock className="h-3 w-3 text-[#2D5A43]" /> Duration
                      </span>
                      <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">{proc.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#6E675F] dark:text-[#A69E94] flex items-center gap-1 text-[11px]">
                        <MapPin className="h-3 w-3 text-[#6E675F]" /> Locations
                      </span>
                      <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8] truncate max-w-[140px]">
                        {proc.destinations.join(', ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href="/medical-inquiry"
                      className="flex-1 h-10 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-coral transition-all"
                    >
                      <span>Inquire Treatment</span>
                    </Link>
                    <button
                      onClick={() => openModal(proc.name)}
                      className="h-10 px-3.5 rounded-full bg-[#F2EFE9] dark:bg-white/10 hover:bg-[#EDE9E1] text-[#1E1A14] dark:text-[#F4F0E8] border border-[#EFECE6] dark:border-white/10 transition-colors"
                      title="Quick Quote"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <div className="text-center mt-12">
        <Link
          href="/medical-inquiry"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F2EFE9] dark:bg-white/10 hover:bg-[#EDE9E1] text-[#1E1A14] dark:text-[#F4F0E8] border border-[#EFECE6] dark:border-white/10 font-semibold text-xs transition-all"
        >
          <span>Need custom surgery planning? Get Doctor Opinion</span>
          <ArrowRight className="h-4 w-4 text-[#E85D42]" />
        </Link>
      </div>
    </SectionWrapper>
  )
}
