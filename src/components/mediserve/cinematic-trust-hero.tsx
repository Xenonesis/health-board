'use client'

import React, { useState, useRef, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Clock,
  Globe,
  HeartHandshake,
  Shield,
  X,
  Sparkles,
  Stethoscope,
  Building2,
  Receipt,
  UserCheck,
  CheckCircle2,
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

export function CinematicTrustHero() {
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
    <section className="relative w-full bg-[#040812] text-white overflow-hidden border-b border-[#14233a] selection:bg-[#d4af37]/30 selection:text-[#fae498]">
      
      {/* 1. Full-Bleed Hero Background Image (Doctor & Patient Empathy Visual) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Background Image Container anchored to the right */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[68%] xl:w-[62%] h-full">
          <Image
            src="/hero.webp"
            alt="Doctor comforting patient - 30 Years of Trusted Medical Care Navigation in India"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_35%] sm:object-[72%_30%] lg:object-[65%_35%] filter brightness-[0.92] contrast-[1.05] saturate-[1.10]"
          />

          {/* Cinematic Multi-Stop Directional Gradients with Brighter Hands Area */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#040812] via-[#040812]/80 sm:via-[#040812]/50 lg:via-[#040812]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040812] via-transparent to-[#040812]" />
          <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#040812] via-[#040812]/75 to-transparent" />

          {/* Targeted Warm Sunlight Glow Specifically Over Doctor & Patient Hands */}
          <div className="absolute top-[36%] right-[24%] w-[380px] h-[380px] bg-amber-400/15 rounded-full blur-[90px] pointer-events-none" />
        </div>

        {/* Atmospheric Ambient Lighting */}
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-[#e5a83b]/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] bg-[#146ef5]/10 rounded-full blur-[170px]" />

        {/* Microscopic Precision Coordinates & Luxury Hairline Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      {/* 2. Main Hero Grid Canvas */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-20 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN: 3D Emblem, Headline, Guidance Pillars, Search */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 flex flex-col items-start z-20">
            
            {/* Top 3D Metallic Gold Medallion & Ribbon: "30 YEARS OF TRUST & CARE" */}
            <div className="mb-5 flex flex-wrap items-center gap-3.5">
              <div className="flex items-center gap-3.5 group">
                
                {/* 3D Minted Gold Medallion Emblem */}
                {/* 3D Minted Gold Medallion Emblem - Clean Contained Circular Medallion */}
                <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] shrink-0 filter drop-shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="crestGoldDark" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fae498" />
                        <stop offset="25%" stopColor="#e5a83b" />
                        <stop offset="50%" stopColor="#fff7d6" />
                        <stop offset="75%" stopColor="#9a6914" />
                        <stop offset="100%" stopColor="#f3ca65" />
                      </linearGradient>
                      <filter id="medallionBevel" x="-15%" y="-15%" width="130%" height="130%">
                        <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.65" />
                      </filter>
                    </defs>

                    {/* Outer Gold Medallion Circle */}
                    <circle cx="40" cy="40" r="37" fill="#091424" stroke="url(#crestGoldDark)" strokeWidth="1.8" />
                    <circle cx="40" cy="40" r="33.5" stroke="url(#crestGoldDark)" strokeWidth="0.8" strokeDasharray="2 2.5" opacity="0.65" />

                    {/* Flanking Laurel Wreaths */}
                    <path d="M16 44 C13 38 14 30 19 26 C18 29 19 34 22 37 Z" fill="url(#crestGoldDark)" opacity="0.85" />
                    <path d="M14 35 C12 30 14 23 18 20 C17 23 18 28 20 31 Z" fill="url(#crestGoldDark)" opacity="0.8" />
                    <path d="M64 44 C67 38 66 30 61 26 C62 29 61 34 58 37 Z" fill="url(#crestGoldDark)" opacity="0.85" />
                    <path d="M66 35 C68 30 66 23 62 20 C63 23 62 28 60 31 Z" fill="url(#crestGoldDark)" opacity="0.8" />

                    {/* Classical Bold 3D Numeral "30" */}
                    <text 
                      x="40" 
                      y="44" 
                      textAnchor="middle" 
                      fontFamily="var(--font-serif), Georgia, serif" 
                      fontWeight="800" 
                      fontSize="27" 
                      letterSpacing="-0.5px"
                      fill="url(#crestGoldDark)" 
                      filter="url(#medallionBevel)"
                    >
                      30
                    </text>

                    {/* Contained Lower Banner - Clean arc with EST. 1996 */}
                    <rect x="21" y="52" width="38" height="12" rx="3" fill="#060e1a" stroke="url(#crestGoldDark)" strokeWidth="0.9" />
                    <text 
                      x="40" 
                      y="60.5" 
                      textAnchor="middle" 
                      fontFamily="sans-serif" 
                      fontWeight="800" 
                      fontSize="6.2" 
                      letterSpacing="1px"
                      fill="url(#crestGoldDark)"
                    >
                      EST. 1996
                    </text>
                  </svg>
                </div>

                {/* Typography Stack next to 3D Emblem */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#fae498] uppercase leading-none font-sans">
                      YEARS
                    </span>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#e5a83b] animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-4 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#e5a83b] uppercase whitespace-nowrap">
                      OF TRUST &amp; CARE
                    </span>
                    <span className="w-4 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
                  </div>
                </div>

              </div>

              {/* Sub-Pill Badge: Trusted Medical Care Navigation */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a1628]/90 border border-[#d4af37]/35 text-[#f5d77f] text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
                <Shield className="w-3.5 h-3.5 text-[#e5a83b]" />
                <span className="text-[11px] font-bold tracking-widest">Trusted Medical Care Navigation</span>
              </div>
            </div>

            {/* Editorial Serif Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-serif font-bold text-white leading-[1.12] tracking-tight mb-4">
              30 Years of Helping<br />
              Patients Access<br />
              <span className="bg-gradient-to-r from-[#ffeaa7] via-[#f5d77f] to-[#e5a83b] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(229,168,59,0.35)]">
                Treatment in India.
              </span>
            </h1>

            {/* Precision Gold Accent Divider */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-16 h-1 bg-gradient-to-r from-[#e5a83b] via-[#fae498] to-[#c18818] rounded-full shadow-[0_0_12px_rgba(229,168,59,0.6)]" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#fae498] shadow-[0_0_6px_rgba(250,228,152,0.8)]" />
              <div className="w-8 h-[1px] bg-[#d4af37]/40" />
            </div>

            {/* Narrative Subtitle */}
            {/* Narrative Subtitle - Refined Sizing on Desktop */}
            <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 font-sans leading-relaxed max-w-xl mb-7">
              Helping international patients find verified super-specialists, accredited JCI &amp; NABH tertiary hospitals, and transparent treatment options in India with clinical concierge guidance and zero paperwork stress.
            </p>

            {/* 4 Gold Circular Guidance Pillars */}
            {/* 4 Gold Circular Guidance Pillars - Spaced from Search Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full mb-11 pt-1">
              
              {/* Pillar 1: Expert Specialist Guidance */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#091526]/60 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33]/80 group">
                <div className="w-10 h-10 rounded-full border border-[#d4af37]/60 bg-[#0d1c33] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.2)] text-[#f5d77f] group-hover:scale-105 transition-transform">
                  <Stethoscope className="w-4 h-4 stroke-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Expert</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Specialist Guidance</span>
                </div>
              </div>

              {/* Pillar 2: Curated Hospitals */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#091526]/60 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33]/80 group">
                <div className="w-10 h-10 rounded-full border border-[#d4af37]/60 bg-[#0d1c33] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.2)] text-[#f5d77f] group-hover:scale-105 transition-transform">
                  <Building2 className="w-4 h-4 stroke-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Curated</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Top Hospitals</span>
                </div>
              </div>

              {/* Pillar 3: Transparent Treatment Options */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#091526]/60 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33]/80 group">
                <div className="w-10 h-10 rounded-full border border-[#d4af37]/60 bg-[#0d1c33] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.2)] text-[#f5d77f] group-hover:scale-105 transition-transform">
                  <Receipt className="w-4 h-4 stroke-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Transparent</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Treatment Costs</span>
                </div>
              </div>

              {/* Pillar 4: End-to-End Care Support */}
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#091526]/60 border border-[#d4af37]/25 hover:border-[#e5a83b]/60 transition-all hover:bg-[#0c1c33]/80 group">
                <div className="w-10 h-10 rounded-full border border-[#d4af37]/60 bg-[#0d1c33] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.2)] text-[#f5d77f] group-hover:scale-105 transition-transform">
                  <HeartHandshake className="w-4 h-4 stroke-current" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">End-to-End</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Care Support</span>
                </div>
              </div>

            </div>

            {/* Interactive Search & Direct Consultation Bar */}
            <div className="w-full max-w-xl relative" ref={searchRef}>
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
                  className="px-5 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#fae498] to-[#e5a83b] hover:from-[#fae498] hover:to-[#e5a83b] text-[#050b14] font-bold text-sm rounded-xl shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.5)] transition-all shrink-0 flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#050b14]" />
                </button>
              </form>

              {/* Quick Specialty Chips */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <span className="text-[11px] font-bold text-[#fae498]/90 uppercase tracking-wider mr-1">Popular:</span>
                {QUICK_SPECIALTY_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip.query)
                      setIsSearchFocused(true)
                    }}
                    className="px-3.5 py-1.5 rounded-md bg-[#0a1628]/90 hover:bg-[#122542] border border-[#d4af37]/30 hover:border-[#fae498]/70 text-xs font-medium text-slate-200 hover:text-white transition-all cursor-pointer shadow-sm"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Search Suggestions Dropdown with Benchmark Pricing */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#061120] border border-[#d4af37]/45 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 overflow-hidden backdrop-blur-2xl divide-y divide-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-150">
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
            <div className="mt-5 flex items-center gap-3">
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

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Floating Clinical Trust Cards Over Photo       */}
          {/* Allows large full-bleed background doctor photo to shine    */}
          {/* ============================================================ */}
          {/* RIGHT COLUMN: Streamlined Floating Trust Badges Over Photo   */}
          {/* Scaled down ~12% & shifted right for clean aesthetic balance */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 relative flex flex-col justify-end lg:justify-center items-start lg:items-end gap-3.5 z-20 mt-6 lg:mt-0 min-h-[200px] sm:min-h-[280px] lg:translate-x-3 xl:translate-x-6 pointer-events-auto">
            
            {/* Floating Credential 1: JCI & NABH Accreditation */}
            <div className="bg-[#050c18]/85 border border-[#d4af37]/40 backdrop-blur-xl px-3.5 py-2 rounded-xl flex items-center gap-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
              <div className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div>
                <div className="text-[11px] sm:text-xs font-bold text-[#fae498] tracking-wide leading-tight">NABH &amp; JCI Accredited Network</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 leading-tight mt-0.5">Top 35+ Tertiary Hospitals</div>
              </div>
            </div>

            {/* Floating Credential 2: Direct Hospital Billing Guarantee */}
            <div className="bg-[#050c18]/90 border border-[#d4af37]/35 backdrop-blur-xl p-3.5 rounded-xl shadow-[0_10px_32px_rgba(0,0,0,0.65)] max-w-[310px] w-full">
              <div className="flex items-center justify-between gap-2.5 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4af37]/25 to-[#e5a83b]/10 border border-[#d4af37]/45 flex items-center justify-center text-[#fae498] shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#fae498]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1 leading-tight">
                      <span>Direct Hospital Billing</span>
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    </div>
                    <div className="text-[10.5px] text-slate-300 leading-tight mt-0.5">Zero Patient Advisory Fees</div>
                  </div>
                </div>
                <button
                  onClick={() => openModal()}
                  className="px-2.5 py-1 bg-[#d4af37] hover:bg-[#fae498] text-[#050b14] text-[11px] font-bold rounded-md transition-all shadow-[0_2px_8px_rgba(212,175,55,0.3)] cursor-pointer shrink-0 active:scale-95"
                >
                  Inquire
                </button>
              </div>
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10.5px] text-slate-400">
                <span className="flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-[#fae498]" />
                  12,500+ Patients
                </span>
                <span className="text-[#fae498] font-medium">45+ Countries</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. Full-Width Bottom Reassurance Strip (The 4 Trust Tenets)  */}
      {/* ============================================================ */}
      <div className="relative w-full bg-[#02050b] border-t border-[#14233a] py-4 sm:py-5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#14233a]">
            
            {/* Tenet 1: 30 Years of Experience */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Clock className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                30 Years of Experience
              </span>
            </div>

            {/* Tenet 2: Patients from 45+ Countries */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Globe className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Patients from 45+ Countries
              </span>
            </div>

            {/* Tenet 3: Personalised Care, Every Step */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <HeartHandshake className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Personalised Care, Every Step
              </span>
            </div>

            {/* Tenet 4: Your Partner in India */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <ShieldCheck className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Your Partner in India
              </span>
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}
