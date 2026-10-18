import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity } from 'lucide-react'
import { TreatmentCard, Procedure } from './treatment-card'
import type { CurrencyCode } from '@/lib/utils'

interface TreatmentGridProps {
  procedures: Procedure[]
  currency: CurrencyCode
  onResetFilters: () => void
  onOpenDetails: (procedureName: string) => void
}

export function TreatmentGrid({
  procedures,
  currency,
  onResetFilters,
  onOpenDetails,
}: TreatmentGridProps) {
  if (procedures.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
      >
        <Activity className="h-10 w-10 mx-auto text-muted-foreground/50" />
        <p className="text-sm font-medium text-foreground">No medical procedures found matching your query.</p>
        <p className="text-xs text-muted-foreground">Try clearing your search query or choosing another treatment department.</p>
        <button
          onClick={onResetFilters}
          className="h-9 px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </motion.div>
    )
  }

  return (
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
  )
}
