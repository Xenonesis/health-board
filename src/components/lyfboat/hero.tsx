'use client'

import { useState } from 'react'
import { Search, Stethoscope, Building2, Heart, ShieldCheck, Clock, Headphones, Zap, Star, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useQuoteStore } from '@/lib/quote-store'
import { AnimatedCounter } from '@/components/lyfboat/animated-counter'
import { cn, formatPrice } from '@/lib/utils'

const tabs = [
  { id: 'procedure', label: 'Procedure', icon: Heart },
  { id: 'hospital', label: 'Hospital', icon: Building2 },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
] as const

const popularSearches = ['Knee Replacement', 'Heart Bypass', 'Cancer Treatment', 'Liver Transplant', 'Hair Transplant', 'Second Opinion', 'Affordable Surgery']

const trustBadges = [
  { icon: ShieldCheck, label: 'NABH & JCI accredited hospitals' },
  { icon: Clock, label: '24/7 support (हिन्दी & English)' },
  { icon: Headphones, label: 'Free expert medical opinions' },
  { icon: Zap, label: 'EMI options & affordable treatment' },
]

interface SearchResult {
  id: string
  name: string
  location?: string
  speciality?: string
  hospital?: string
  startingPrice?: number
  rating?: number
}

export function Hero() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]['id']>('procedure')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const { openModal } = useQuoteStore()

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
    if (query.trim()) {
      openModal(query)
    } else {
      openModal()
    }
  }

  return (
    <section className="relative overflow-hidden bg-mesh text-white">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-sky-900/70 to-sky-700/60" />

      {/* Decorative shapes */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-300/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-purple-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      {/* Gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-sky-500/5 via-cyan-400/5 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6 animate-pulse-ring">
            <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
            <span>World&apos;s Most Trusted Medical Advisory & Discount Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-balance mb-4">
            Find & Compare{' '}
            <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-white bg-clip-text text-transparent">
              Top
            </span>{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-transparent">
              Hospitals
            </span>{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-cyan-200 via-emerald-200 to-teal-200 bg-clip-text text-transparent">
                in India &amp; Worldwide
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400/50 via-emerald-400/50 to-teal-400/50 rounded-full blur-sm" />
            </span>
          </h1>
          <p className="text-base lg:text-lg text-sky-100/90 max-w-2xl mx-auto mb-8 text-balance">
            Compare India's top hospitals & global accredited hospitals. Get expert opinions,
            price comparisons in ₹, teleconsultation and 24/7 patient assistance — all in one place.
          </p>

          {/* Search card */}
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

          {/* Trust badges */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10 max-w-4xl mx-auto">
            {trustBadges.map((badge, idx) => (
              <div
                key={badge.label}
                className="flex flex-col items-center gap-2 p-3 rounded-xl glass hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] relative group"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <badge.icon className="h-6 w-6 text-cyan-300 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-center text-sky-50 font-medium leading-tight relative z-10">{badge.label}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-center">
            <div className="group">
              <div className="text-3xl lg:text-4xl font-bold text-white flex items-center gap-1.5 justify-center bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                <TrendingUp className="h-6 w-6 text-cyan-300" />
                <AnimatedCounter end={150} suffix="+" />
              </div>
              <div className="text-xs text-sky-200 mt-1 group-hover:text-cyan-200 transition-colors">Accredited Hospitals</div>
            </div>
            <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
            <div className="group">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-200 to-white bg-clip-text text-transparent">
                <AnimatedCounter end={50} suffix="K+" />
              </div>
              <div className="text-xs text-sky-200 mt-1 group-hover:text-emerald-200 transition-colors">Patients Served</div>
            </div>
            <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
            <div className="group">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
                <AnimatedCounter end={100} suffix="+" />
              </div>
              <div className="text-xs text-sky-200 mt-1 group-hover:text-amber-200 transition-colors">Countries</div>
            </div>
            <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
            <div className="group">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-200 to-white bg-clip-text text-transparent">24/7</div>
              <div className="text-xs text-sky-200 mt-1 group-hover:text-purple-200 transition-colors">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,50 1440,40 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
