import React from 'react'
import { RefreshCw } from 'lucide-react'
import { TreatmentCategoryPills } from './treatment-category-pills'
import { TreatmentGrid } from './treatment-grid'
import { Procedure } from './treatment-card'
import type { CurrencyCode } from '@/lib/utils'

interface TreatmentCatalogSectionProps {
  categories: string[]
  activeCategory: string
  onSelectCategory: (cat: string) => void
  procedures: Procedure[]
  filteredProcedures: Procedure[]
  loading: boolean
  currency: CurrencyCode
  onResetFilters: () => void
  onOpenDetails: (name: string) => void
}

export function TreatmentCatalogSection({
  categories,
  activeCategory,
  onSelectCategory,
  procedures,
  filteredProcedures,
  loading,
  currency,
  onResetFilters,
  onOpenDetails,
}: TreatmentCatalogSectionProps) {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
        <TreatmentCategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          getCategoryCount={(cat) =>
            cat === 'All'
              ? procedures.length
              : procedures.filter((p) => p.category.toLowerCase().includes(cat.toLowerCase())).length
          }
        />

        {loading ? (
          <div className="py-20 text-center text-xs text-muted-foreground space-y-3">
            <RefreshCw className="h-7 w-7 animate-spin mx-auto text-primary" />
            <div className="font-mono uppercase tracking-wider text-[11px]">Loading clinical procedures catalog...</div>
          </div>
        ) : (
          <TreatmentGrid
            procedures={filteredProcedures}
            currency={currency}
            onResetFilters={onResetFilters}
            onOpenDetails={onOpenDetails}
          />
        )}
      </div>
    </section>
  )
}
