import React from 'react'
import { Activity } from 'lucide-react'
import { TreatmentSearchBar } from './treatment-search-bar'

interface TreatmentHeroProps {
  currency: string
  search: string
  onSearchChange: (query: string) => void
  onResetSearch: () => void
  resultsCount?: number
}

export function TreatmentHero({
  currency,
  search,
  onSearchChange,
  onResetSearch,
  resultsCount,
}: TreatmentHeroProps) {
  return (
    <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
          <Activity className="h-3.5 w-3.5 text-foreground" />
          <span>150+ ACCREDITED CLINICAL TREATMENTS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
          Specialized Medical Treatments &amp; Surgeries in India
        </h1>
        <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
          Compare baseline package estimates in {currency === 'USD' ? 'USD ($)' : 'INR (₹)'}, verified hospital stay timelines, and top surgical hubs across accredited Indian institutions.
        </p>
        <TreatmentSearchBar
          value={search}
          onChange={onSearchChange}
          onReset={onResetSearch}
          resultsCount={resultsCount}
        />
      </div>
    </section>
  )
}
