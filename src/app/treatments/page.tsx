'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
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
  Sparkles,
  Award,
  CheckCircle2,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { cn } from '@/lib/utils'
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
        const procs = (data.procedures || []).map((p: Procedure & { destinations: string | string[] }) => ({
          ...p,
          destinations: Array.isArray(p.destinations)
            ? p.destinations
            : JSON.parse((p.destinations as string) || '[]'),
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
            {/* Category Filter Pills with Active Glow & Count Badges */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat
                const count = cat === 'All'
                  ? procedures.length
                  : procedures.filter((p) => p.category.toLowerCase().includes(cat.toLowerCase())).length

                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      'relative px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md scale-[1.02]'
                        : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
                    )}
                  >
                    <span>{cat}</span>
                    <span className={cn(
                      'px-1.5 py-0.5 rounded-full text-[10px] font-mono',
                      isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    )}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Procedures Grid with Stagger Entrance */}
            {loading ? (
              <div className="py-20 text-center text-xs text-muted-foreground space-y-3">
                <RefreshCw className="h-7 w-7 animate-spin mx-auto text-primary" />
                <div className="font-mono uppercase tracking-wider text-[11px]">Loading clinical procedures catalog...</div>
              </div>
            ) : filtered.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
              >
                <Activity className="h-10 w-10 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium text-foreground">No medical procedures found matching your query.</p>
                <p className="text-xs text-muted-foreground">Try clearing your search query or choosing another treatment department.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setActiveCategory('All')
                  }}
                  className="h-9 px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div 
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((proc, index) => {
                    const Icon = iconMap[proc.icon] || Heart
                    return (
                      <motion.div
                        key={proc.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                        className="group p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                      >
                        {/* Top Accent Gradient on Hover */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div className="h-11 w-11 rounded-[8px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-xs">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-semibold border border-emerald-500/25">
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>NABH / JCI</span>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                            {proc.category}
                          </span>
                          <h3 className="text-base font-bold text-foreground mt-0.5 mb-2 leading-snug group-hover:text-primary transition-colors">
                            {proc.name}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 mb-5 leading-relaxed">
                            {proc.description}
                          </p>

                          {/* Pricing & Stay Timeline Box */}
                          <div className="space-y-2 mb-6 p-4 rounded-[8px] bg-accent/40 dark:bg-accent/20 border border-border/80 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
                                {currency === 'USD' ? (
                                  <DollarSign className="h-3.5 w-3.5 text-primary" />
                                ) : (
                                  <IndianRupee className="h-3.5 w-3.5 text-primary" />
                                )}
                                <span>Starting Price Band</span>
                              </span>
                              <span className="font-mono font-bold text-foreground text-sm">
                                {formatPrice(proc.startingPrice, currency)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between pt-1 border-t border-border/60">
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
                                <span>Key Hubs</span>
                              </span>
                              <span className="font-medium text-foreground truncate max-w-[160px]">
                                {Array.isArray(proc.destinations) ? proc.destinations.join(', ') : 'India'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-border/80">
                          <Link
                            href={`/medical-inquiry?treatment=${encodeURIComponent(proc.name)}`}
                            className="group/btn flex-1 h-9.5 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer"
                          >
                            <span>Get Free Quote</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                          <button
                            onClick={() => openModal(proc.name)}
                            className="h-9.5 px-3 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground border border-border text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                            title="View Price Breakdown"
                          >
                            <span>Details</span>
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </motion.div>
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
