import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, ChevronDown } from 'lucide-react'
import { TreatmentCard, Procedure } from './treatment-card'
import type { CurrencyCode } from '@/lib/utils'

interface TreatmentGridProps {
  procedures: Procedure[]
  totalCount: number
  remainingCount: number
  onLoadMore: () => void
  currency: CurrencyCode
  onResetFilters: () => void
  onOpenDetails: (procedureName: string) => void
}

export function TreatmentGrid({
  procedures,
  totalCount,
  remainingCount,
  onLoadMore,
  currency,
  onResetFilters,
  onOpenDetails,
}: TreatmentGridProps) {
  if (totalCount === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
      >
        <Activity className="h-10 w-10 mx-auto text-muted-foreground/50" />
        <p className="text-sm font-medium text-foreground">No medical procedures found matching your query.</p>
        <p className="text-[13px] text-muted-foreground">Try clearing your search query or choosing another treatment department.</p>
        <button
          type="button"
          onClick={onResetFilters}
          className="min-h-[44px] px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </motion.div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{procedures.length}</strong> of{' '}
          <strong className="text-foreground">{totalCount}</strong> verified procedures
        </span>
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {procedures.map((proc, index) => (
            <TreatmentCard
              key={proc.id}
              procedure={proc}
              currency={currency}
              index={index}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {remainingCount > 0 && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={onLoadMore}
            className="min-h-[44px] px-6 rounded-[8px] border border-border bg-card hover:bg-accent hover:border-[#0891b2]/50 text-sm font-semibold text-foreground inline-flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <span>Load More Procedures ({remainingCount} remaining)</span>
            <ChevronDown className="h-4 w-4 text-[#0891b2]" />
          </button>
        </div>
      )}
    </div>
  )
}
