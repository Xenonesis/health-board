'use client'

import React, { useState, useEffect, useMemo, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn, formatPrice } from "@/lib/utils"
import {
  ArrowRight,
  Search,
  Heart,
  MessageCircle,
  X
} from "lucide-react"
import { useCurrencyStore } from "@/lib/currency-store"
import { useQuoteStore } from "@/lib/quote-store"
import { useRouter } from "next/navigation"

export interface NavigationItem {
  label: string
  hasDropdown?: boolean
  onClick?: () => void
}

export interface ProgramCard {
  image: string
  fallbackImage?: string
  category: string
  title: string
  subtitle?: string
  badge?: string
  onClick?: () => void
}

export interface PulseFitHeroProps {
  showHeader?: boolean
  logo?: React.ReactNode
  navigation?: NavigationItem[]
  ctaButton?: {
    label: string
    onClick: () => void
  }
  primaryAction?: {
    label: string
    onClick: () => void
  }
  secondaryAction?: {
    label: string
    onClick: () => void
  }
  disclaimer?: string
  programs?: ProgramCard[]
  className?: string
  style?: React.CSSProperties
}

const SEARCH_SUGGESTIONS = [
  { name: "Robotic Total Knee Replacement", category: "Orthopedics", price: 180000, priceUsd: "$2,350", hospital: "Max & Fortis", slug: "knee-replacement" },
  { name: "Coronary Artery Bypass (CABG)", category: "Cardiology", price: 240000, priceUsd: "$3,100", hospital: "Apollo & Medanta", slug: "cardiac-bypass" },
  { name: "Living Donor Liver Transplant", category: "Transplants", price: 850000, priceUsd: "$11,000", hospital: "Gleneagles & Fortis", slug: "liver-transplant" },
  { name: "Proton Beam & CyberKnife Radiotherapy", category: "Oncology", price: 150000, priceUsd: "$1,950", hospital: "Tata & Apollo Proton", slug: "proton-therapy" },
  { name: "Brain Tumor Craniotomy & Navigation", category: "Neurosurgery", price: 290000, priceUsd: "$3,800", hospital: "Medanta The Medicity", slug: "brain-tumor" },
  { name: "Laparoscopic Bariatric Sleeve", category: "Bariatric", price: 210000, priceUsd: "$2,750", hospital: "Manipal & Apollo", slug: "bariatric-surgery" },
  { name: "IVF with ICSI & Genetic Screening", category: "Fertility", price: 175000, priceUsd: "$2,250", hospital: "Cloudnine & Nova", slug: "ivf-treatment" },
]

const QUICK_CHIPS = [
  { label: "Cardiology", query: "Bypass CABG" },
  { label: "Orthopedics", query: "Knee Replacement" },
  { label: "Oncology", query: "Proton Beam" },
  { label: "Transplants", query: "Liver Transplant" },
  { label: "Neurosurgery", query: "Brain Tumor" },
  { label: "IVF Fertility", query: "IVF" },
]

const DEFAULT_SPECIALTY_PROGRAMS: ProgramCard[] = [
  {
    image: "/images/section images/cardiology-banner.webp",
    fallbackImage: "/images/section images/cardiology-banner.jpeg",
    category: "CARDIOLOGY",
    title: "Cardiology & Heart Surgery",
  },
  {
    image: "/images/section images/oncology-banner.webp",
    fallbackImage: "/images/section images/oncology-banner.jpeg",
    category: "ONCOLOGY",
    title: "Oncology & Cancer Care",
  },
  {
    image: "/images/section images/cosmetic-surgery-banner.webp",
    fallbackImage: "/images/section images/cosmetic-surgery-banner.jpeg",
    category: "COSMETIC SURGERY",
    title: "Cosmetic & Plastic Surgery",
  },
  {
    image: "/images/section images/gastroenterology-banner.webp",
    fallbackImage: "/images/section images/gastroenterology-banner.jpeg",
    category: "GASTROENTEROLOGY",
    title: "Bariatric & Gastroenterology",
  },
  {
    image: "/images/section images/ophthalmology-banner.webp",
    fallbackImage: "/images/section images/ophthalmology-banner.jpeg",
    category: "OPHTHALMOLOGY",
    title: "Ophthalmology & Eye Surgery",
  },
  {
    image: "/images/section images/organ-transplant-banner.webp",
    fallbackImage: "/images/section images/organ-transplant-banner.jpeg",
    category: "TRANSPLANTS",
    title: "Organ Transplants (Liver, Kidney, Heart)",
  },
  {
    image: "/images/section images/orthopaedics-banner.webp",
    fallbackImage: "/images/section images/orthopaedics-banner.jpeg",
    category: "ORTHOPAEDICS",
    title: "Robotic Joint Replacement",
  },
  {
    image: "/images/section images/ivf-fertility-banner.webp",
    fallbackImage: "/images/section images/ivf-fertility-banner.jpeg",
    category: "IVF & FERTILITY",
    title: "IVF & Advanced Fertility Care",
  },
  {
    image: "/images/section images/neuro-spine-banner.webp",
    fallbackImage: "/images/section images/neuro-spine-banner.jpeg",
    category: "NEURO & SPINE",
    title: "Spine & Neuro Surgery",
  },
  {
    image: "/images/section images/dental-surgery-banner.webp",
    fallbackImage: "/images/section images/dental-surgery-banner.jpeg",
    category: "DENTAL CARE",
    title: "Dental Implants & Smile Restoration",
  },
  {
    image: "/images/section images/urology-nephrology-banner.webp",
    fallbackImage: "/images/section images/urology-nephrology-banner.jpeg",
    category: "UROLOGY",
    title: "Urology & Kidney Care",
  },
  {
    image: "/images/section images/pediatric-cardiac-banner.webp",
    fallbackImage: "/images/section images/pediatric-cardiac-banner.jpeg",
    category: "PEDIATRICS",
    title: "Pediatric Care & Surgery",
  },
  {
    image: "/images/section images/bone-marrow-transplant-banner.webp",
    fallbackImage: "/images/section images/bone-marrow-transplant-banner.jpeg",
    category: "HEMATOLOGY",
    title: "Bone Marrow & Stem Cell Transplant",
  },
  {
    image: "/images/section images/ent-cochlear-banner.webp",
    fallbackImage: "/images/section images/ent-cochlear-banner.jpeg",
    category: "ENT CARE",
    title: "ENT & Cochlear Implant Surgery",
  },
]

export function PulseFitHero({
  programs,
  className,
  style,
}: PulseFitHeroProps) {
  const displayPrograms = programs && programs.length > 0 ? programs : DEFAULT_SPECIALTY_PROGRAMS
  const { currency } = useCurrencyStore()
  const { openModal } = useQuoteStore()
  const router = useRouter()

  // Interactive Smart Search State
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Filter suggestions
  const filteredSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return SEARCH_SUGGESTIONS
    const q = searchQuery.toLowerCase()
    return SEARCH_SUGGESTIONS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.hospital.toLowerCase().includes(q)
    )
  }, [searchQuery])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <section
      className={cn(
        "relative w-full flex flex-col text-slate-900 dark:text-white transition-colors p-0 m-0 overflow-hidden bg-[#f4f7fa] dark:bg-[#060b11]",
        className
      )}
      role="banner"
      aria-label="Hero section"
    >
      {/* 1. Full-Bleed 100% Edge-to-Edge Hero Image Banner (Zero Side Gaps) */}
      <div className="relative w-full p-0 m-0">
        <picture className="w-full block">
          <source srcSet="/hero.webp" type="image/webp" />
          <img
            src="/hero.png"
            alt="30 Years of Helping Patients Access Treatment in India - MediserveIndia"
            className="w-full h-auto block select-none"
            priority="true"
          />
        </picture>
      </div>

      {/* 2. Interactive Search & Instant Conversion Actions Bar */}
      <div className="relative z-30 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-2">
        
        {/* Double-Bezel Interactive Search Box */}
        <div ref={searchRef} className="relative w-full">
          {/* Outer Bezel */}
          <div className="p-1 sm:p-1.5 rounded-2xl bg-white/95 dark:bg-[#0b1420]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-sky-500/30 shadow-[0_16px_50px_rgba(0,0,0,0.06),0_0_25px_rgba(14,165,233,0.08)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.85),0_0_25px_rgba(14,165,233,0.15)] ring-1 ring-slate-900/5 dark:ring-white/15 transition-colors">
            
            {/* Inner Search Field */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-xl bg-slate-50/90 dark:bg-[#060c14]/95 border border-slate-200/80 dark:border-white/10 transition-colors">
              
              <div className="flex items-center gap-2.5 flex-1 w-full px-3 py-1.5">
                <Search className="h-4 sm:h-5 w-4 sm:w-5 text-sky-600 dark:text-sky-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search 150+ procedures (e.g. Knee Replacement, Cardiac Bypass, Liver Transplant, IVF)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="flex-1 bg-transparent text-xs sm:text-sm md:text-base text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none"
                  aria-label="Search procedures and hospitals"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="p-1 rounded text-slate-400 hover:text-slate-700 dark:text-white/60 dark:hover:text-white transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Direct Action Buttons */}
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
                <button
                  type="button"
                  onClick={() => openModal(searchQuery || undefined)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-500 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-sky-900/30 active:scale-95 cursor-pointer"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href="https://wa.me/919810147453?text=Hello%20MediserveIndia%20Team,%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-emerald-500/15 dark:bg-[#25D366]/20 hover:bg-emerald-500/25 dark:hover:bg-[#25D366]/30 border border-emerald-500/40 dark:border-[#25D366]/50 text-emerald-700 dark:text-[#25D366] text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  <span className="hidden md:inline">WhatsApp Desk</span>
                </a>
              </div>

            </div>
          </div>

          {/* Search Suggestions Dropdown */}
          <AnimatePresence>
            {isSearchFocused && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 top-full mt-2 rounded-xl bg-white/98 dark:bg-[#09121d]/98 backdrop-blur-2xl border border-slate-200 dark:border-sky-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden z-50 p-3 space-y-2 text-left"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10 text-xs">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sky-700 dark:text-amber-300 font-semibold">
                    {searchQuery ? `Matching Procedures (${filteredSuggestions.length})` : "Popular Surgeries with Price Estimates"}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-white/60 font-mono">Verified Doctor Opinion &lt; 24h</span>
                </div>

                <div className="max-h-64 overflow-y-auto space-y-1 divide-y divide-slate-100 dark:divide-white/5">
                  {filteredSuggestions.slice(0, 5).map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setIsSearchFocused(false)
                        openModal(item.name)
                      }}
                      className="w-full text-left p-2.5 rounded-[6px] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-[4px] bg-rose-500/10 dark:bg-rose-500/20 border border-rose-500/20 dark:border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-300 shrink-0 group-hover:scale-105 transition-transform">
                          <Heart className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-amber-200 transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-white/60">
                            {item.hospital} · <span className="text-sky-600 dark:text-amber-300 font-mono">{item.category}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                          {currency === "USD" ? item.priceUsd : formatPrice(item.price, "INR")}
                        </div>
                        <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-medium">Save ~80%</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => router.push("/treatments")}
                    className="text-[11px] text-sky-700 dark:text-amber-300 hover:underline font-medium cursor-pointer"
                  >
                    View all 150+ treatments →
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal(searchQuery || undefined)}
                    className="text-[11px] text-slate-600 dark:text-white/80 hover:text-slate-900 dark:hover:text-white font-medium cursor-pointer"
                  >
                    Submit custom medical inquiry →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mr-1">Popular:</span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setSearchQuery(chip.query)
                  setIsSearchFocused(true)
                }}
                className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300/80 dark:border-slate-700/60 hover:border-sky-500/50 dark:hover:border-sky-400/40 text-[11px] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium transition-all cursor-pointer shadow-xs"
              >
                {chip.label}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* 3. "Before You Choose Your Care, Know Who's Guiding You" Section (High-Aesthetic Light & Dark UI/UX) */}
      <div className="relative z-20 w-full bg-[#faf7f2] dark:bg-[#050912] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#ebe4dc] dark:border-slate-800/80 my-4 text-slate-900 dark:text-slate-100 transition-colors relative overflow-hidden">
        {/* Subtle Dark Mode Atmospheric Ambient Glows */}
        <div className="hidden dark:block absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="hidden dark:block absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative max-w-6xl mx-auto z-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-serif font-normal tracking-tight text-[#111c2e] dark:text-white leading-tight">
              Before You Choose Your Care, <br className="hidden sm:inline" />
              <span className="text-[#2563eb] dark:text-sky-400 font-serif font-medium drop-shadow-[0_0_24px_rgba(56,189,248,0.3)]">
                Know Who&apos;s Guiding You.
              </span>
            </h2>
            {/* Accent Line */}
            <div className="w-14 h-0.5 bg-[#f0a58f] dark:bg-gradient-to-r dark:from-sky-400 dark:via-teal-300 dark:to-indigo-400 mx-auto mt-4 mb-4 rounded-full shadow-[0_0_10px_rgba(240,165,143,0.5)] dark:shadow-[0_0_12px_rgba(56,189,248,0.4)]" />
            <p className="text-xs sm:text-sm text-[#556377] dark:text-slate-300 font-normal leading-relaxed">
              Four questions every international patient should ask before travelling for treatment.
            </p>
          </div>

          {/* 4 Guidance Question Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            
            {/* Card 01 - Trust (Sky Blue Theme) */}
            <div className="relative flex flex-col items-center justify-between text-center p-6 sm:p-7 pt-7 pb-8 rounded-[22px] bg-white dark:bg-[#0b1424]/90 backdrop-blur-xl border border-[#ebe4dc] dark:border-sky-500/20 dark:ring-1 dark:ring-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.035)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(56,189,248,0.22)] dark:hover:border-sky-400/60 dark:hover:bg-[#0f1b30] hover:-translate-y-2 transition-all duration-300 group h-full">
              <span className="absolute top-4 left-4 font-mono text-[11px] font-bold text-[#c25e3e] dark:text-sky-300 bg-[#fae9e2] dark:bg-sky-950/80 px-2.5 py-0.5 rounded-md border border-transparent dark:border-sky-500/40 dark:shadow-[0_0_12px_rgba(56,189,248,0.25)] transition-colors">
                01
              </span>
              <div className="w-full flex flex-col items-center">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#fae9e2] dark:bg-sky-500/10 border border-transparent dark:border-sky-500/30 dark:shadow-[0_0_24px_rgba(56,189,248,0.2)] flex items-center justify-center mb-5 mx-auto group-hover:scale-105 group-hover:dark:border-sky-400/60 transition-all duration-300">
                  <svg className="w-9 h-9 text-[#c25e3e] dark:text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div className="min-h-[58px] sm:min-h-[64px] flex items-center justify-center">
                  <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#111c2e] dark:text-white leading-snug">
                    Why should I trust Mediserve?
                  </h3>
                </div>
                <div className="w-8 h-0.5 bg-[#f0a58f] dark:bg-sky-400/80 mx-auto my-3.5 rounded-full dark:shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
              </div>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-slate-300 leading-relaxed mt-auto">
                <strong className="font-semibold text-[#111c2e] dark:text-white">30 years of experience</strong> in medical travel and patient care.
              </p>
            </div>

            {/* Card 02 - Selection (Teal / Emerald Theme) */}
            <div className="relative flex flex-col items-center justify-between text-center p-6 sm:p-7 pt-7 pb-8 rounded-[22px] bg-white dark:bg-[#0b1424]/90 backdrop-blur-xl border border-[#ebe4dc] dark:border-teal-500/20 dark:ring-1 dark:ring-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.035)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(20,184,166,0.22)] dark:hover:border-teal-400/60 dark:hover:bg-[#0f1b30] hover:-translate-y-2 transition-all duration-300 group h-full">
              <span className="absolute top-4 left-4 font-mono text-[11px] font-bold text-[#c25e3e] dark:text-teal-300 bg-[#fae9e2] dark:bg-teal-950/80 px-2.5 py-0.5 rounded-md border border-transparent dark:border-teal-500/40 dark:shadow-[0_0_12px_rgba(20,184,166,0.25)] transition-colors">
                02
              </span>
              <div className="w-full flex flex-col items-center">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#fae9e2] dark:bg-teal-500/10 border border-transparent dark:border-teal-500/30 dark:shadow-[0_0_24px_rgba(20,184,166,0.2)] flex items-center justify-center mb-5 mx-auto group-hover:scale-105 group-hover:dark:border-teal-400/60 transition-all duration-300">
                  <svg className="w-9 h-9 text-[#c25e3e] dark:text-teal-400 drop-shadow-[0_0_8px_rgba(20,184,166,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <circle cx="12" cy="11" r="2.5" />
                    <path d="M7.5 18a4.5 4.5 0 0 1 9 0" />
                  </svg>
                </div>
                <div className="min-h-[58px] sm:min-h-[64px] flex items-center justify-center">
                  <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#111c2e] dark:text-white leading-snug">
                    How do you choose the right doctor &amp; hospital?
                  </h3>
                </div>
                <div className="w-8 h-0.5 bg-[#f0a58f] dark:bg-teal-400/80 mx-auto my-3.5 rounded-full dark:shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
              </div>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-slate-300 leading-relaxed mt-auto">
                Our <strong className="font-semibold text-[#111c2e] dark:text-white">MSSM</strong> evaluates the specialist and <strong className="font-semibold text-[#111c2e] dark:text-white">MVI</strong> evaluates the hospital for your exact case.
              </p>
            </div>

            {/* Card 03 - Support (Indigo / Blue Theme) */}
            <div className="relative flex flex-col items-center justify-between text-center p-6 sm:p-7 pt-7 pb-8 rounded-[22px] bg-white dark:bg-[#0b1424]/90 backdrop-blur-xl border border-[#ebe4dc] dark:border-indigo-500/20 dark:ring-1 dark:ring-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.035)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(99,102,241,0.22)] dark:hover:border-indigo-400/60 dark:hover:bg-[#0f1b30] hover:-translate-y-2 transition-all duration-300 group h-full">
              <span className="absolute top-4 left-4 font-mono text-[11px] font-bold text-[#c25e3e] dark:text-indigo-300 bg-[#fae9e2] dark:bg-indigo-950/80 px-2.5 py-0.5 rounded-md border border-transparent dark:border-indigo-500/40 dark:shadow-[0_0_12px_rgba(99,102,241,0.25)] transition-colors">
                03
              </span>
              <div className="w-full flex flex-col items-center">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#fae9e2] dark:bg-indigo-500/10 border border-transparent dark:border-indigo-500/30 dark:shadow-[0_0_24px_rgba(99,102,241,0.2)] flex items-center justify-center mb-5 mx-auto group-hover:scale-105 group-hover:dark:border-indigo-400/60 transition-all duration-300">
                  <svg className="w-9 h-9 text-[#c25e3e] dark:text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4.5c-1.5-2-4.5-2-6 0-1.8 2.2-.5 4.5 2 6.5l4 3.5 4-3.5c2.5-2 3.8-4.3 2-6.5-1.5-2-4.5-2-6 0z" />
                    <path d="M18 11.5l2.5 1.5c1 .6 1.5 1.7 1.5 2.8 0 2-1.7 3.7-3.7 3.7H15" />
                    <path d="M6 11.5L3.5 13c-1 .6-1.5 1.7-1.5 2.8 0 2 1.7 3.7 3.7 3.7H9" />
                    <path d="M9 19.5l3 2.5 3-2.5" />
                  </svg>
                </div>
                <div className="min-h-[58px] sm:min-h-[64px] flex items-center justify-center">
                  <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#111c2e] dark:text-white leading-snug">
                    Will someone support me after I arrive?
                  </h3>
                </div>
                <div className="w-8 h-0.5 bg-[#f0a58f] dark:bg-indigo-400/80 mx-auto my-3.5 rounded-full dark:shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
              </div>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-slate-300 leading-relaxed mt-auto">
                From airport pickup and your first appointment to your <strong className="font-semibold text-[#111c2e] dark:text-white">journey home</strong>.
              </p>
            </div>

            {/* Card 04 - Cost (Amber / Gold Theme) */}
            <div className="relative flex flex-col items-center justify-between text-center p-6 sm:p-7 pt-7 pb-8 rounded-[22px] bg-white dark:bg-[#0b1424]/90 backdrop-blur-xl border border-[#ebe4dc] dark:border-amber-500/20 dark:ring-1 dark:ring-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.035)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_30px_rgba(245,158,11,0.22)] dark:hover:border-amber-400/60 dark:hover:bg-[#0f1b30] hover:-translate-y-2 transition-all duration-300 group h-full">
              <span className="absolute top-4 left-4 font-mono text-[11px] font-bold text-[#c25e3e] dark:text-amber-300 bg-[#fae9e2] dark:bg-amber-950/80 px-2.5 py-0.5 rounded-md border border-transparent dark:border-amber-500/40 dark:shadow-[0_0_12px_rgba(245,158,11,0.25)] transition-colors">
                04
              </span>
              <div className="w-full flex flex-col items-center">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#fae9e2] dark:bg-amber-500/10 border border-transparent dark:border-amber-500/30 dark:shadow-[0_0_24px_rgba(245,158,11,0.2)] flex items-center justify-center mb-5 mx-auto group-hover:scale-105 group-hover:dark:border-amber-400/60 transition-all duration-300">
                  <svg className="w-9 h-9 text-[#c25e3e] dark:text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <circle cx="14" cy="15.5" r="3.5" />
                    <path d="M12.8 14.3h2.4" />
                    <path d="M12.8 15.3h2.4" />
                    <path d="M12.8 15.3c.7 0 1.2.3 1.2.8s-.5.8-1.2.8h-1.2l2.2 2" />
                  </svg>
                </div>
                <div className="min-h-[58px] sm:min-h-[64px] flex items-center justify-center">
                  <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#111c2e] dark:text-white leading-snug">
                    What will it cost?
                  </h3>
                </div>
                <div className="w-8 h-0.5 bg-[#f0a58f] dark:bg-amber-400/80 mx-auto my-3.5 rounded-full dark:shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
              </div>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-slate-300 leading-relaxed mt-auto">
                <strong className="font-semibold text-[#111c2e] dark:text-white">Clarity</strong> before you travel with upfront, transparent cost estimates.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Program / Speciality Cards Continuous Ticker Carousel */}
      {displayPrograms.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden py-5 sm:py-7 border-t border-slate-200/90 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-950/40 mt-4 sm:mt-6 transition-colors">
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-32 pointer-events-none bg-gradient-to-r from-[#faf7f2] dark:from-[#050912] to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-32 pointer-events-none bg-gradient-to-l from-[#faf7f2] dark:from-[#050912] to-transparent" />
          
          {/* Scrolling Ticker Container */}
          <motion.div
            className="flex gap-4 sm:gap-6 w-max"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 42,
              ease: "linear",
            }}
            whileHover={{ transition: { duration: 80 } }}
          >
            {/* Duplicate list to enable continuous looping */}
            {[...displayPrograms, ...displayPrograms].map((prog, idx) => (
              <div
                key={idx}
                onClick={prog.onClick}
                className="group relative flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-[330px] aspect-[1.5/1] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/15 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-300 hover:border-sky-500/60 dark:hover:border-sky-400/60 hover:scale-[1.03] hover:-translate-y-1"
              >
                {/* Full Specialty Card Image */}
                <img
                  src={prog.image}
                  alt={prog.title || "Medical Specialty"}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    if (prog.fallbackImage && e.currentTarget.src !== prog.fallbackImage) {
                      e.currentTarget.src = prog.fallbackImage
                    }
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  )
}
