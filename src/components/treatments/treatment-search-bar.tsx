import React from 'react'
import { Search, X } from 'lucide-react'

interface TreatmentSearchBarProps {
  value: string
  onChange: (value: string) => void
  onReset?: () => void
  resultsCount?: number
  placeholder?: string
}

export function TreatmentSearchBar({
  value,
  onChange,
  onReset,
  resultsCount,
  placeholder = 'Search surgery, organ transplant, procedure...',
}: TreatmentSearchBarProps) {
  return (
    <div className="pt-4 max-w-xl mx-auto space-y-2">
      <div className="relative">
        <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-11 pl-10 pr-10 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
        />
        {value && onReset && (
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {typeof resultsCount === 'number' && (
        <div className="text-right text-[11px] font-mono text-muted-foreground">
          {resultsCount} {resultsCount === 1 ? 'procedure' : 'procedures'} found
        </div>
      )}
    </div>
  )
}
