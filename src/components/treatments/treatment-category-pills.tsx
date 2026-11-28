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
    <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
      {categories.map((cat) => {
        const isSelected = activeCategory === cat
        const count = getCategoryCount(cat)
        const iconPath = cat === 'All' ? null : getSpecialtyIconPath(cat)

        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={cn(
              'relative px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2',
              isSelected
                ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md scale-[1.02]'
                : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
            )}
          >
            {iconPath && (
              <img src={iconPath} alt="" className="h-4 w-4 object-contain shrink-0" />
            )}
            <span>{cat}</span>
            <span
              className={cn(
                'px-1.5 py-0.5 rounded-full text-[10px] font-mono',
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
