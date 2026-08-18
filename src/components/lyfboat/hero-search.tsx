'use client'

import { useState } from 'react'
import { Search, Heart, Building2, Stethoscope, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import type { SearchResult } from '@/lib/types'

const tabs = [
  { id: 'procedure', label: 'Procedure', icon: Heart },
  { id: 'hospital', label: 'Hospital', icon: Building2 },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
] as const

const popularSearches = [
  'Knee Replacement',
  'Heart Bypass',
  'Cancer Treatment',
  'Liver Transplant',
  'Robotic Surgery',
  'Free Doctor Opinion',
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
      const data = await res.json()
      let items: SearchResult[] = []
      if (activeTab === 'procedure') {
        items = (data.procedures || []).map((p: SearchResult & { startingPrice?: number }) => ({
          id: p.id,
          name: p.name,
          startingPrice: p.startingPrice,
        }))
      } else if (activeTab === 'hospital') {
        items = (data.hospitals || []).map((h: SearchResult & { location?: string; rating?: number }) => ({
          id: h.id,
          name: h.name,
          location: h.location,
          rating: h.rating,
        }))
      } else {
        items = (data.doctors || []).map((d: SearchResult & { speciality?: string; hospital?: string }) => ({
          id: d.id,
          name: d.name,
          speciality: d.speciality,
          hospital: d.hospital,
        }))
      }
      setResults(items.slice(0, 6))
      setShowResults(true)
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
    <div className="bg-[#FFFFFF] dark:bg-[#1F1B16] border border-[#EFECE6] dark:border-white/10 rounded-3xl shadow-warm-card p-3 max-w-3xl mx-auto text-left">
      {/* Tabs */}
      <div className="flex gap-1.5 p-1.5 bg-[#F2EFE9] dark:bg-black/30 rounded-2xl mb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              handleSearch(query)
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all',
              activeTab === tab.id
                ? 'bg-white dark:bg-[#1F1B16] text-[#E85D42] dark:text-[#EB5A3C] shadow-subtle'
                : 'text-[#6E675F] dark:text-[#A69E94] hover:text-[#1E1A14]'
            )}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A69E94]" />
            <Input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => results.length > 0 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
              placeholder={`Search ${activeTab === 'procedure' ? 'procedures (e.g. Knee Replacement)' : activeTab === 'hospital' ? 'hospitals (e.g. Apollo, Fortis)' : 'specialist doctors'}…`}
              className="pl-11 h-12 rounded-full border border-[#E4DFD7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 focus-visible:ring-2 focus-visible:ring-[#E85D42] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94]"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="h-4 w-4 border-2 border-[#E85D42] border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          <Button
            type="submit"
            className="h-12 px-8 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all"
          >
            Search
          </Button>
        </div>

        {/* Search results dropdown */}
        {showResults && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1F1B16] rounded-2xl shadow-warm-card border border-[#EFECE6] dark:border-white/10 overflow-hidden z-20 text-left">
            {results.map((r) => (
              <button
                key={r.id}
                type="button"
                onMouseDown={() => {
                  setQuery(r.name)
                  setShowResults(false)
                  openModal(r.name)
                }}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#FAF8F4] dark:hover:bg-white/5 transition-colors border-b border-[#EFECE6] dark:border-white/10 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42]">
                    {activeTab === 'procedure' && <Heart className="h-4 w-4" />}
                    {activeTab === 'hospital' && <Building2 className="h-4 w-4" />}
                    {activeTab === 'doctor' && <Stethoscope className="h-4 w-4" />}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">{r.name}</div>
                    <div className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
                      {r.location || r.speciality || (r.hospital ? `at ${r.hospital}` : '')}
                      {r.startingPrice && ` · From ${formatPrice(r.startingPrice, 'INR')}`}
                    </div>
                  </div>
                </div>
                {r.rating && (
                  <div className="flex items-center gap-1 text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    <span className="text-xs font-mono font-semibold">{r.rating}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Popular searches */}
      <div className="flex flex-wrap items-center gap-2 mt-3 px-1">
        <span className="text-[11px] text-[#6E675F] dark:text-[#A69E94] font-medium">Quick options:</span>
        {popularSearches.map((s) => (
          <button
            key={s}
            onClick={() => {
              setQuery(s)
              handleSearch(s)
            }}
            className="text-[11px] px-3 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#FFF5F2] hover:text-[#E85D42] border border-transparent hover:border-[#E85D42]/20 transition-all font-medium"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
