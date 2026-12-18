'use client'

import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Stethoscope,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import {
  DoctorFilterBar,
  CITY_HUBS,
  EXPERIENCE_TIERS,
  SORT_OPTIONS,
} from '@/components/doctors/doctor-filter-bar'
import { DoctorDirectoryCard } from '@/components/doctors/doctor-directory-card'
import { SPECIALTY_GROUPS, resolveSpecialtyGroupId } from '@/lib/speciality-match'
import { Skeleton } from '@/components/ui/skeleton'
import type { Doctor } from '@/lib/types'
import { cn } from '@/lib/utils'

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)

  // Filter States
  const [search, setSearch] = useState('')
  const [selectedSpeciality, setSelectedSpeciality] = useState('all')
  const [selectedCity, setSelectedCity] = useState('all')
  const [selectedExperience, setSelectedExperience] = useState('all')
  const [sortBy, setSortBy] = useState('rating')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [urlReady, setUrlReady] = useState(false)

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState<number | 'all'>(12)

  const directoryRef = useRef<HTMLDivElement>(null)

  // Apply deep links first: /doctors?speciality=cardio&q=trehan&city=mumbai
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    const specParam = params.get('speciality') || params.get('specialty')
    if (specParam) {
      const groupId = resolveSpecialtyGroupId(specParam)
      if (groupId) setSelectedSpeciality(groupId)
      else setSearch(specParam.trim())
    }

    const qParam = params.get('q') || params.get('search')
    if (qParam) setSearch(qParam)

    const cityParam = params.get('city')
    if (cityParam && CITY_HUBS.some((hub) => hub.id === cityParam)) setSelectedCity(cityParam)

    const expParam = params.get('experience')
    if (expParam && EXPERIENCE_TIERS.some((tier) => tier.id === expParam)) setSelectedExperience(expParam)

    const sortParam = params.get('sort')
    if (sortParam && SORT_OPTIONS.some((option) => option.id === sortParam)) setSortBy(sortParam)

    setUrlReady(true)
  }, [])

  // Keep the URL shareable once the incoming deep link has been applied
  useEffect(() => {
    if (!urlReady) return
    const params = new URLSearchParams(window.location.search)
    if (selectedSpeciality !== 'all') params.set('speciality', selectedSpeciality)
    else params.delete('speciality')
    params.delete('specialty')
    if (search.trim()) params.set('q', search.trim())
    else params.delete('q')
    params.delete('search')
    if (selectedCity !== 'all') params.set('city', selectedCity)
    else params.delete('city')
    if (selectedExperience !== 'all') params.set('experience', selectedExperience)
    else params.delete('experience')
    if (sortBy !== 'rating') params.set('sort', sortBy)
    else params.delete('sort')
    const query = params.toString()
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
    )
  }, [urlReady, selectedSpeciality, search, selectedCity, selectedExperience, sortBy])

  // Fetch doctors on mount
  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => r.json())
      .then((data) => {
        setDoctors(data.doctors || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Reset page when any filter or sort changes
  useEffect(() => {
    setCurrentPage(1)
  }, [search, selectedSpeciality, selectedCity, selectedExperience, sortBy, pageSize])

  // Reset all filters helper
  const handleResetAll = () => {
    setSearch('')
    setSelectedSpeciality('all')
    setSelectedCity('all')
    setSelectedExperience('all')
    setSortBy('rating')
    setCurrentPage(1)
  }

  // Filtered & Sorted Doctors
  const filteredAndSorted = useMemo(() => {
    return doctors
      .filter((d) => {
        // Search Keyword Match
        const query = search.trim().toLowerCase()
        const matchesSearch =
          !query ||
          d.name.toLowerCase().includes(query) ||
          d.hospital.toLowerCase().includes(query) ||
          d.speciality.toLowerCase().includes(query) ||
          (d.qualifications || '').toLowerCase().includes(query) ||
          (d.location || '').toLowerCase().includes(query)

        // Specialty Category Match
        let matchesSpec = true
        if (selectedSpeciality !== 'all') {
          const group = SPECIALTY_GROUPS.find((g) => g.id === selectedSpeciality)
          if (group && group.keywords.length > 0) {
            const specLower = (d.speciality || '').toLowerCase()
            matchesSpec = group.keywords.some((kw) => specLower.includes(kw))
          }
        }

        // City/Hub Match
        let matchesCity = true
        if (selectedCity !== 'all') {
          const locLower = (d.location || '').toLowerCase()
          if (selectedCity === 'delhi-ncr') {
            matchesCity =
              locLower.includes('delhi') ||
              locLower.includes('gurgaon') ||
              locLower.includes('gurugram') ||
              locLower.includes('noida') ||
              locLower.includes('ghaziabad')
          } else if (selectedCity === 'gurgaon') {
            matchesCity = locLower.includes('gurgaon') || locLower.includes('gurugram')
          } else if (selectedCity === 'new-delhi') {
            matchesCity = locLower.includes('new delhi')
          } else if (selectedCity === 'bengaluru') {
            matchesCity = locLower.includes('bengaluru') || locLower.includes('bangalore')
          } else {
            matchesCity = locLower.includes(selectedCity.replace(/-/g, ' ').toLowerCase())
          }
        }

        // Experience Match
        let matchesExp = true
        if (selectedExperience !== 'all') {
          const minExp = parseInt(selectedExperience, 10)
          if (!isNaN(minExp)) {
            matchesExp = (d.experience || 0) >= minExp
          }
        }

        return matchesSearch && matchesSpec && matchesCity && matchesExp
      })
      .sort((a, b) => {
        if (sortBy === 'rating') {
          if (b.rating !== a.rating) return b.rating - a.rating
          return b.reviews - a.reviews
        }
        if (sortBy === 'experience') {
          return b.experience - a.experience
        }
        if (sortBy === 'reviews') {
          return b.reviews - a.reviews
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name)
        }
        return 0
      })
  }, [doctors, search, selectedSpeciality, selectedCity, selectedExperience, sortBy])

  // Pagination Calculations
  const totalCount = filteredAndSorted.length
  const totalPages = pageSize === 'all' ? 1 : Math.max(1, Math.ceil(totalCount / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedDoctors = useMemo(() => {
    if (pageSize === 'all') return filteredAndSorted
    const start = (safePage - 1) * pageSize
    return filteredAndSorted.slice(start, start + pageSize)
  }, [filteredAndSorted, safePage, pageSize])

  const startIndex = totalCount === 0 ? 0 : pageSize === 'all' ? 1 : (safePage - 1) * pageSize + 1
  const endIndex =
    pageSize === 'all' ? totalCount : Math.min(safePage * pageSize, totalCount)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    if (directoryRef.current) {
      directoryRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Sticky Top Bar & Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Interactive Filter Hero and Controls */}
        <DoctorFilterBar
          search={search}
          onSearchChange={setSearch}
          selectedSpeciality={selectedSpeciality}
          onSelectSpeciality={setSelectedSpeciality}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          selectedExperience={selectedExperience}
          onSelectExperience={setSelectedExperience}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          doctors={doctors}
          totalFiltered={totalCount}
          onResetAll={handleResetAll}
        />

        {/* Directory Content Area */}
        <section id="doctors-directory" ref={directoryRef} className="py-10 bg-background scroll-mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* Loading State */}
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading specialists">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-[10px] border border-border bg-card p-5 space-y-4">
                    <div className="flex items-start gap-4">
                      <Skeleton className="h-16 w-16 rounded-full shrink-0" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-4/5" />
                        <Skeleton className="h-4 w-3/5" />
                        <Skeleton className="h-3.5 w-2/3" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-24 rounded-full" />
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-border">
                      <Skeleton className="h-10 flex-1 rounded-[6px]" />
                      <Skeleton className="h-10 flex-1 rounded-[6px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : totalCount === 0 ? (
              /* Empty Search / Filter State with Suggestions */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-16 text-center text-xs text-muted-foreground space-y-4 max-w-lg mx-auto p-8 rounded-2xl border border-dashed border-border bg-card/40"
              >
                <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-foreground">
                    No specialists match your exact search criteria
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Try relaxing your filters, selecting a broader specialty, or resetting search keywords.
                  </p>
                </div>

                {/* Quick reset suggestions */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciality('cardio')}
                    className="px-3 py-1 rounded-full text-xs bg-card hover:bg-accent border border-border text-foreground transition-colors cursor-pointer"
                  >
                    Cardiology
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciality('onco')}
                    className="px-3 py-1 rounded-full text-xs bg-card hover:bg-accent border border-border text-foreground transition-colors cursor-pointer"
                  >
                    Oncology
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSpeciality('ortho')}
                    className="px-3 py-1 rounded-full text-xs bg-card hover:bg-accent border border-border text-foreground transition-colors cursor-pointer"
                  >
                    Orthopaedics
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors cursor-pointer ml-1"
                  >
                    Reset All Filters
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* Results Count & Density Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-border/60">
                  <div className="text-xs text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{startIndex}–{endIndex}</span> of{' '}
                    <span className="font-semibold text-foreground">{totalCount}</span> verified doctors
                  </div>

                  {/* Page Size Selector */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Per page:</span>
                    <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
                      {([12, 24, 'all'] as const).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setPageSize(size)}
                          className={cn(
                            'px-2.5 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer',
                            pageSize === size
                              ? 'bg-primary text-primary-foreground font-semibold shadow-2xs'
                              : 'text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {size === 'all' ? 'All' : size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cards Container: Grid vs List */}
                {viewMode === 'grid' ? (
                  <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence mode="popLayout">
                      {paginatedDoctors.map((doc, index) => (
                        <DoctorDirectoryCard
                          key={doc.id}
                          doctor={doc}
                          index={index}
                          viewMode="grid"
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div layout className="flex flex-col gap-4">
                    <AnimatePresence mode="popLayout">
                      {paginatedDoctors.map((doc, index) => (
                        <DoctorDirectoryCard
                          key={doc.id}
                          doctor={doc}
                          index={index}
                          viewMode="list"
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* Modern Pagination Controls */}
                {totalPages > 1 && (
                  <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/80">
                    <div className="text-xs text-muted-foreground">
                      Page <strong className="text-foreground">{safePage}</strong> of{' '}
                      <strong className="text-foreground">{totalPages}</strong>
                    </div>

                    <nav aria-label="Doctors directory pagination" className="flex items-center gap-1.5">
                      {/* Previous Page Button */}
                      <button
                        type="button"
                        onClick={() => handlePageChange(safePage - 1)}
                        disabled={safePage <= 1}
                        className="h-9 px-3 rounded-lg border border-border bg-card hover:bg-accent text-foreground text-xs font-medium flex items-center gap-1 transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                        aria-label="Go to previous page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Previous</span>
                      </button>

                      {/* Numbered Page Buttons */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                          // Show first, last, current, and surrounding pages
                          if (
                            totalPages > 7 &&
                            page !== 1 &&
                            page !== totalPages &&
                            Math.abs(page - safePage) > 1
                          ) {
                            if (page === 2 || page === totalPages - 1) {
                              return (
                                <span key={page} className="px-1 text-xs text-muted-foreground">
                                  ...
                                </span>
                              )
                            }
                            return null
                          }

                          const isActive = page === safePage
                          return (
                            <button
                              key={page}
                              type="button"
                              onClick={() => handlePageChange(page)}
                              className={cn(
                                'h-9 w-9 rounded-lg text-xs font-semibold flex items-center justify-center transition-all cursor-pointer',
                                isActive
                                  ? 'bg-primary text-primary-foreground shadow-xs'
                                  : 'border border-border bg-card hover:bg-accent text-foreground'
                              )}
                              aria-current={isActive ? 'page' : undefined}
                            >
                              {page}
                            </button>
                          )
                        })}
                      </div>

                      {/* Next Page Button */}
                      <button
                        type="button"
                        onClick={() => handlePageChange(safePage + 1)}
                        disabled={safePage >= totalPages}
                        className="h-9 px-3 rounded-lg border border-border bg-card hover:bg-accent text-foreground text-xs font-medium flex items-center gap-1 transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                        aria-label="Go to next page"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </nav>
                  </div>
                )}
              </>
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
