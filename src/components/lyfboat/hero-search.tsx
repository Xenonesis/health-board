'use client'

import { useState } from 'react'
import { Search, Heart, Building2, Stethoscope, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'
import { cn, formatPrice } from '@/lib/utils'
import type { SearchResult } from '@/lib/types'

const tabs = [
  { id: 'procedure', label: 'Procedure', icon: Heart },
  { id: 'hospital', label: 'Hospital', icon: Building2 },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
] as const

const popularSearches = ['Knee Replacement', 'Heart Bypass', 'Cancer Treatment', 'Liver Transplant', 'Hair Transplant', 'Second Opinion', 'Affordable Surgery']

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
      if (activeTab === 'procedure') items = (data.procedures || []).map((p: SearchResult & { startingPrice?: number }) => ({ id: p.id, name: p.name, startingPrice: p.startingPrice }))
      else if (activeTab === 'hospital') items = (data.hospitals || []).map((h: SearchResult & { location?: string; rating?: number }) => ({ id: h.id, name: h.name, location: h.location, rating: h.rating }))
      else items = (data.doctors || []).map((d: SearchResult & { speciality?: string; hospital?: string }) => ({ id: d.id, name: d.name, speciality: d.speciality, hospital: d.hospital }))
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
    <div className="bg-white dark:bg-slate-800 dark:border dark:border-slate-700 rounded-2xl shadow-2xl p-2 max-w-3xl mx-auto">
      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl mb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              handleSearch(query)
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all',
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 dark:text-slate-500" />
            <Input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => results.length > 0 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 200)}
              placeholder={`Search for a ${activeTab}...`}
              className="pl-12 h-12 border-0 bg-slate-50 dark:bg-slate-900 focus-visible:ring-2 focus-visible:ring-sky-400 text-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="h-4 w-4 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          <Button
            type="submit"
            className="h-12 px-8 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold shadow-medical"
          >
            Search
          </Button>
        </div>

        {/* Search results dropdown */}
        {showResults && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-20 text-left">
            {results.map((r) => (
              <button
                key={r.id}
                type="button"
                onMouseDown={() => {
                  setQuery(r.name)
                  setShowResults(false)
                  openModal(r.name)
                }}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors border-b border-slate-50 dark:border-slate-700 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-100 dark:bg-sky-950/50 flex items-center justify-center">
                    {activeTab === 'procedure' && <Heart className="h-4 w-4 text-sky-600" />}
                    {activeTab === 'hospital' && <Building2 className="h-4 w-4 text-sky-600" />}
                    {activeTab === 'doctor' && <Stethoscope className="h-4 w-4 text-sky-600" />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{r.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {r.location || r.speciality || (r.hospital ? `at ${r.hospital}` : '')}
                      {r.startingPrice && ` · From ${formatPrice(r.startingPrice, 'INR')}`}
                    </div>
                  </div>
                </div>
                {r.rating && (
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span className="text-xs font-semibold">{r.rating}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Popular searches */}
      <div className="flex flex-wrap items-center gap-2 mt-3 px-2">
        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Popular:</span>
        {popularSearches.map((s) => (
          <button
            key={s}
            onClick={() => { setQuery(s); handleSearch(s) }}
            className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-100 dark:hover:bg-sky-950/50 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
