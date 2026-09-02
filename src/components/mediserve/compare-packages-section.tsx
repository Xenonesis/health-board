'use client'

import React, { useState, useRef, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import {
  Search,
  ArrowRight,
  X,
  Sparkles,
  Stethoscope,
  Building2,
  Receipt,
  HeartHandshake,
  ChevronRight
} from 'lucide-react'
import { useQuoteStore } from '@/lib/quote-store'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatPrice } from '@/lib/utils'

// Verified procedures with realistic dual-currency benchmark pricing
const FEATURED_PROCEDURES = [
  { name: 'Coronary Artery Bypass (CABG)', category: 'Cardiology', inr: 375000, usd: '$4,500', hospital: 'Apollo & Fortis Network' },
  { name: 'Robotic Total Knee Replacement', category: 'Orthopedics', inr: 250000, usd: '$3,000', hospital: 'Max Super Speciality & Manipal' },
  { name: 'Living Donor Liver Transplant', category: 'Organ Transplants', inr: 2000000, usd: '$24,000', hospital: 'Medanta The Medicity & Gleneagles' },
  { name: 'Proton Beam Therapy & Oncology', category: 'Oncology', inr: 150000, usd: '$1,950', hospital: 'Tata Memorial & Apollo Proton' },
  { name: 'Minimally Invasive Spine Fusion', category: 'Neurosurgery', inr: 300000, usd: '$3,600', hospital: 'Medanta & Artemis Hospitals' },
  { name: 'IVF with ICSI & PGT-A Genetics', category: 'Fertility Care', inr: 125000, usd: '$1,500', hospital: 'Nova IVF & Cloudnine Fertility' },
  { name: 'All-on-4 Dental Implant Rehabilitation', category: 'Dental Care', inr: 80000, usd: '$950', hospital: 'Apollo White Dental & FMS' },
]

const QUICK_SPECIALTY_CHIPS = [
  { label: 'Cardiology', query: 'CABG Bypass' },
  { label: 'Orthopedics', query: 'Knee Replacement' },
  { label: 'Oncology', query: 'Proton Therapy' },
  { label: 'Transplants', query: 'Liver Transplant' },
  { label: 'Neuro & Spine', query: 'Spine Fusion' },
  { label: 'IVF Fertility', query: 'IVF Treatment' },
]

export function ComparePackagesSection() {
  const { openModal } = useQuoteStore()
  const { currency } = useCurrencyStore()
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Filter recommendations based on active search query
  const filteredProcedures = useMemo(() => {
    if (!searchQuery.trim()) return FEATURED_PROCEDURES.slice(0, 5)
    return FEATURED_PROCEDURES.filter(
      item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hospital.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  // Handle outside click dismissal of search suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchSubmit = (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/treatments?search=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchFocused(false)
    } else {
      openModal()
    }
  }

  const handleSelectProcedure = (procedureName: string) => {
    setSearchQuery(procedureName)
    setIsSearchFocused(false)
    openModal(procedureName)
  }

  const scrollToCalculator = () => {
    const el = document.getElementById('cost-calculator')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push('/medical-inquiry')
    }
  }

  return (
    <section 
      id="compare-packages" 
      className="relative w-full bg-[#030914] border-t border-b border-[#14233a] py-14 sm:py-18 lg:py-20 z-20 overflow-hidden"
    >
      {/* Subtle luxury ambient glow behind the section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#d4af37]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-[#146ef5]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#d4af37]/15 text-[#fae498] border border-[#d4af37]/30 mb-3 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <Sparkles className="w-3.5 h-3.5 text-[#fae498]" />
            Find Your Treatment &amp; Hospital
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight font-serif">
            Compare Hospital Treatment Packages in India
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2.5 max-w-2xl mx-auto leading-relaxed">
            Search 350+ medical procedures, verify accredited tertiary hospital costs, and receive a free doctor second opinion within 24 hours.
          </p>
        </div>

        {/* 4 Gold Circular Guidance Pillars with Authentic Imagery */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mx-auto mb-8 text-left">
          {/* Pillar 1: Expert Specialist Guidance */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#091526]/90 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33] group shadow-sm">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border-2 border-[#d4af37]/60 shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform bg-[#0d1c33]">
              <Image
                src="/images/concierge/pillar-doctor.jpg"
                alt="Expert Specialist Guidance"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#fae498] leading-tight">Expert</span>
              <span className="text-[11px] text-slate-300 leading-tight mt-0.5">Specialist Guidance</span>
            </div>
          </div>

          {/* Pillar 2: Curated Hospitals */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#091526]/90 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33] group shadow-sm">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border-2 border-[#d4af37]/60 shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform bg-[#0d1c33]">
              <Image
                src="/images/concierge/pillar-hospital.jpg"
                alt="Curated Top Hospitals"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#fae498] leading-tight">Curated</span>
              <span className="text-[11px] text-slate-300 leading-tight mt-0.5">Top Hospitals</span>
            </div>
          </div>

          {/* Pillar 3: Transparent Treatment Options */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#091526]/90 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33] group shadow-sm">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border-2 border-[#d4af37]/60 shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform bg-[#0d1c33]">
              <Image
                src="/images/concierge/pillar-pricing.jpg"
                alt="Transparent Treatment Costs"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#fae498] leading-tight">Transparent</span>
              <span className="text-[11px] text-slate-300 leading-tight mt-0.5">Treatment Costs</span>
            </div>
          </div>

          {/* Pillar 4: End-to-End Care Support */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#091526]/90 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33] group shadow-sm">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border-2 border-[#d4af37]/60 shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform bg-[#0d1c33]">
              <Image
                src="/images/concierge/pillar-care.jpg"
                alt="End-to-End Care Support"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-[#fae498] leading-tight">End-to-End</span>
              <span className="text-[11px] text-slate-300 leading-tight mt-0.5">Care Support</span>
            </div>
          </div>
        </div>

        {/* Interactive Search Bar */}
        <div className="w-full max-w-2xl mx-auto relative" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#d4af37]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setIsSearchFocused(true)
                }}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search procedure or hospital (e.g. CABG, Knee, Oncology)..."
                className="w-full pl-12 pr-10 py-3.5 bg-[#071324]/95 border border-[#d4af37]/45 focus:border-[#fae498] rounded-xl text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 p-1 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Primary CTA: Free Consultation */}
            <button
              type="button"
              onClick={() => openModal(searchQuery || 'General Medical Inquiry')}
              className="px-6 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#fae498] to-[#e5a83b] hover:from-[#fae498] hover:to-[#e5a83b] text-[#050b14] font-bold text-sm rounded-xl shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.5)] transition-all shrink-0 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#050b14]" />
            </button>
          </form>

          {/* Quick Specialty Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="text-[11px] font-bold text-[#fae498]/90 uppercase tracking-wider mr-1">Popular:</span>
            {QUICK_SPECIALTY_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setSearchQuery(chip.query)
                  setIsSearchFocused(true)
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#0a1628]/90 hover:bg-[#122542] border border-[#d4af37]/30 hover:border-[#fae498]/70 text-xs font-medium text-slate-200 hover:text-white transition-all cursor-pointer shadow-sm"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Search Suggestions Dropdown with Benchmark Pricing */}
          {isSearchFocused && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#061120] border border-[#d4af37]/45 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 overflow-hidden backdrop-blur-2xl divide-y divide-slate-800/80 text-left animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3.5 py-2.5 bg-[#030812] text-xs font-bold text-[#fae498] flex items-center justify-between border-b border-slate-800">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#fae498]" />
                  Accredited Procedures in India
                </span>
                <span className="text-[10px] font-normal text-emerald-400">Direct Hospital Billing · 0% Markup</span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/50">
                {filteredProcedures.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => handleSelectProcedure(item.name)}
                    className="p-3 hover:bg-[#0c1c33] transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white group-hover:text-[#fae498] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {item.hospital} · <span className="text-emerald-400 font-medium">{item.category}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <div className="text-xs font-bold text-[#fae498]">
                        {currency === 'INR' ? formatPrice(item.inr, 'INR') : item.usd}
                      </div>
                      <div className="text-[10px] text-slate-400">Est. starting</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Secondary Link: Hospital Cost Comparison */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={scrollToCalculator}
            className="text-xs sm:text-sm font-medium text-slate-300 hover:text-[#fae498] transition-colors flex items-center gap-1.5 cursor-pointer group"
          >
            <span>Compare hospital treatment packages</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#e5a83b]" />
          </button>
          <span className="text-slate-600">·</span>
          <span className="text-xs text-slate-400">Free, no-obligation medical inquiry</span>
        </div>
      </div>
    </section>
  )
}
