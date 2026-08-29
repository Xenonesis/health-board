'use client'

import React, { useState, useEffect, useMemo, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn, formatPrice } from "@/lib/utils"
import {
  ArrowRight,
  ChevronDown,
  Search,
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  Building2,
  Stethoscope,
  Heart,
  Activity,
  Plane,
  DollarSign,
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
  pillBadge?: {
    text: string
    highlight?: string
    icon?: React.ReactNode
  }
  title: React.ReactNode
  subtitle: React.ReactNode
  primaryAction?: {
    label: string
    onClick: () => void
  }
  secondaryAction?: {
    label: string
    onClick: () => void
  }
  disclaimer?: string
  socialProof?: {
    avatars: string[]
    text: string
  }
  programs?: ProgramCard[]
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

const LIVE_TICKER_ITEMS = [
  {
    icon: "🟢",
    text: "Dr. Ashok Seth reviewed a cardiology case",
    time: "6m ago",
    location: "Nairobi, Kenya",
    highlight: "Apollo Hospitals",
  },
  {
    icon: "⚡",
    text: "Medical Visa invitation letter issued",
    time: "12m ago",
    location: "Muscat, Oman",
    highlight: "Fortis Escorts",
  },
  {
    icon: "⭐️",
    text: "4.9/5 Rating from 12,500+ international patients",
    time: "Verified",
    location: "45+ Countries",
    highlight: "NABH / JCI Network",
  },
  {
    icon: "🛡️",
    text: "Zero patient coordinator fees · Direct billing",
    time: "Guaranteed",
    location: "Delhi, Mumbai, Chennai",
    highlight: "< 24h SLA",
  },
]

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
]

export function PulseFitHero({
  showHeader = false,
  logo = "MediserveIndia",
  navigation = [],
  ctaButton,
  pillBadge,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  disclaimer,
  socialProof,
  programs = [],
  className,
  style,
  children,
}: PulseFitHeroProps) {
  const { currency } = useCurrencyStore()
  const { openModal } = useQuoteStore()
  const router = useRouter()

  // Auto-rotating ticker state
  const [tickerIndex, setTickerIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % LIVE_TICKER_ITEMS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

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

  const currentTicker = LIVE_TICKER_ITEMS[tickerIndex]

  return (
    <section
      className={cn(
        "relative w-full flex flex-col text-white transition-colors pt-18 sm:pt-22 lg:pt-26 pb-12 overflow-hidden",
        className
      )}
      style={{
        backgroundPosition: "center",
        backgroundImage: `url("/anygradient-noise.svg"), linear-gradient(180deg in srgb, #000000 0.00%, #080206 10.00%, #15020e 22.00%, #3d0321 36.00%, #70083c 50.00%, #a30e56 64.00%, #c41564 76.00%, #e11d48 84.00%, #9f1239 90.00%, #3e041f 96.00%, #000000 100.00%)`,
        backgroundSize: "540px 540px, auto",
        backgroundRepeat: "repeat, no-repeat",
        backgroundBlendMode: "soft-light, normal",
        ...style,
      }}
      role="banner"
      aria-label="Hero section"
    >
      {/* Ambient Radial Mesh Glows (Cinematic Depth) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-pink-500/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-purple-600/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[300px] bg-rose-500/15 blur-[110px] rounded-full pointer-events-none" />

      {/* Standalone Header if needed */}
      {showHeader && (
        <header className="relative z-20 flex flex-row justify-between items-center px-6 sm:px-8 lg:px-16 pb-8 border-b border-white/15">
          <div className="font-semibold text-xl text-white flex items-center gap-2">
            {logo}
          </div>

          {navigation && navigation.length > 0 && (
            <nav className="hidden lg:flex flex-row items-center gap-7" aria-label="Hero navigation">
              {navigation.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={item.onClick}
                  className="flex flex-row items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  )}
                </button>
              ))}
            </nav>
          )}

          {ctaButton && (
            <button
              type="button"
              onClick={ctaButton.onClick}
              className="px-5 py-2.5 rounded-[4px] bg-white text-[#080808] font-medium text-sm hover:bg-white/90 transition-colors cursor-pointer shadow-sm"
            >
              {ctaButton.label}
            </button>
          )}
        </header>
      )}

      {/* Main Hero Body */}
      {children ? (
        <div className="relative z-10 flex-1 flex items-center justify-center w-full">
          {children}
        </div>
      ) : (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-2 pb-6">
          <div className="flex flex-col items-center text-center max-w-4xl space-y-6">
            
            {/* 1. Dynamic Rotating Social Proof Ticker Pill */}
            <div className="relative h-9 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tickerIndex}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 shadow-[0_0_20px_rgba(244,63,94,0.2)] text-xs cursor-default select-none group"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="font-medium text-white/95 text-[11px] sm:text-xs">
                    {currentTicker.text}
                  </span>
                  <span className="text-white/30 text-[10px] hidden sm:inline">•</span>
                  <span className="text-pink-300 font-mono text-[10px] sm:text-xs hidden sm:inline">
                    {currentTicker.location}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-[3px] bg-white/10 text-[10px] font-mono text-white/80 border border-white/10">
                    {currentTicker.highlight}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 2. Display Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance drop-shadow-sm max-w-3xl leading-[1.1]">
              {title}
            </h1>
            {/* 3. Lead Subtitle */}
            <div className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed text-balance">
              {subtitle}
            </div>

            {/* 4. Interactive Smart Search Bar (Double-Bezel Hardware Architecture) */}
            <div ref={searchRef} className="relative w-full max-w-2xl pt-2 text-left z-30">
              {/* Outer Bezel Shell */}
              <div className="p-1 rounded-[12px] bg-white/10 backdrop-blur-2xl border border-white/25 shadow-[0_12px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/15">
                {/* Inner Core */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-[8px] bg-[#0c050a]/90 border border-white/10">
                  <Search className="h-4 w-4 text-pink-400 shrink-0 ml-1" />
                  <input
                    type="text"
                    placeholder="Search 150+ procedures (e.g. Knee Replacement, Cardiac Bypass, Liver)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    className="flex-1 bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
                    aria-label="Search procedures and hospitals"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="p-1 rounded text-white/60 hover:text-white"
                      aria-label="Clear search"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openModal(searchQuery || undefined)}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] bg-pink-600 hover:bg-pink-500 text-white text-xs font-medium transition-all shadow-xs cursor-pointer active:scale-95 shrink-0"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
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
                    className="absolute left-0 right-0 top-full mt-2 rounded-[10px] bg-[#120710]/95 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden z-40 p-3 space-y-2 text-left"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-pink-300">
                        {searchQuery ? `Matching Procedures (${filteredSuggestions.length})` : "Popular Surgeries with Price Estimates"}
                      </span>
                      <span className="text-[10px] text-white/50 font-mono">Instant Free Quote</span>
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
                            <div className="h-7 w-7 rounded-[4px] bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 shrink-0 group-hover:scale-105 transition-transform">
                              <Heart className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white group-hover:text-pink-200 transition-colors">
                                {item.name}
                              </div>
                              <div className="text-[10px] text-white/60">
                                {item.hospital} · <span className="text-pink-300 font-mono">{item.category}</span>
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
                        className="text-[11px] text-pink-300 hover:text-white underline font-medium cursor-pointer"
                      >
                        View all 150+ treatments →
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(searchQuery || undefined)}
                        className="text-[11px] text-white/80 hover:text-white font-medium cursor-pointer"
                      >
                        Submit custom inquiry →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Filter Chips */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
                <span className="text-[11px] text-white/60 font-mono mr-1">Popular:</span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip.query)
                      setIsSearchFocused(true)
                    }}
                    className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] text-white/90 hover:text-white font-medium transition-all cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Primary Actions with Button-in-Button Trailing Icon */}
            {(primaryAction || secondaryAction) && (
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                {primaryAction && (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="group flex flex-row items-center justify-center gap-3 pl-7 pr-3 py-2.5 rounded-full bg-white hover:bg-white text-[#080808] font-semibold text-sm sm:text-base transition-all duration-300 cursor-pointer shadow-layered active:scale-95 hover:shadow-[0_14px_35px_rgba(255,255,255,0.4),0_0_20px_rgba(244,63,94,0.25)] hover:-translate-y-0.5"
                  >
                    <span>{primaryAction.label}</span>
                    <span className="w-8 h-8 rounded-full bg-[#080808] text-white flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:translate-x-0.5 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="px-7 py-3 rounded-full bg-black/50 hover:bg-pink-950/60 backdrop-blur-md border border-pink-500/40 hover:border-pink-300 text-white font-medium text-sm sm:text-base transition-all duration-300 cursor-pointer active:scale-95 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(244,63,94,0.35)]"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </div>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <p className="text-xs text-white/70 font-normal">
                {disclaimer}
              </p>
            )}

            {/* 6. Double-Bezel Floating Reassurance Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl pt-4 text-left">
              {/* Card 1 */}
              <div className="p-1 rounded-[10px] bg-white/5 backdrop-blur-md border border-white/10 ring-1 ring-white/5 hover:border-pink-500/30 transition-colors">
                <div className="p-3 rounded-[6px] bg-[#140611]/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-pink-300 font-mono text-[11px] font-semibold uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    <span>&lt; 24h Turnaround</span>
                  </div>
                  <p className="text-xs text-white/80 leading-snug">
                    Top surgeon opinions and hospital cost estimates in 24 hours.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-1 rounded-[10px] bg-white/5 backdrop-blur-md border border-white/10 ring-1 ring-white/5 hover:border-pink-500/30 transition-colors">
                <div className="p-3 rounded-[6px] bg-[#140611]/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] font-semibold uppercase">
                    <DollarSign className="h-3.5 w-3.5" />
                    <span>Up to 80% Savings</span>
                  </div>
                  <p className="text-xs text-white/80 leading-snug">
                    Direct hospital invoicing with zero markup on treatment bills.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-1 rounded-[10px] bg-white/5 backdrop-blur-md border border-white/10 ring-1 ring-white/5 hover:border-pink-500/30 transition-colors">
                <div className="p-3 rounded-[6px] bg-[#140611]/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-sky-400 font-mono text-[11px] font-semibold uppercase">
                    <Plane className="h-3.5 w-3.5" />
                    <span>Zero Patient Fees</span>
                  </div>
                  <p className="text-xs text-white/80 leading-snug">
                    Free medical visa letters, VIP airport pickup & hotel liaison.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            {socialProof && (
              <div className="flex flex-row items-center gap-3 pt-2">
                <div className="flex flex-row -space-x-2 overflow-hidden py-1">
                  {socialProof.avatars.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Verified patient ${index + 1}`}
                      className="inline-block w-8 h-8 rounded-full border-2 border-white/40 object-cover hover:scale-125 hover:z-20 hover:border-pink-300 transition-all duration-200 cursor-pointer"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-white/90">
                  {socialProof.text}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Program / Speciality Cards Continuous Ticker Carousel */}
      {programs.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden py-6 sm:py-8 border-t border-white/15 mt-6">
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-r from-black/80 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-l from-black/80 to-transparent" />

          {/* Scrolling Ticker Container */}
          <motion.div
            className="flex gap-4 sm:gap-6 w-max"
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            }}
            whileHover={{ transition: { duration: 60 } }}
          >
            {/* Duplicate list to enable continuous looping */}
            {[...programs, ...programs].map((prog, idx) => (
              <div
                key={idx}
                onClick={prog.onClick}
                className="group relative flex-shrink-0 w-64 sm:w-72 h-36 sm:h-40 rounded-[8px] overflow-hidden border border-white/20 bg-black/40 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:border-pink-400 hover:shadow-[0_0_25px_rgba(244,63,94,0.3)] hover:-translate-y-1"
              >
                {/* Image Background */}
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />

                {/* Card Content */}
                <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-[4px] bg-white/15 text-pink-200 border border-white/10 uppercase tracking-wider">
                      {prog.category}
                    </span>
                    {prog.badge && (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                        {prog.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-pink-200 transition-colors line-clamp-1">
                      {prog.title}
                    </h4>
                    {prog.subtitle && (
                      <p className="text-[11px] text-white/70 font-mono mt-0.5 line-clamp-1">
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

