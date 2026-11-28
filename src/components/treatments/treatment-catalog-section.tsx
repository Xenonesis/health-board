import React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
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
  visibleCount: number
  onLoadMore: () => void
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
  visibleCount,
  onLoadMore,
  loading,
  currency,
  onResetFilters,
  onOpenDetails,
}: TreatmentCatalogSectionProps) {
  const visibleProcedures = filteredProcedures.slice(0, visibleCount)
  const remainingCount = Math.max(0, filteredProcedures.length - visibleCount)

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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading clinical procedures">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="p-6 rounded-[10px] border border-border/80 bg-card space-y-4">
                <div className="flex items-start justify-between">
                  <Skeleton className="h-11 w-11 rounded-[8px]" />
                  <Skeleton className="h-6 w-24 rounded-[4px]" />
                </div>
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-28 w-full rounded-[8px]" />
                <div className="flex gap-2 pt-2">
                  <Skeleton className="h-11 flex-1 rounded-[6px]" />
                  <Skeleton className="h-11 w-20 rounded-[6px]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <TreatmentGrid
            procedures={visibleProcedures}
            totalCount={filteredProcedures.length}
            remainingCount={remainingCount}
            onLoadMore={onLoadMore}
            currency={currency}
            onResetFilters={onResetFilters}
            onOpenDetails={onOpenDetails}
          />
        )}
      </div>
    </section>
  )
}
