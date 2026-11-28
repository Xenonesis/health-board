import React from 'react'
import { cn } from '@/lib/utils'
import { getSpecialtyIconPath } from '@/lib/specialty-icons'

interface TreatmentCategoryPillsProps {
  categories: string[]
  activeCategory: string
  onSelectCategory: (category: string) => void
  getCategoryCount: (category: string) => number
}

export function TreatmentCategoryPills({
  categories,
  activeCategory,
  onSelectCategory,
  getCategoryCount,
}: TreatmentCategoryPillsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-3 border-b border-border no-scrollbar">
      {categories.map((cat) => {
        const isSelected = activeCategory === cat
        const count = getCategoryCount(cat)
        const iconPath = cat === 'All' ? null : getSpecialtyIconPath(cat)

        return (
          <button
            type="button"
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={cn(
              'relative min-h-[44px] px-4 py-2 rounded-[8px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]',
              isSelected
                ? 'bg-[#0891b2] text-white border-[#0891b2] font-semibold shadow-sm'
                : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
            )}
          >
            {iconPath && (
              <img src={iconPath} alt="" aria-hidden="true" className="h-4 w-4 object-contain shrink-0" />
            )}
            <span>{cat}</span>
            <span
              className={cn(
                'px-1.5 py-0.5 rounded-full text-[11px] font-mono',
                isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
