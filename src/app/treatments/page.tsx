'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { useCurrencyStore } from '@/lib/currency-store'
import { useQuoteStore } from '@/lib/quote-store'
import { TreatmentHero } from '@/components/treatments/treatment-hero'
import { TreatmentCatalogSection } from '@/components/treatments/treatment-catalog-section'
import { Procedure } from '@/components/treatments/treatment-card'
import { buildProcedureCategories, canonicalProcedureCategory } from '@/lib/procedure-category'

const PAGE_SIZE = 12

export default function TreatmentsPage() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const { currency } = useCurrencyStore()
  const { openModal } = useQuoteStore()

  // Built from the rows that exist, so a department with no procedures is never
  // offered as a filter and new departments appear automatically.
  const categories = useMemo(() => buildProcedureCategories(procedures), [procedures])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const catParam = params.get('category')
    const qParam = params.get('q') || params.get('search')
    if (qParam) setSearch(qParam)
    if (catParam) setActiveCategory(canonicalProcedureCategory(catParam))
  }, [])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [search, activeCategory])

  useEffect(() => {
    fetch('/api/procedures')
      .then((r) => r.json())
      .then((data) => {
        setProcedures(data.procedures || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Keep the URL shareable: ?category=Cardiology&q=knee
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (activeCategory !== 'All') params.set('category', activeCategory)
    else params.delete('category')
    if (search) params.set('q', search)
    else params.delete('q')
    const query = params.toString()
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}`)
  }, [activeCategory, search])

  const filtered = procedures.filter((p) => {
    const needle = search.trim().toLowerCase()
    const matchesSearch =
      !needle || p.name.toLowerCase().includes(needle) || p.description.toLowerCase().includes(needle)
    const matchesCat = activeCategory === 'All' || p.category === activeCategory
    return matchesSearch && matchesCat
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        <TreatmentHero
          currency={currency}
          search={search}
          onSearchChange={setSearch}
          onResetSearch={() => setSearch('')}
          resultsCount={search ? filtered.length : undefined}
        />
        <TreatmentCatalogSection
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          procedures={procedures}
          filteredProcedures={filtered}
          visibleCount={visibleCount}
          onLoadMore={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          loading={loading}
          currency={currency}
          onResetFilters={() => {
            setSearch('')
            setActiveCategory('All')
          }}
          onOpenDetails={openModal}
        />
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
