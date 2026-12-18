'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  Search,
  MapPin,
  Star,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Phone,
  BedDouble,
  Award,
  ExternalLink,
  Scale,
  Check,
} from 'lucide-react'
import { useComparisonStore } from '@/lib/comparison-store'
import { Skeleton } from '@/components/ui/skeleton'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'
import { getSpecialtyGroup, matchesSpecialty } from '@/lib/speciality-match'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { cn } from '@/lib/utils'
interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  logo?: string | null
  description: string
  rating: number
  reviews: number
  accredited: boolean
  featured: boolean
  specialities: string[]
}

const KNOWN_CITIES = ['All', 'Delhi NCR', 'Gurgaon', 'New Delhi', 'Noida', 'Mumbai', 'Chennai', 'Bengaluru', 'Hyderabad']
export default function HospitalsPage() {
  const router = useRouter()
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCity, setSelectedCity] = useState('All')
  const [selectedSpeciality, setSelectedSpeciality] = useState('All')
  const [visibleCount, setVisibleCount] = useState(12)
  const { hospitals: comparedHospitals, toggleHospital } = useComparisonStore()

  // Read ?speciality=, ?city=, and ?search= query params on mount for deep-linking from Header / Procedures
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const spec = params.get('speciality')
    const cityParam = params.get('city')
    const searchParam = params.get('search')
    if (spec) setSelectedSpeciality(getSpecialtyGroup(spec)?.shortLabel ?? spec)
    if (cityParam) setSelectedCity(cityParam)
    if (searchParam) setSearch(searchParam)
  }, [])

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(12)
  }, [search, selectedCity, selectedSpeciality])

  // Derive main city list dynamically from loaded hospitals (no sub-locality clutter)
  const cities = React.useMemo(() => {
    if (hospitals.length === 0) return KNOWN_CITIES
    const locs = new Set<string>(['All'])
    hospitals.forEach((h) => {
      const parts = h.location.split(',').map((s) => s.trim())
      if (parts.length >= 2) {
        const city = parts[parts.length - 2]
        if (city && city !== 'India' && city.length < 32) {
          // Normalize "Delhi NCR" / "New Delhi" / "Gurgaon" / "Noida" etc.
          locs.add(city)
        }
      } else if (parts[0] && parts[0].length < 32) {
        locs.add(parts[0])
      }
    })
    return ['All', ...Array.from(locs).filter((c) => c !== 'All')]
  }, [hospitals])

  useEffect(() => {
    fetch('/api/hospitals?limit=200')
      .then((r) => r.json())
      .then((data) => {
        setHospitals(data.hospitals || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = hospitals.filter((h) => {
    const specs = Array.isArray(h.specialities) ? h.specialities : []
    const matchesSearch =
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase()) ||
      specs.some((s) => s.toLowerCase().includes(search.toLowerCase()))
    const locLower = h.location.toLowerCase()
    const matchesCity =
      selectedCity === 'All' ||
      (selectedCity === 'Delhi NCR'
        ? locLower.includes('delhi') ||
          locLower.includes('gurugram') ||
          locLower.includes('gurgaon') ||
          locLower.includes('noida') ||
          locLower.includes('faridabad') ||
          locLower.includes('saket')
        : locLower.includes(selectedCity.toLowerCase()))
    const matchesSpec =
      selectedSpeciality === 'All' ||
      matchesSpecialty(
        selectedSpeciality,
        `${h.name} ${h.description} ${specs.join(' ')}`
      )
    return matchesSearch && matchesCity && matchesSpec
  })

  const visibleHospitals = filtered.slice(0, visibleCount)
  const remainingCount = Math.max(0, filtered.length - visibleHospitals.length)

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main id="main-content" className="flex-1">
        {/* Header Hero */}
        <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <Building2 className="h-3.5 w-3.5 text-foreground" />
              <span>{hospitals.length > 0 ? `${hospitals.length}` : '35+'} NABH &amp; JCI ACCREDITED INSTITUTIONS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              Accredited Hospital Network in India
            </h1>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Compare JCI &amp; NABH accredited Indian hospitals with experienced specialist teams, transparent treatment estimates, and dedicated international patient support.
            </p>

            {/* Quick Search */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search hospital by name, city (e.g. Fortis, Apollo, Max)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Directory Body */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* City Filters with Active Glow */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
              {cities.map((city) => {
                const isSelected = selectedCity === city
                const count = city === 'All' 
                  ? hospitals.length 
                  : hospitals.filter(h => h.location.toLowerCase().includes(city.toLowerCase())).length
                return (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={cn(
                      'relative min-h-[44px] px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-150 active:scale-[0.97] cursor-pointer flex items-center gap-2',
                      isSelected
                        ? 'bg-[#0891b2] text-white border-[#0891b2] font-semibold shadow-sm'
                        : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80'
                    )}
                  >
                    <span>{city}</span>
                    <span className={cn(
                      'px-1.5 py-0.5 rounded-full text-xs font-mono font-semibold',
                      isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    )}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Result Counter & Active Speciality Filter Pill */}
            {!loading && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>
                  Showing <strong className="text-foreground">{visibleHospitals.length}</strong> of{' '}
                  <strong className="text-foreground">{filtered.length}</strong> hospitals
                </span>
                {selectedSpeciality !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciality('All')}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full bg-[#0891b2]/15 text-[#22d3ee] border border-[#0891b2]/40 font-medium hover:bg-[#0891b2]/25 transition-colors cursor-pointer"
                  >
                    <span>Speciality: {selectedSpeciality}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                )}
              </div>
            )}

            {/* Hospitals Grid with Fast Shimmer Skeletons */}
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading hospitals">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-[10px] border border-border bg-card overflow-hidden">
                    <Skeleton className="h-52 w-full rounded-none" />
                    <div className="p-5 space-y-3">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <div className="flex gap-2 pt-1">
                        <Skeleton className="h-6 w-20 rounded-full" />
                        <Skeleton className="h-6 w-24 rounded-full" />
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <Skeleton className="h-9 w-24 rounded-[6px]" />
                        <Skeleton className="h-9 w-28 rounded-[6px]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
              >
                <Building2 className="h-10 w-10 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium text-foreground">No partner hospitals match your filter.</p>
                <p className="text-xs text-muted-foreground">Try clearing your search query or selecting "All" cities.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCity('All')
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
                  {visibleHospitals.map((hosp, index) => {
                    const profileUrl = `/hospitals/${hosp.id}`
                    const inquiryUrl = `/medical-inquiry?hospital=${encodeURIComponent(hosp.name)}`
                    return (
                      <motion.div
                        key={hosp.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                        role="link"
                        tabIndex={0}
                        aria-label={`View Hospital Profile for ${hosp.name}`}
                        onClick={(e) => {
                          if ((e.target as HTMLElement).closest('[data-action="compare"], [data-action="quote"]')) return
                          if (e.metaKey || e.ctrlKey) {
                            window.open(profileUrl, '_blank')
                          } else {
                            router.push(profileUrl)
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            router.push(profileUrl)
                          }
                        }}
                        className="group rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
                      >
                        <div>
                          {/* Image Header with Zoom & Badges */}
                          <div className="relative h-52 w-full bg-muted overflow-hidden">
                            <img
                              src={hosp.image}
                              alt={hosp.name}
                              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                            {/* Official Hospital Logo (Top-Left, wide container for crisp wordmark readability) */}
                            {hosp.logo && (
                              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-[6px] px-2 py-1 shadow-md border border-black/10 flex items-center justify-center">
                                <img
                                  src={hosp.logo}
                                  alt={`${hosp.name} logo`}
                                  className="h-9 w-auto max-w-[130px] object-contain"
                                />
                              </div>
                            )}
                            

                            {/* Compare Quick Toggle */}
                            <button
                              type="button"
                              data-action="compare"
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                toggleHospital({
                                  id: hosp.id,
                                  name: hosp.name,
                                  location: hosp.location,
                                  country: hosp.country,
                                  rating: hosp.rating,
                                  reviews: hosp.reviews,
                                  accreditations: 'JCI & NABH Accredited',
                                  image: hosp.image,
                                  specialities: Array.isArray(hosp.specialities) ? hosp.specialities : [],
                                })
                              }}
                              className={cn(
                                'absolute top-3 right-3 min-h-[36px] px-3 py-1.5 rounded-[6px] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md cursor-pointer backdrop-blur-md active:scale-[0.97]',
                                comparedHospitals.some((h) => h.id === hosp.id)
                                  ? 'bg-[#0891b2] text-white border border-[#0891b2]'
                                  : 'bg-black/75 hover:bg-black text-white border border-white/15'
                              )}
                            >
                              <Scale className="h-3.5 w-3.5" />
                              <span>{comparedHospitals.some((h) => h.id === hosp.id) ? 'Comparing' : '+ Compare'}</span>
                            </button>
                          {/* Rating & Review Counter */}
                          {hosp.rating > 0 && (
                            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-[4px] bg-black/80 backdrop-blur-md text-white text-xs font-mono font-medium flex items-center gap-1 shadow-sm border border-white/10">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                              <span>{hosp.rating.toFixed(1)}</span>
                              {hosp.reviews > 0 && (
                                <span className="text-slate-300">({hosp.reviews})</span>
                              )}
                            </div>
                          )}

                          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-medium">
                            <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span className="drop-shadow-sm font-semibold">{hosp.location}</span>
                          </div>
                        </div>

                        {/* Content Body */}
                        <div className="p-6 space-y-3.5">
                          <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                            {hosp.name}
                          </h3>

                          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                            {hosp.description}
                          </p>

                          {/* Specialties Matrix */}
                          <div className="pt-2">
                            <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                              <Award className="h-3.5 w-3.5 text-[#0891b2]" />
                              <span>Key Specialties</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {(Array.isArray(hosp.specialities) ? hosp.specialities : []).slice(0, 3).map((s) => (
                                <span
                                  key={s}
                                  className="text-xs px-2.5 py-1 rounded-[4px] bg-accent/60 dark:bg-accent/40 border border-border text-foreground font-medium truncate max-w-full"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="px-6 pb-3 text-[10px] text-muted-foreground">{PATIENT_FEEDBACK_NOTE}</p>

                      {/* Card Footer & Interactive Action Buttons */}
                      <div className="p-6 pt-0">
                        <div className="pt-4 border-t border-border flex items-center gap-2">
                          <Link
                            href={profileUrl}
                            className="group/btn flex-1 min-h-[44px] rounded-[6px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-xs hover:shadow-md cursor-pointer"
                          >
                            <span>View Profile</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                          <Link
                            href={inquiryUrl}
                            data-action="quote"
                            onClick={(e) => e.stopPropagation()}
                            className="min-h-[44px] px-3.5 rounded-[6px] border border-border bg-secondary hover:bg-accent text-secondary-foreground font-semibold text-xs flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Get Quote
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
            )}

            {/* Load More Button */}
            {!loading && remainingCount > 0 && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="min-h-[44px] px-7 py-2.5 rounded-[6px] border border-border bg-card hover:bg-accent text-foreground font-semibold text-xs flex items-center gap-2 transition-all active:scale-[0.97] cursor-pointer shadow-xs"
                >
                  <span>Load More Hospitals ({remainingCount} remaining)</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#22d3ee]" />
                </button>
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
