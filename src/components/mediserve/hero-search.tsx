'use client'

import { useState } from 'react'
import { Search, Heart, Building2, Stethoscope, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatProcedurePrice } from '@/lib/procedure-price'
import type { SearchResult } from '@/lib/types'

const tabs = [
  { id: 'procedure', label: 'Procedures & Surgeries', icon: Heart },
  { id: 'hospital', label: 'Accredited Hospitals', icon: Building2 },
  { id: 'doctor', label: 'Doctor Specialists', icon: Stethoscope },
] as const

const popularSearches = [
  'Cardiac Bypass',
  'Knee Replacement',
  'Liver Transplant',
  'Cancer Oncology',
  'Spine Surgery',
  'IVF Treatment',
]

interface HeroSearchProps {
  openModal: (prefill?: string) => void
}

export function HeroSearch({ openModal }: HeroSearchProps) {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]['id']>('procedure')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSearch = async (value: string) => {
    setQuery(value)
    if (value.trim().length < 2) {
      setResults([])
      setShowResults(false)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(value)}&type=${activeTab}`)
      if (res.ok) {
        const data = await res.json()
        setResults(data.results || [])
        setShowResults(true)
      }
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openModal(query.trim() || undefined)
  }

  return (
    <div className="bg-card border border-border rounded-3xl shadow-warm-card p-3 max-w-2xl text-left">
      {/* Category Tabs */}
      <div className="flex gap-1.5 p-1 bg-secondary rounded-2xl mb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              if (query.trim()) handleSearch(query)
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors',
              activeTab === tab.id
                ? 'bg-card text-primary shadow-subtle'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <tab.icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="sm:hidden">{tab.id === 'procedure' ? 'Procedures' : tab.id === 'hospital' ? 'Hospitals' : 'Doctors'}</span>
          </button>
        ))}
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => results.length > 0 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
              placeholder={`Search ${activeTab === 'procedure' ? 'surgeries (e.g. Knee Replacement, CABG)' : activeTab === 'hospital' ? 'hospitals (e.g. Apollo, Fortis, Max)' : 'specialist surgeons'}...`}
              className="pl-11 h-12 rounded-full border border-input bg-secondary/40 focus-visible:ring-2 focus-visible:ring-primary text-sm text-foreground placeholder:text-muted-foreground"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          <Button
            type="submit"
            className="h-12 px-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-coral transition-colors active:translate-y-[1px]"
          >
            Compare &amp; Quote
          </Button>
        </div>

        {/* Live Search Results Dropdown */}
        {showResults && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-card rounded-2xl shadow-warm-card border border-border overflow-hidden z-30 text-left">
            {results.map((r) => (
              <button
                key={r.id}
                type="button"
                onMouseDown={() => {
                  setQuery(r.name)
                  setShowResults(false)
                  openModal(r.name)
                }}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-secondary/60 transition-colors border-b border-border last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-accent flex items-center justify-center text-primary">
                    {activeTab === 'procedure' && <Heart className="h-4 w-4" />}
                    {activeTab === 'hospital' && <Building2 className="h-4 w-4" />}
                    {activeTab === 'doctor' && <Stethoscope className="h-4 w-4" />}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">{r.name}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {r.location || r.speciality || (r.hospital ? `at ${r.hospital}` : '')}
                      {r.startingPrice
                        ? ` · From ${formatProcedurePrice({ startingPrice: r.startingPrice, inrPrice: r.inrPrice, priceCurrency: r.priceCurrency }, 'INR')}`
                        : ''}
                    </div>
                  </div>
                </div>
                {r.rating && (
                  <div className="flex items-center gap-1 text-amber-700 dark:text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span className="text-xs font-mono font-semibold">{r.rating}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Quick Search Pills */}
      <div className="flex flex-wrap items-center gap-1.5 mt-3 px-1">
        <span className="text-[11px] text-muted-foreground font-medium mr-1">Frequent cases:</span>
        {popularSearches.map((s) => (
          <button
            key={s}
            onClick={() => {
              setQuery(s)
              handleSearch(s)
            }}
            className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-muted-foreground hover:bg-accent hover:text-primary border border-border transition-colors font-medium"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
