'use client'

import React, { useState, useEffect } from 'react'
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

const categories = ['All', 'Cardiology', 'Orthopedics', 'Oncology', 'Transplants', 'Neurology', 'Bariatric Surgery']
const PAGE_SIZE = 12

export default function TreatmentsPage() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const { currency } = useCurrencyStore()
  const { openModal } = useQuoteStore()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const catParam = params.get('category')
    const qParam = params.get('q') || params.get('search')
    if (catParam) {
      const matched = categories.find((c) => c.toLowerCase() === catParam.toLowerCase() || catParam.toLowerCase().includes(c.toLowerCase()))
      if (matched) setActiveCategory(matched)
    }
    if (qParam) {
      setSearch(qParam)
    }
  }, [])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [search, activeCategory])

  useEffect(() => {
    fetch('/api/procedures')
      .then((r) => r.json())
      .then((data) => {
        const procs = (data.procedures || []).map((p: Procedure & { destinations: string | string[] }) => ({
          ...p,
          destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse((p.destinations as string) || '[]'),
        }))
        setProcedures(procs)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = procedures.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const matchesCat = activeCategory === 'All' || p.category.toLowerCase().includes(activeCategory.toLowerCase())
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
