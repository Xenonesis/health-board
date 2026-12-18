'use client'

import React, { useState, useEffect, useRef, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  Building2,
  User,
  Stethoscope,
  ArrowRight,
  Clock,
  Sparkles,
  Command,
  X,
  FileText,
  Calculator,
  Phone,
  ShieldCheck,
  Flame,
  CornerDownLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatProcedurePrice } from '@/lib/procedure-price'

interface ProcedureResult {
  id: string
  name: string
  category: string
  startingPrice: number
  inrPrice?: number | null
  priceCurrency?: string | null
  duration?: string
  description?: string
}

interface HospitalResult {
  id: string
  name: string
  location: string
  country: string
  accreditations?: string
  totalBeds?: number
  image?: string
}

interface DoctorResult {
  id: string
  name: string
  speciality: string
  hospital: string
  experience?: number
  image?: string
}

interface QuickPage {
  title: string
  description: string
  href: string
  icon: React.ElementType
  category: string
}

const QUICK_PAGES: QuickPage[] = [
  {
    title: 'Free Surgeon Opinion & Quotes',
    description: 'Submit medical records for itemized hospital quotes',
    href: '/medical-inquiry',
    icon: Stethoscope,
    category: 'Intake',
  },
  {
    title: 'Treatment Cost Calculator',
    description: 'Calculate surgery, stay & travel budget in USD/INR',
    href: '/cost-calculator',
    icon: Calculator,
    category: 'Tools',
  },
  {
    title: 'Accredited Hospitals Directory',
    description: 'Explore JCI & NABH tertiary partner hospitals in India',
    href: '/hospitals',
    icon: Building2,
    category: 'Directory',
  },
  {
    title: 'Specialist Doctors & Surgeons',
    description: 'Consult with board-certified department chairs',
    href: '/doctors',
    icon: User,
    category: 'Directory',
  },
  {
    title: 'Medical Surgeries & Treatments',
    description: 'Explore 55+ clinical procedures and transparent package rates',
    href: '/treatments',
    icon: FileText,
    category: 'Directory',
  },
  {
    title: '24/7 Medical Desk & Helpdesk',
    description: 'Direct WhatsApp and hotline support with care managers',
    href: '/contact',
    icon: Phone,
    category: 'Support',
  },
]

const TRENDING_SEARCHES = [
  'Cardiac Bypass (CABG)',
  'Knee Replacement',
  'Liver Transplant',
  'CyberKnife Radiation',
  'Medanta The Medicity',
  'Dr. Naresh Trehan',
]

const STORAGE_KEY = 'msi_recent_searches_v1'

export function GlobalCommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | 'procedures' | 'hospitals' | 'doctors' | 'pages'>('all')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  
  const [procedures, setProcedures] = useState<ProcedureResult[]>([])
  const [hospitals, setHospitals] = useState<HospitalResult[]>([])
  const [doctors, setDoctors] = useState<DoctorResult[]>([])
  const [loading, setLoading] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [retryTick, setRetryTick] = useState(0)
  const [, startTransition] = useTransition()
  
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // 1. Global Keyboard listener (Cmd+K / Ctrl+K / Custom event)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      }
      // Pressing "/" when not in an input
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault()
        setIsOpen(true)
      }
      // Escape to close
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault()
        setIsOpen(false)
      }
    }

    const handleCustomOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ query?: string } | undefined>).detail
      const prefill = detail?.query?.trim()
      if (prefill) setQuery(prefill)
      setIsOpen(true)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-command-palette', handleCustomOpen)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-command-palette', handleCustomOpen)
    }
  }, [isOpen])

  // 2. Load recent searches on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setRecentSearches(JSON.parse(saved).slice(0, 6))
      }
    } catch {
      // ignore
    }
  }, [])

  // 3. Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 50)
    } else {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  // 4. Fetch search results debounced
  useEffect(() => {
    if (!query.trim()) {
      setProcedures([])
      setHospitals([])
      setDoctors([])
      setSearchError(false)
      setLoading(false)
      return
    }

    setLoading(true)
    const timeoutId = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`)
        .then((res) => {
          if (!res.ok) throw new Error(`Search failed with ${res.status}`)
          return res.json()
        })
        .then((data) => {
          startTransition(() => {
            setProcedures(data.procedures || [])
            setHospitals(data.hospitals || [])
            setDoctors(data.doctors || [])
            setSearchError(false)
            setLoading(false)
            setSelectedIndex(0)
          })
        })
        .catch(() => {
          setProcedures([])
          setHospitals([])
          setDoctors([])
          setSearchError(true)
          setLoading(false)
        })
    }, 180)

    return () => clearTimeout(timeoutId)
  }, [query, retryTick])

  // Helper to save recent searches
  const addRecentSearch = (text: string) => {
    try {
      const updated = [text, ...recentSearches.filter((s) => s !== text)].slice(0, 6)
      setRecentSearches(updated)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // ignore
    }
  }

  const removeRecentSearch = (e: React.MouseEvent, text: string) => {
    e.stopPropagation()
    try {
      const updated = recentSearches.filter((s) => s !== text)
      setRecentSearches(updated)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // ignore
    }
  }

  // Filter items according to active tab
  const filteredProcedures = activeTab === 'all' || activeTab === 'procedures' ? procedures : []
  const filteredHospitals = activeTab === 'all' || activeTab === 'hospitals' ? hospitals : []
  const filteredDoctors = activeTab === 'all' || activeTab === 'doctors' ? doctors : []
  const filteredPages =
    activeTab === 'all' || activeTab === 'pages'
      ? QUICK_PAGES.filter((p) =>
          query
            ? p.title.toLowerCase().includes(query.toLowerCase()) ||
              p.description.toLowerCase().includes(query.toLowerCase())
            : true
        )
      : []

  // Flattened actionable list for keyboard navigation
  type ActionItem =
    | { type: 'procedure'; data: ProcedureResult }
    | { type: 'hospital'; data: HospitalResult }
    | { type: 'doctor'; data: DoctorResult }
    | { type: 'page'; data: QuickPage }

  const combinedItems: ActionItem[] = [
    ...filteredProcedures.map((p) => ({ type: 'procedure' as const, data: p })),
    ...filteredHospitals.map((h) => ({ type: 'hospital' as const, data: h })),
    ...filteredDoctors.map((d) => ({ type: 'doctor' as const, data: d })),
    ...filteredPages.map((p) => ({ type: 'page' as const, data: p })),
  ]

  const tabCounts: Record<string, number> = {
    all: procedures.length + hospitals.length + doctors.length + filteredPages.length,
    procedures: procedures.length,
    hospitals: hospitals.length,
    doctors: doctors.length,
    pages: filteredPages.length,
  }

  const handleSelect = (item: ActionItem) => {
    if (item.type === 'procedure') {
      addRecentSearch(item.data.name)
      router.push(`/treatments?q=${encodeURIComponent(item.data.name)}`)
    } else if (item.type === 'hospital') {
      addRecentSearch(item.data.name)
      router.push(`/hospitals/${item.data.id}`)
    } else if (item.type === 'doctor') {
      addRecentSearch(item.data.name)
      router.push(`/doctors/${item.data.id}`)
    } else if (item.type === 'page') {
      addRecentSearch(item.data.title)
      router.push(item.data.href)
    }
    setIsOpen(false)
  }

  // Handle keyboard navigation in list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (combinedItems.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % combinedItems.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + combinedItems.length) % combinedItems.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (combinedItems[selectedIndex]) {
        handleSelect(combinedItems[selectedIndex])
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-2xl bg-card border border-border/90 rounded-[14px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Top Accent Gradient Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#0084d1] via-emerald-500 to-[#0084d1] shrink-0" />

        {/* Search Header Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-border/80 gap-3 bg-muted/20">
          <Search className="h-5 w-5 text-primary shrink-0 animate-pulse" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search surgeries, specialists, hospitals, or city..."
            className="flex-1 bg-transparent text-sm sm:text-base text-foreground placeholder:text-muted-foreground outline-none font-medium"
          />
          {loading && (
            <div className="h-4 w-4 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
          )}
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[11px] font-mono text-muted-foreground bg-muted border border-border rounded-[4px]">
            ESC
          </kbd>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-1.5 px-4 py-2 border-b border-border/60 bg-muted/10 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Results' },
            { id: 'procedures', label: 'Surgeries & Treatments' },
            { id: 'hospitals', label: 'Hospitals' },
            { id: 'doctors', label: 'Specialists' },
            { id: 'pages', label: 'Quick Navigation' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as typeof activeTab)
                setSelectedIndex(0)
              }}
              className={cn(
                'px-2.5 py-1 rounded-[6px] text-xs font-medium whitespace-nowrap transition-all duration-150',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              {tab.label}
              {query && tabCounts[tab.id] > 0 && (
                <span
                  className={cn(
                    'ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono',
                    activeTab === tab.id
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {tabCounts[tab.id]}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Body Content Area */}
        <div ref={listRef} className="overflow-y-auto max-h-[55vh] p-2 space-y-4">
          {/* Query is Empty: Show Recent + Trending + Quick Nav on the General tab */}
          {!query && (activeTab === 'all' || activeTab === 'pages') && (
            <div className="p-2 space-y-5">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      Recent Inquiries
                    </span>
                    <button
                      onClick={() => {
                        setRecentSearches([])
                        localStorage.removeItem(STORAGE_KEY)
                      }}
                      className="text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-1">
                    {recentSearches.map((item) => (
                      <span
                        key={item}
                        onClick={() => setQuery(item)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted/60 hover:bg-primary/15 text-foreground hover:text-primary border border-border cursor-pointer transition-all duration-150 group"
                      >
                        {item}
                        <X
                          className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors"
                          onClick={(e) => removeRecentSearch(e, item)}
                        />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Trending Searches */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
                  <Flame className="h-3.5 w-3.5 text-amber-500" />
                  Trending Medical Procedures
                </div>
                <div className="flex flex-wrap gap-1.5 px-1">
                  {TRENDING_SEARCHES.map((item) => (
                    <button
                      key={item}
                      onClick={() => setQuery(item)}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80 transition-all duration-150 flex items-center gap-1"
                    >
                      <Sparkles className="h-3 w-3 text-emerald-500" />
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Pages */}
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
                  Quick Concierge Links
                </div>
                <div className="grid sm:grid-cols-2 gap-1.5">
                  {QUICK_PAGES.map((p, idx) => {
                    const Icon = p.icon
                    const isSelected = selectedIndex === idx
                    return (
                      <div
                        key={p.href}
                        onClick={() => handleSelect({ type: 'page', data: p })}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={cn(
                          'p-2.5 rounded-[8px] border transition-all duration-150 cursor-pointer flex items-center gap-3',
                          isSelected
                            ? 'bg-primary/10 border-primary/40 shadow-xs translate-x-0.5'
                            : 'bg-card border-border/70 hover:bg-muted/40'
                        )}
                      >
                        <div className="h-8 w-8 rounded-[6px] bg-primary/15 text-primary flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-foreground truncate">{p.title}</div>
                          <div className="text-[11px] text-muted-foreground truncate">{p.description}</div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100" />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Typed-Category Tab with no query yet */}
          {!query && activeTab !== 'all' && activeTab !== 'pages' && (
            <div className="py-10 px-4 text-center space-y-3">
              <div className="mx-auto h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                {activeTab === 'doctors' ? (
                  <User className="h-5 w-5" />
                ) : activeTab === 'hospitals' ? (
                  <Building2 className="h-5 w-5" />
                ) : (
                  <Stethoscope className="h-5 w-5" />
                )}
              </div>
              <div className="text-sm font-bold text-foreground">
                {activeTab === 'doctors'
                  ? 'Search specialists by name, speciality or hospital'
                  : activeTab === 'hospitals'
                    ? 'Search hospitals by name, city or speciality'
                    : 'Search surgeries and treatments by name or department'}
              </div>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Start typing in the search box above — matches update as you type.
              </p>
              <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                {(activeTab === 'doctors'
                  ? ['Dr. Naresh Trehan', 'Cardiology', 'Medanta']
                  : activeTab === 'hospitals'
                    ? ['Medanta', 'Apollo', 'Cardiology']
                    : ['Knee Replacement', 'CABG', 'Transplant']
                ).map((example) => (
                  <button
                    key={example}
                    onClick={() => setQuery(example)}
                    className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80 transition-all duration-150"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          {query && combinedItems.length > 0 && (
            <div className="space-y-1">
              {combinedItems.map((item, idx) => {
                const isSelected = selectedIndex === idx

                if (item.type === 'procedure') {
                  const p = item.data
                  return (
                    <div
                      key={`proc-${p.id}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={cn(
                        'px-3 py-2.5 rounded-[8px] border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3',
                        isSelected
                          ? 'bg-primary/10 border-primary/40 shadow-xs'
                          : 'bg-card border-transparent hover:bg-muted/40 hover:border-border/60'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded-[6px] bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                          <Stethoscope className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-foreground truncate flex items-center gap-2">
                            {p.name}
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-muted text-muted-foreground uppercase font-semibold">
                              {p.category}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            Stay: {p.duration || '3-5 Days'} in an accredited Indian hospital
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold text-primary font-mono">
                          from {formatProcedurePrice(p, 'USD')}
                        </div>
                        <div className="text-[10px] text-muted-foreground font-mono">
                          {formatProcedurePrice(p, 'INR')}
                        </div>
                      </div>
                    </div>
                  )
                }

                if (item.type === 'hospital') {
                  const h = item.data
                  return (
                    <div
                      key={`hosp-${h.id}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={cn(
                        'px-3 py-2.5 rounded-[8px] border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3',
                        isSelected
                          ? 'bg-primary/10 border-primary/40 shadow-xs'
                          : 'bg-card border-transparent hover:bg-muted/40 hover:border-border/60'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded-[6px] bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0">
                          <Building2 className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-foreground truncate flex items-center gap-2">
                            {h.name}
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                              <ShieldCheck className="h-3 w-3" />
                              JCI / NABH
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            {h.location}, {h.country || 'India'} {h.totalBeds ? `• ${h.totalBeds}+ Beds` : ''}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </div>
                  )
                }

                if (item.type === 'doctor') {
                  const d = item.data
                  return (
                    <div
                      key={`doc-${d.id}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={cn(
                        'px-3 py-2.5 rounded-[8px] border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3',
                        isSelected
                          ? 'bg-primary/10 border-primary/40 shadow-xs'
                          : 'bg-card border-transparent hover:bg-muted/40 hover:border-border/60'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded-full bg-violet-500/15 text-violet-500 flex items-center justify-center shrink-0 font-bold text-xs">
                          {d.image ? (
                            <img src={d.image} alt={d.name} className="h-full w-full rounded-full object-cover" />
                          ) : (
                            d.name.charAt(0)
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                            {d.name}
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            {d.speciality} • {d.hospital} {d.experience ? `(${d.experience}+ Yrs Exp)` : ''}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-primary hover:underline shrink-0">
                        View Dossier →
                      </span>
                    </div>
                  )
                }

                if (item.type === 'page') {
                  const p = item.data
                  const Icon = p.icon
                  return (
                    <div
                      key={`page-${p.href}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={cn(
                        'px-3 py-2.5 rounded-[8px] border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3',
                        isSelected
                          ? 'bg-primary/10 border-primary/40 shadow-xs'
                          : 'bg-card border-transparent hover:bg-muted/40 hover:border-border/60'
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded-[6px] bg-primary/15 text-primary flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                            {p.title}
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            {p.description}
                          </div>
                        </div>
                      </div>
                      <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    </div>
                  )
                }

                return null
              })}
            </div>
          )}

          {/* Search Request Failed */}
          {query && !loading && searchError && (
            <div className="py-12 text-center space-y-2">
              <Search className="h-8 w-8 text-muted-foreground mx-auto opacity-50" />
              <div className="text-sm font-bold text-foreground">Search is temporarily unavailable</div>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Check your connection and try again, or reach our medical desk on WhatsApp.
              </p>
              <button
                onClick={() => setRetryTick((tick) => tick + 1)}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-primary-foreground text-xs font-semibold shadow-sm hover:brightness-110 transition-all"
              >
                Retry Search <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* No Results Found */}
          {query && !loading && !searchError && combinedItems.length === 0 && (
            <div className="py-12 text-center space-y-2">
              <Search className="h-8 w-8 text-muted-foreground mx-auto opacity-50" />
              <div className="text-sm font-bold text-foreground">No matches found for &quot;{query}&quot;</div>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Need a specific doctor or custom surgical quote? Contact our international medical desk directly on WhatsApp.
              </p>
              <button
                onClick={() => {
                  setIsOpen(false)
                  router.push('/medical-inquiry')
                }}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-primary-foreground text-xs font-semibold shadow-sm hover:brightness-110 transition-all"
              >
                Request Free Case Review <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2.5 border-t border-border/80 bg-muted/20 flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border font-mono text-[10px]">↵</kbd>
              Select
            </span>
          </div>
          <div className="flex items-center gap-1 font-medium">
            <Command className="h-3 w-3 text-primary" />
            <span>Mediserve Global Search</span>
          </div>
        </div>
      </div>
    </div>
  )
}
