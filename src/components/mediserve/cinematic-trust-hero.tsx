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
  PhoneCall,
  CheckCircle2
} from 'lucide-react'
import { useQuoteStore } from '@/lib/quote-store'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatPrice, cn } from '@/lib/utils'

// Search suggestions for interactive query
const SEARCH_SUGGESTIONS = [
  { name: 'Coronary Artery Bypass (CABG)', category: 'Cardiology', price: 375000, priceUsd: '$4,500', hospital: 'Apollo & Fortis' },
  { name: 'Robotic Total Knee Replacement', category: 'Orthopedics', price: 250000, priceUsd: '$3,000', hospital: 'Max & Manipal' },
  { name: 'Living Donor Liver Transplant', category: 'Transplants', price: 2000000, priceUsd: '$24,000', hospital: 'Medanta & Gleneagles' },
  { name: 'Proton Beam & CyberKnife Oncology', category: 'Oncology', price: 150000, priceUsd: '$1,950', hospital: 'Tata Memorial & Apollo Proton' },
  { name: 'Minimally Invasive Spine Surgery', category: 'Neurosurgery', price: 300000, priceUsd: '$3,600', hospital: 'Medanta The Medicity' },
  { name: 'IVF with ICSI & PGT-A Genetics', category: 'Fertility', price: 125000, priceUsd: '$1,500', hospital: 'Nova IVF & Cloudnine' },
  { name: 'All-on-4 Dental Implants', category: 'Dental', price: 80000, priceUsd: '$950', hospital: 'Apollo White Dental' },
]

const QUICK_CHIPS = [
  { label: 'Cardiology', query: 'CABG Bypass' },
  { label: 'Orthopedics', query: 'Knee Replacement' },
  { label: 'Oncology', query: 'Proton Therapy' },
  { label: 'Transplants', query: 'Liver Transplant' },
  { label: 'Neuro & Spine', query: 'Spine Surgery' },
  { label: 'IVF Fertility', query: 'IVF Treatment' },
]

export function CinematicTrustHero() {
  const { openModal } = useQuoteStore()
  const { currency } = useCurrencyStore()
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Filter suggestions
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return SEARCH_SUGGESTIONS.slice(0, 5)
    return SEARCH_SUGGESTIONS.filter(
      item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.hospital.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  // Handle outside click to close search dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/treatments?search=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchFocused(false)
    } else {
      openModal()
    }
  }

  return (
    <section className="relative w-full bg-[#050b14] text-white overflow-hidden border-b border-[#132338]">
      
      {/* 1. Ambient Background Layer & Subtle Warm Glow */}
      <div className="absolute inset-0 bg-radial from-[#0a182e] via-[#050b14] to-[#03070d] opacity-90 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* 2. Main Container with Grid (Left Typography, Right Empathic Visual) */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: 3D Badge, Headline, Pillars & Search (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-start z-20">
            
            {/* Top 3D Gold Ribbon "30 YEARS OF TRUST & CARE" Badge */}
            <div className="mb-6 flex flex-col items-start">
              <div className="flex items-center gap-3">
                
                {/* 3D Metallic Gold "30" Emblem */}
                <div className="relative w-20 h-16 sm:w-24 sm:h-20 shrink-0">
                  <svg viewBox="0 0 100 80" fill="none" className="w-full h-full drop-shadow-[0_8px_16px_rgba(212,175,55,0.25)]">
                    <defs>
                      <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fae498" />
                        <stop offset="25%" stopColor="#e5a83b" />
                        <stop offset="50%" stopColor="#fff3b0" />
                        <stop offset="75%" stopColor="#c18818" />
                        <stop offset="100%" stopColor="#fae498" />
                      </linearGradient>
                      <linearGradient id="goldShine" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#c18818" stopOpacity="0.2" />
                      </linearGradient>
                      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Numeric "3" with Ribbon Flow */}
                    <path
                      d="M12 18 C12 8, 38 4, 44 18 C48 26, 40 34, 32 37 C42 40, 50 48, 46 60 C40 74, 14 72, 10 60 C9 56, 15 54, 18 57 C22 61, 36 63, 37 54 C38 45, 26 43, 22 43 C18 43, 18 37, 22 37 C26 37, 36 34, 35 25 C34 16, 22 17, 18 20 C15 22, 11 22, 12 18 Z"
                      fill="url(#goldMetallic)"
                      stroke="#875c08"
                      strokeWidth="0.8"
                    />

                    {/* Numeric "0" Interlocked Ribbon Loop */}
                    <path
                      d="M68 12 C52 12, 44 26, 44 40 C44 54, 52 68, 68 68 C84 68, 92 54, 92 40 C92 26, 84 12, 68 12 Z M68 22 C76 22, 80 30, 80 40 C80 50, 76 58, 68 58 C60 58, 56 50, 56 40 C56 30, 60 22, 68 22 Z"
                      fill="url(#goldMetallic)"
                      stroke="#875c08"
                      strokeWidth="0.8"
                    />

                    {/* Bottom Ribbon Loop / Flourish */}
                    <path
                      d="M60 58 Q72 68 88 56 Q80 74 62 66 Z"
                      fill="url(#goldMetallic)"
                      opacity="0.9"
                    />
                  </svg>
                </div>

                {/* Text: YEARS / OF TRUST & CARE */}
                <div className="flex flex-col">
                  <span className="text-sm sm:text-base font-extrabold tracking-widest text-[#f5d77f] font-sans uppercase leading-tight">
                    YEARS
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-3 h-px bg-[#d4af37]/60" />
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-[#e5a83b] uppercase whitespace-nowrap">
                      OF TRUST & CARE
                    </span>
                    <span className="w-3 h-px bg-[#d4af37]/60" />
                  </div>
                </div>

              </div>
            </div>

            {/* Sub-tagline: Gold Shield + TRUSTED MEDICAL CARE NAVIGATION */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#162338]/80 border border-[#d4af37]/30 text-[#e5a83b] text-xs font-extrabold uppercase tracking-widest mb-4 shadow-sm backdrop-blur-md">
              <svg className="w-4 h-4 text-[#e5a83b] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
              <span>TRUSTED MEDICAL CARE NAVIGATION</span>
            </div>

            {/* Main Hero Headline in Editorial Serif Typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white font-serif leading-[1.15] tracking-tight mb-4">
              30 Years of Helping<br />
              Patients Access<br />
              <span className="text-[#e5a83b] bg-gradient-to-r from-[#fae498] via-[#e5a83b] to-[#d4af37] bg-clip-text text-transparent drop-shadow-sm">
                Treatment in India.
              </span>
            </h1>

            {/* Gold Accent Divider Line */}
            <div className="w-16 h-1 bg-gradient-to-r from-[#e5a83b] to-[#d4af37] rounded-full mb-5 shadow-[0_0_12px_rgba(229,168,59,0.5)]" />

            {/* Narrative Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-xl mb-7">
              Helping international patients find the right specialists, hospitals and treatment options in India with expert guidance and end-to-end support.
            </p>

            {/* 4 Gold Circular Guidance Pillars (2x2 on mobile, 4x1 on desktop) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 w-full mb-8 pt-2">
              
              {/* 1. Expert Specialist Guidance */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/60 bg-[#162338]/90 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.15)] text-[#f5d77f]">
                  {/* Doctor Specialist Silhouette */}
                  <svg className="w-5 h-5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M19 11v6" />
                    <path d="M22 14h-6" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Expert</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Specialist Guidance</span>
                </div>
              </div>

              {/* 2. Curated Top Hospitals */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/60 bg-[#162338]/90 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.15)] text-[#f5d77f]">
                  {/* Hospital Skyscraper */}
                  <svg className="w-5 h-5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <path d="M9 22v-4h6v4" />
                    <path d="M8 6h.01" /><path d="M16 6h.01" />
                    <path d="M8 10h.01" /><path d="M16 10h.01" />
                    <path d="M8 14h.01" /><path d="M16 14h.01" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Curated</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Top Hospitals Across India</span>
                </div>
              </div>

              {/* 3. Transparent Treatment Options */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/60 bg-[#162338]/90 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.15)] text-[#f5d77f]">
                  {/* Hands with Heart */}
                  <svg className="w-5 h-5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">Transparent</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Treatment Options</span>
                </div>
              </div>

              {/* 4. End-to-End Care Support */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full border border-[#d4af37]/60 bg-[#162338]/90 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(212,175,55,0.15)] text-[#f5d77f]">
                  {/* Headset Support */}
                  <svg className="w-5 h-5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#fae498] leading-tight">End-to-End</span>
                  <span className="text-[11px] text-slate-300 leading-tight">Care Support</span>
                </div>
              </div>

            </div>

            {/* Interactive Search & Direct Consultation Actions */}
            <div className="w-full max-w-xl relative" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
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
                    placeholder="Search procedure, specialty or hospital (e.g. Heart Bypass, Knee Replacement)..."
                    className="w-full pl-12 pr-4 py-3.5 bg-[#091526]/90 border border-[#d4af37]/40 focus:border-[#e5a83b] rounded-xl text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/30 transition-all shadow-inner"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 p-1 text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => openModal(searchQuery || 'General Medical Inquiry')}
                  className="ml-2.5 px-5 py-3.5 bg-gradient-to-r from-[#d4af37] to-[#e5a83b] hover:from-[#e5a83b] hover:to-[#fae498] text-[#050b14] font-bold text-sm rounded-xl shadow-[0_4px_16px_rgba(212,175,55,0.3)] hover:shadow-[0_6px_20px_rgba(212,175,55,0.45)] transition-all shrink-0 flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                <span className="text-[11px] font-semibold text-[#f5d77f]/80 uppercase tracking-wider mr-1">Popular:</span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip.query)
                      setIsSearchFocused(true)
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-[#132238]/90 hover:bg-[#1e3454] border border-[#d4af37]/30 hover:border-[#e5a83b]/60 text-[11px] text-slate-300 hover:text-white transition-all cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Search Suggestions Dropdown */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#091526] border border-[#d4af37]/40 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 overflow-hidden backdrop-blur-xl divide-y divide-slate-800">
                  <div className="p-2.5 bg-[#050b14]/90 text-xs font-bold text-[#f5d77f] flex items-center justify-between">
                    <span>Recommended Procedures in India</span>
                    <span className="text-[10px] text-slate-400">Zero Agency Markup</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto divide-y divide-slate-800/60">
                    {filteredSuggestions.map((item) => (
                      <div
                        key={item.name}
                        onClick={() => {
                          setSearchQuery(item.name)
                          setIsSearchFocused(false)
                          openModal(item.name)
                        }}
                        className="p-3 hover:bg-[#13243c] transition-colors cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-sm font-semibold text-white group-hover:text-[#fae498] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {item.hospital} · <span className="text-emerald-400 font-medium">{item.category}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-bold text-[#fae498]">
                            {currency === 'INR' ? formatPrice(item.price, 'INR') : item.priceUsd}
                          </div>
                          <div className="text-[10px] text-slate-400">Est. starting</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: Cinematic Empathic Doctor & Patient Photographic Visual (5 Cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center z-10 mt-6 lg:mt-0">
            <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] rounded-3xl overflow-hidden border border-[#d4af37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(212,175,55,0.15)] group">
              
              {/* Main Doctor & Patient Care Photography */}
              <Image
                src="/images/hero-doctor-care.webp"
                alt="30 Years of Trusted Medical Care Navigation - Doctor comforting patient"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Multi-Layered Cinematic Vignette and Gold Light Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050b14]/60 via-transparent to-[#050b14]/40" />
              
              {/* Top Floating Badge on Image */}
              <div className="absolute top-4 right-4 bg-[#050b14]/85 border border-[#d4af37]/40 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-[#fae498]">NABH & JCI Network</span>
              </div>

              {/* Bottom Card Overlay on Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#050b14]/90 border border-[#d4af37]/30 backdrop-blur-md p-3.5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#fae498] shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Direct Hospital Billing</div>
                    <div className="text-[11px] text-slate-300">Zero Patient Coordination Fee</div>
                  </div>
                </div>
                <button
                  onClick={() => openModal()}
                  className="px-3 py-1.5 bg-[#d4af37] hover:bg-[#e5a83b] text-[#050b14] text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Inquire
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 3. Full-Width Bottom Reassurance Strip matching Image #1 */}
      <div className="relative w-full bg-[#03070d] border-t border-[#1a2d47] py-4 sm:py-5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#1a2d47]">
            
            {/* Pillar 1: 30 Years of Experience */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Clock className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                30 Years of Experience
              </span>
            </div>

            {/* Pillar 2: Patients from 45+ Countries */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Globe className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Patients from 45+ Countries
              </span>
            </div>

            {/* Pillar 3: Personalised Care, Every Step */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <HeartHandshake className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Personalised Care, Every Step
              </span>
            </div>

            {/* Pillar 4: Your Partner in India */}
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
