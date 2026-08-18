'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Brain, Bone, Dna, Activity, Circle, ArrowRight, MapPin, Clock, IndianRupee, ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'
import { useQuoteStore } from '@/lib/quote-store'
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
      description="Compare accredited Indian tertiary hospitals, verified surgeon specialties, and transparent procedure price bands in ₹ and $."
      action={
        <Link
          href="/medical-inquiry"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border font-semibold text-xs transition-colors"
        >
          <span>Request Custom Surgery Quote</span>
          <ArrowRight className="h-3.5 w-3.5 text-primary" />
        </Link>
      }
      variant="white"
    >
      {/* Speciality Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-border">
        {categories.map((cat) => {
          const Icon = cat.icon
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-colors border',
                isActive
                  ? 'bg-primary text-primary-foreground border-primary shadow-coral'
                  : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-secondary'
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{cat.label}</span>
            </button>
          )
        })}
      </div>

      {/* Procedures Specimen Matrix */}
      {loading ? (
        <SkeletonCard count={6} variant="list-item" gridCols="grid-cols-3" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {procedures.map((proc) => {
            const Icon = iconMap[proc.icon] || Heart
            return (
              <Card
                key={proc.id}
                className="group relative p-6 bg-card rounded-2xl border border-border shadow-warm-card hover:shadow-warm-hover hover:border-primary/40 transition-[box-shadow,border-color] duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-11 w-11 rounded-xl bg-accent text-primary flex items-center justify-center shadow-subtle group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800/40">
                      <ShieldCheck className="h-3 w-3" />
                      <span>NABH Verified</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors font-display">
                    {proc.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-5 leading-relaxed">
                    {proc.description}
                  </p>

                  {/* Spec Sheet Table */}
                  <div className="space-y-2 mb-6 p-3.5 rounded-xl bg-secondary/60 border border-border text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
                        <IndianRupee className="h-3.5 w-3.5 text-primary" /> Starting Estimate
                      </span>
                      <span className="font-mono font-bold text-foreground">
                        {formatPrice(proc.startingPrice, 'INR')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
                        <Clock className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" /> Hospital Stay
                      </span>
                      <span className="font-medium text-foreground">{proc.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
                        <MapPin className="h-3.5 w-3.5 text-muted-foreground" /> Top Hubs
                      </span>
                      <span className="font-medium text-foreground truncate max-w-[150px]">
                        {proc.destinations.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border/80">
                  <Link
                    href="/medical-inquiry"
                    className="flex-1 h-10 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 shadow-coral transition-colors active:translate-y-[1px]"
                  >
                    <span>Get Free Opinion</span>
                  </Link>
                  <button
                    onClick={() => openModal(proc.name)}
                    className="h-10 px-3.5 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-semibold transition-colors flex items-center gap-1"
                    title="Quick Price Breakdown"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </SectionWrapper>
  )
}
