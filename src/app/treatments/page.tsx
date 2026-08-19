'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
  Circle,
  Search,
  Clock,
  MapPin,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  DollarSign,
  IndianRupee,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { useCurrencyStore } from '@/lib/currency-store'
import { useQuoteStore } from '@/lib/quote-store'
import { formatPrice } from '@/lib/utils'

interface Procedure {
  id: string
  name: string
  category: string
  description: string
  image: string
  icon: string
  startingPrice: number
  inrPrice?: number
  destinations: string[]
  duration: string
}

const iconMap: Record<string, typeof Heart> = {
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
  Circle,
}

const categories = [
  'All',
  'Cardiology',
  'Orthopedics',
  'Oncology',
  'Transplants',
  'Neurology',
  'Bariatric Surgery',
]

export default function TreatmentsPage() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const { currency } = useCurrencyStore()
  const { openModal } = useQuoteStore()

  useEffect(() => {
    fetch('/api/procedures')
      .then((r) => r.json())
      .then((data) => {
        const procs = (data.procedures || []).map((p: any) => ({
          ...p,
          destinations: Array.isArray(p.destinations)
            ? p.destinations
            : JSON.parse(p.destinations || '[]'),
        }))
        setProcedures(procs)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = procedures.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    const matchesCat = activeCategory === 'All' || p.category.toLowerCase().includes(activeCategory.toLowerCase())
    return matchesSearch && matchesCat
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Header Hero */}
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

            {/* Quick Search */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search surgery, organ transplant, procedure..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Body */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-xs'
                      : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Procedures Grid */}
            {loading ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-2">
                <RefreshCw className="h-6 w-6 animate-spin mx-auto text-foreground" />
                <div>Loading live treatments from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-3">
                <p>No medical procedures found matching your query.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setActiveCategory('All')
                  }}
                  className="h-8 px-4 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((proc) => {
                  const Icon = iconMap[proc.icon] || Heart
                  return (
                    <div
                      key={proc.id}
                      className="p-6 rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-start justify-between mb-4">
                          <div className="h-10 w-10 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-muted text-foreground font-mono text-[10px] font-medium border border-border">
                            <ShieldCheck className="h-3 w-3 text-foreground" />
                            <span>NABH Certified</span>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          {proc.category}
                        </span>
                        <h3 className="text-base font-semibold text-foreground mt-0.5 mb-2">
                          {proc.name}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-6 leading-relaxed">
                          {proc.description}
                        </p>

                        {/* Specs */}
                        <div className="space-y-2 mb-6 p-3.5 rounded-[4px] bg-muted/40 border border-border text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground flex items-center gap-1.5">
                              {currency === 'USD' ? (
                                <DollarSign className="h-3.5 w-3.5 text-foreground" />
                              ) : (
                                <IndianRupee className="h-3.5 w-3.5 text-foreground" />
                              )}
                              <span>Starting Estimate</span>
                            </span>
                            <span className="font-mono font-semibold text-foreground">
                              {formatPrice(proc.startingPrice, currency)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>Hospital Stay</span>
                            </span>
                            <span className="font-medium text-foreground font-mono">
                              {proc.duration}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                              <span>Hubs</span>
                            </span>
                            <span className="font-medium text-foreground truncate max-w-[150px]">
                              {Array.isArray(proc.destinations) ? proc.destinations.join(', ') : 'India'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-border">
                        <Link
                          href={`/medical-inquiry?treatment=${encodeURIComponent(proc.name)}`}
                          className="flex-1 h-9 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Get Free Quote</span>
                        </Link>
                        <button
                          onClick={() => openModal(proc.name)}
                          className="h-9 px-3 rounded-[4px] bg-background hover:bg-accent text-foreground border border-border text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
                          title="View Price Breakdown"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
