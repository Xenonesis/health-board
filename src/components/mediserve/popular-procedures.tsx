'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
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
      {/* Speciality Category Tabs (4px geometry with spring layoutId pill) */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-border">
        {categories.map((cat) => {
          const Icon = cat.icon
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'relative flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide transition-colors border cursor-pointer select-none active:scale-[0.97]',
                isActive
                  ? 'text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent/60'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="procedureTab"
                  className="absolute inset-0 bg-primary rounded-[3px] -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="h-3.5 w-3.5 shrink-0 relative z-10" />
              <span className="relative z-10">{cat.label}</span>
            </button>
          )
        })}
      </div>

      {/* Procedures Specimen Matrix (8px cards, hairline borders, Level 2 shadow on hover) */}
      {loading ? (
        <SkeletonCard count={6} variant="list-item" gridCols="grid-cols-3" />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {procedures.map((proc, index) => {
              const Icon = iconMap[proc.icon] || Heart
              return (
                <motion.div
                  key={proc.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative p-8 bg-card rounded-[8px] border border-border hover:border-foreground/30 hover:shadow-layered hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-5">
                      <div className="h-10 w-10 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center group-hover:scale-105 group-hover:border-foreground/40 transition-all shadow-2xs">
                        <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                      </div>
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-muted text-foreground font-mono text-[10px] font-medium border border-border group-hover:border-foreground/20 transition-colors">
                        <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>NABH Verified</span>
                      </div>
                    </div>

                    <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {proc.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-6 leading-relaxed">
                      {proc.description}
                    </p>

                    {/* Spec Sheet Table */}
                    <div className="space-y-2 mb-6 p-4 rounded-[4px] bg-muted/50 border border-border text-xs group-hover:border-foreground/20 transition-colors">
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
                      className="flex-1 h-10 rounded-[4px] bg-primary hover:bg-[#222222] dark:hover:bg-[#f0f0f0] text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer shadow-xs"
                    >
                      <span>Get Free Opinion</span>
                    </Link>
                    <button
                      onClick={() => openModal(proc.name)}
                      className="h-10 px-3.5 rounded-[4px] bg-background hover:bg-accent text-foreground border border-border text-xs font-medium transition-all active:scale-[0.98] flex items-center gap-1 cursor-pointer"
                      title="Quick Price Breakdown"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      )}
    </SectionWrapper>
  )
}
