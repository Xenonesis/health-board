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

export function PulseFitHero({
  programs = [],
  className,
  style,
}: PulseFitHeroProps) {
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
        "relative w-full flex flex-col text-white transition-colors p-0 m-0 overflow-hidden bg-[#070407]",
        className
      )}
      style={{
        backgroundPosition: "center",
        backgroundImage: `url("/anygradient-noise.svg"), radial-gradient(circle at 85% 20%, rgba(225, 29, 72, 0.12) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(217, 119, 6, 0.1) 0%, transparent 60%), linear-gradient(180deg in srgb, #050205 0.00%, #0d040a 25.00%, #170410 50.00%, #0f030a 75.00%, #050205 100.00%)`,
        backgroundSize: "540px 540px, auto, auto, auto",
        backgroundRepeat: "repeat, no-repeat, no-repeat, no-repeat",
        ...style,
      }}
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
      <div className="relative z-30 w-full max-w-4xl mx-auto px-4 sm:px-6 -mt-3 sm:-mt-6 lg:-mt-8 mb-4">
        
        {/* Double-Bezel Interactive Search Box */}
        <div ref={searchRef} className="relative w-full">
          {/* Outer Bezel */}
          <div className="p-1 sm:p-1.5 rounded-[14px] sm:rounded-[16px] bg-black/90 backdrop-blur-2xl border border-amber-400/40 shadow-[0_16px_50px_rgba(0,0,0,0.95),0_0_30px_rgba(245,158,11,0.25)] ring-1 ring-white/20">
            
            {/* Inner Search Field */}
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-[10px] sm:rounded-[12px] bg-[#0c050b]/95 border border-white/10">
              
              <div className="flex items-center gap-2.5 flex-1 w-full px-3 py-1.5">
                <Search className="h-4 sm:h-5 w-4 sm:w-5 text-amber-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search 150+ procedures (e.g. Knee Replacement, Cardiac Bypass, Liver Transplant, IVF)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="flex-1 bg-transparent text-xs sm:text-sm md:text-base text-white placeholder:text-white/55 focus:outline-none"
                  aria-label="Search procedures and hospitals"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="p-1 rounded text-white/60 hover:text-white"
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
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-[8px] bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-500 hover:to-rose-400 text-white text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href="https://wa.me/919810147453?text=Hello%20MediserveIndia%20Team,%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-[8px] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/60 text-[#25D366] text-xs sm:text-sm font-bold transition-all active:scale-95 cursor-pointer"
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
                className="absolute left-0 right-0 top-full mt-2 rounded-[12px] bg-[#120710]/95 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden z-50 p-3 space-y-2 text-left"
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                    {searchQuery ? `Matching Procedures (${filteredSuggestions.length})` : "Popular Surgeries with Price Estimates"}
                  </span>
                  <span className="text-[10px] text-white/60 font-mono">Verified Doctor Opinion &lt; 24h</span>
                </div>

                <div className="max-h-64 overflow-y-auto space-y-1 divide-y divide-white/5">
                  {filteredSuggestions.slice(0, 5).map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setIsSearchFocused(false)
                        openModal(item.name)
                      }}
                      className="w-full text-left p-2.5 rounded-[6px] hover:bg-white/10 transition-colors flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-7 w-7 rounded-[4px] bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-300 shrink-0 group-hover:scale-105 transition-transform">
                          <Heart className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white group-hover:text-amber-200 transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-white/60">
                            {item.hospital} · <span className="text-amber-300 font-mono">{item.category}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-mono font-bold text-white">
                          {currency === "USD" ? item.priceUsd : formatPrice(item.price, "INR")}
                        </div>
                        <div className="text-[9px] text-emerald-400 font-medium">Save ~80%</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => router.push("/treatments")}
                    className="text-[11px] text-amber-300 hover:text-white underline font-medium cursor-pointer"
                  >
                    View all 150+ treatments →
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal(searchQuery || undefined)}
                    className="text-[11px] text-white/80 hover:text-white font-medium cursor-pointer"
                  >
                    Submit custom medical inquiry →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2.5">
            <span className="text-[11px] text-white/60 font-mono mr-1">Popular:</span>
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setSearchQuery(chip.query)
                  setIsSearchFocused(true)
                }}
                className="px-2.5 py-0.5 rounded-full bg-black/70 hover:bg-white/15 border border-white/15 text-[11px] text-white/90 hover:text-white font-medium transition-all cursor-pointer shadow-xs"
              >
                {chip.label}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Program / Speciality Cards Continuous Ticker Carousel */}
      {programs.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden py-4 sm:py-5 border-t border-white/10 bg-black/40 mt-4 sm:mt-6">
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-r from-[#050205] to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-l from-[#050205] to-transparent" />

          {/* Scrolling Ticker Container */}
          <motion.div
            className="flex gap-4 sm:gap-6 w-max"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 38,
              ease: "linear",
            }}
            whileHover={{ transition: { duration: 70 } }}
          >
            {/* Duplicate list to enable continuous looping */}
            {[...programs, ...programs].map((prog, idx) => (
              <div
                key={idx}
                onClick={prog.onClick}
                className="group relative flex-shrink-0 w-64 sm:w-72 h-28 sm:h-32 rounded-[8px] overflow-hidden border border-white/15 bg-black/60 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:border-amber-400/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] hover:-translate-y-0.5"
              >
                {/* Image Background */}
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

                {/* Card Content */}
                <div className="relative z-10 h-full p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-semibold px-2 py-0.5 rounded-[4px] bg-white/15 text-amber-200 border border-white/10 uppercase tracking-wider">
                      {prog.category}
                    </span>
                    {prog.badge && (
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                        {prog.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-amber-200 transition-colors line-clamp-1">
                      {prog.title}
                    </h4>
                    {prog.subtitle && (
                      <p className="text-[10px] text-white/70 font-mono mt-0.5 line-clamp-1">
                        {prog.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  )
}
