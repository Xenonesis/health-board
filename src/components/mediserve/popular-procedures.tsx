'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Brain, Bone, Dna, Activity, Circle, ArrowRight, MapPin, Clock, IndianRupee, DollarSign, ShieldCheck } from 'lucide-react'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { SkeletonCard } from '@/components/mediserve/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn, formatPrice } from '@/lib/utils'
import type { Procedure } from '@/lib/types'

const categories = [
  { id: 'Cardiology', label: 'Cardiology & Heart', icon: Heart },
  { id: 'Orthopedics', label: 'Orthopedics & Joint', icon: Bone },
  { id: 'Oncology', label: 'Oncology & Cancer', icon: Activity },
  { id: 'Transplants', label: 'Organ Transplants', icon: Dna },
  { id: 'Neurology', label: 'Neurology & Spine', icon: Brain },
  { id: 'Bariatric Surgery', label: 'Bariatric & GI', icon: Circle },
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
  const { currency } = useCurrencyStore()
  const { data, loading } = useApi<{ procedures: Procedure[] }>(
    `/api/procedures?category=${encodeURIComponent(activeCategory)}`,
    [activeCategory]
  )
  const { openModal } = useQuoteStore()
  const procedures = data?.procedures ?? []

  return (
    <SectionWrapper
      id="procedures"
      align="split"
      badge="CLINICAL PROCEDURE DIRECTORY"
      badgeIcon={<Heart className="h-3.5 w-3.5" />}
      title="Specialized Medical Treatments in India"
      description={`Compare accredited Indian tertiary hospitals, verified surgeon specialties, and transparent procedure price bands in ${currency === 'USD' ? 'USD ($)' : 'INR (₹)'}.`}
      action={
        <Link
          href="/medical-inquiry"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-background hover:bg-accent text-foreground border border-border font-medium text-xs transition-colors cursor-pointer"
        >
          <span>Request Custom Surgery Quote</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
      variant="white"
    >
      {/* Speciality Category Tabs (4px geometry) */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-border">
        {categories.map((cat) => {
          const Icon = cat.icon
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide transition-colors border cursor-pointer',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent'
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{cat.label}</span>
            </button>
          )
        })}
      </div>

      {/* Procedures Specimen Matrix (8px cards, hairline borders, Level 2 shadow on hover) */}
      {loading ? (
        <SkeletonCard count={6} variant="list-item" gridCols="grid-cols-3" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {procedures.map((proc) => {
            const Icon = iconMap[proc.icon] || Heart
            return (
              <div
                key={proc.id}
                className="group relative p-8 bg-card rounded-[8px] border border-border hover:shadow-layered transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <div className="h-10 w-10 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-muted text-foreground font-mono text-[10px] font-medium border border-border">
                      <ShieldCheck className="h-3 w-3" />
                      <span>NABH Verified</span>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {proc.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-6 leading-relaxed">
                    {proc.description}
                  </p>

                  {/* Spec Sheet Table */}
                  <div className="space-y-2 mb-6 p-4 rounded-[4px] bg-muted/50 border border-border text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                        {currency === 'USD' ? (
                          <DollarSign className="h-3.5 w-3.5 text-foreground" />
                        ) : (
                          <IndianRupee className="h-3.5 w-3.5 text-foreground" />
                        )}
                        <span>Starting Estimate</span>
                      </span>
                      <span className="font-mono font-semibold text-foreground">
                        {formatPrice(proc.startingPrice, currency)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" /> Hospital Stay
                      </span>
                      <span className="font-medium text-foreground">{proc.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                        <MapPin className="h-3.5 w-3.5 text-muted-foreground" /> Top Hubs
                      </span>
                      <span className="font-medium text-foreground truncate max-w-[150px]">
                        {proc.destinations.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <Link
                    href="/medical-inquiry"
                    className="flex-1 h-10 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Get Free Opinion</span>
                  </Link>
                  <button
                    onClick={() => openModal(proc.name)}
                    className="h-10 px-3.5 rounded-[4px] bg-background hover:bg-accent text-foreground border border-border text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
                    title="Quick Price Breakdown"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </SectionWrapper>
  )
}
