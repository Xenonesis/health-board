import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
  Circle,
  Baby,
  Shield,
  Sparkles,
  Scale,
  Clock,
  MapPin,
  ShieldCheck,
  ArrowRight,
  DollarSign,
  IndianRupee,
} from 'lucide-react'
import type { CurrencyCode } from '@/lib/utils'
import { formatProcedurePrice } from '@/lib/procedure-price'

export interface Procedure {
  id: string
  name: string
  category: string
  description: string
  image: string
  icon: string
  startingPrice: number
  inrPrice?: number
  destinations: string[]
  duration: string
}

const iconMap: Record<string, typeof Heart> = {
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
  Circle,
  Baby,
  Shield,
  Sparkles,
  Scale,
}

interface TreatmentCardProps {
  procedure: Procedure
  currency: CurrencyCode
  index?: number
  onOpenDetails: (procedureName: string) => void
}

export function TreatmentCard({
  procedure,
  currency,
  index = 0,
  onOpenDetails,
}: TreatmentCardProps) {
  const Icon = iconMap[procedure.icon] || Heart

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
      className="group p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Top Accent Gradient on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        <div className="flex items-start justify-between mb-4">
          <button
            type="button"
            onClick={() => onOpenDetails(procedure.name)}
            aria-label={`View details for ${procedure.name}`}
            className="h-11 w-11 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/25 text-[#0891b2] dark:text-[#22d3ee] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#0891b2] group-hover:text-white transition-all duration-200 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] font-semibold border border-emerald-500/25">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>NABH / JCI</span>
          </div>
        </div>

        <span className="text-[11px] font-mono uppercase tracking-wider text-[#0891b2] dark:text-[#22d3ee] font-bold">
          {procedure.category}
        </span>
        <h3 className="text-base font-bold text-foreground mt-0.5 mb-2 leading-snug">
          <button
            type="button"
            onClick={() => onOpenDetails(procedure.name)}
            className="text-left group-hover:text-[#0891b2] dark:group-hover:text-[#22d3ee] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2] rounded"
          >
            {procedure.name}
          </button>
        </h3>
        <p className="text-[13px] text-muted-foreground line-clamp-2 mb-5 leading-relaxed">
          {procedure.description}
        </p>

        {/* Pricing & Stay Timeline Box */}
        <div className="space-y-2 mb-6 p-4 rounded-[8px] bg-accent/40 dark:bg-accent/20 border border-border/80 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
              {currency === 'USD' ? (
                <DollarSign className="h-3.5 w-3.5 text-primary" />
              ) : (
                <IndianRupee className="h-3.5 w-3.5 text-primary" />
              )}
              <span>Starting Price Band</span>
            </span>
            <span className="font-mono font-bold text-foreground text-sm">
              {formatProcedurePrice(procedure, currency)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-border/60">
            <span className="text-muted-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Hospital Stay</span>
            </span>
            <span className="font-medium text-foreground font-mono">
              {procedure.duration}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Key Hubs</span>
            </span>
            <span className="font-medium text-foreground truncate max-w-[160px]">
              {Array.isArray(procedure.destinations) ? procedure.destinations.join(', ') : 'India'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-border/80">
        <Link
          href={`/medical-inquiry?treatment=${encodeURIComponent(procedure.name)}`}
          className="group/btn flex-1 min-h-[44px] rounded-[6px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2] focus-visible:ring-offset-2"
        >
          <span>Get Cost Estimate</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => onOpenDetails(procedure.name)}
          className="min-h-[44px] px-3.5 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground border border-border text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]"
          title="View Price Breakdown"
        >
          <span>Details</span>
        </button>
      </div>
    </motion.div>
  )
}
