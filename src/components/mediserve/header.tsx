'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  User,
  Heart,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  Building2,
  Stethoscope,
  Phone,
  Mail,
  Clock,
  Search,
  Calculator,
  Compass,
  FileText,
  MapPin,
  Star,
  Award,
  BedDouble,
  Sparkles,
} from 'lucide-react'
import { useApi } from '@/lib/hooks/use-api'
import { ThemeToggle } from '@/components/theme-toggle'
import { BrandLogo, BrandWordmark } from '@/components/ui/brand-logo'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'
import {
  treatmentCategories,
  type HospitalHighlight,
} from '@/components/mediserve/data/navigation'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('treatments')
  const [mobileSearch, setMobileSearch] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const { currency } = useCurrencyStore()

  // Dynamic Database Query for Partner Hospitals
  const { data: dbHospitalsData } = useApi<{
    hospitals: Array<{
      id: string
      name: string
      location: string
      country?: string
      rating: number
      reviews: number
      specialities: string[]
      accredited: boolean
      featured?: boolean
    }>
  }>('/api/hospitals?limit=200')

  const hospitalsList: HospitalHighlight[] = useMemo(() => {
    const raw = dbHospitalsData?.hospitals || []
    return raw.map((h) => {
      const parts = (h.location || '').split(',').map((s) => s.trim()).filter(Boolean)
      const city = parts[0] || 'India'
      const state = parts.length >= 2 ? parts[parts.length - 2] : (h.country || 'India')
      const specs = Array.isArray(h.specialities) ? h.specialities : []
      return {
        id: h.id,
        name: h.name,
        city,
        state,
        accreditation: h.accredited ? 'JCI & NABH Certified' : 'Accredited Partner',
        beds: 'Tertiary Care',
        speciality: specs.slice(0, 3).join(', ') || 'Multi-Specialty',
        specialityTags: specs.slice(0, 3),
        rating: String(h.rating || 4.8),
        reviewCount: h.reviews || 0,
        badge: h.featured ? 'Featured Partner' : undefined,
      }
    })
  }, [dbHospitalsData])

  const filteredHospitals = useMemo(() => {
    return hospitalsList.slice(0, 4)
  }, [hospitalsList])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Track scroll position for sticky styling without changing layout padding
  useEffect(() => {
    const onScroll = () => {
      const isPastThreshold = window.scrollY > 12
      setScrolled((prev) => (prev !== isPastThreshold ? isPastThreshold : prev))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll only when mobile menu is open, always clean up on unmount
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
    } else {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.touchAction = ''
    }
  }, [mobileOpen])

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Hover menu helpers with fast, jitter-free switching
  const handleMouseEnter = (menu: string) => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current)
    setActiveMenu(menu)
  }

  const handleMouseLeave = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current)
    megaMenuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null)
    }, 110)
  }

  // Smooth scroll handler that prevents page freeze and accounts for sticky navbar offset
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setActiveMenu(null)
    setMobileOpen(false)

    if (window.location.pathname === '/') {
      e.preventDefault()
      const element = document.getElementById(id)
      if (element) {
        const headerOffset = 115
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
        window.history.pushState(null, '', `#${id}`)
      }
    }
  }

  return (
    <>
      {/* Main Canonical Sticky Navbar */}
      <header
        ref={navRef}
        className="w-full bg-background/95 backdrop-blur-xl border-b border-border/80"
      >
        <div className="container mx-auto px-4 sm:px-6 relative">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* 1. MediserveIndia Brand Wordmark */}
            <Link
              href="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[6px] transition-transform active:scale-[0.98]"
              aria-label="MediserveIndia Home"
              onClick={() => setActiveMenu(null)}
            >
              <BrandLogo size="md" priority />
            </Link>

            {/* 2. Desktop Primary Navigation (Clean Direct Links + Compact Hospitals Flyout) */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main Navigation">
              {/* Hospitals with Compact Single-Column Flyout */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('hospitals')}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/hospitals"
                  onClick={() => setActiveMenu(null)}
                  className={cn(
                    'flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium tracking-normal transition-colors cursor-pointer whitespace-nowrap',
                    activeMenu === 'hospitals'
                      ? 'text-foreground bg-accent/70'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/60'
                  )}
                  aria-expanded={activeMenu === 'hospitals'}
                >
                  <span className="whitespace-nowrap">Hospitals</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 shrink-0',
                      activeMenu === 'hospitals' && 'rotate-180 text-[#0891b2]'
                    )}
                    aria-hidden="true"
                  />
                </Link>

                {/* Compact Smooth Flyout (Zero Backdrop Dim, Stays Mounted for Zero Flicker) */}
                <div
                  className={cn(
                    'absolute left-0 top-full pt-1.5 w-[310px] z-50 transition-all duration-150 ease-out origin-top',
                    activeMenu === 'hospitals'
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 -translate-y-1 pointer-events-none'
                  )}
                >
                  <div className="bg-card dark:bg-[#0f172a] rounded-[8px] shadow-2xl border border-border overflow-hidden py-1.5">
                    <div className="px-3.5 py-2 border-b border-border/60 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Partner Hospitals (35+)
                      </span>
                      <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        JCI &amp; NABH
                      </span>
                    </div>

                    <ul className="py-1">
                      <li>
                        <Link
                          href="/hospitals"
                          onClick={() => setActiveMenu(null)}
                          className="flex items-center justify-between px-3.5 h-9 text-xs font-medium text-foreground hover:bg-accent/80 hover:text-[#0891b2] transition-colors whitespace-nowrap"
                        >
                          <span>All Accredited Hospitals</span>
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                        </Link>
                      </li>
                      {(['Delhi NCR', 'Chennai', 'Hyderabad', 'Mumbai', 'Bengaluru'] as const).map((city) => (
                        <li key={city}>
                          <Link
                            href={`/hospitals?city=${encodeURIComponent(city)}`}
                            onClick={() => setActiveMenu(null)}
                            className="flex items-center justify-between px-3.5 h-9 text-xs text-muted-foreground hover:bg-accent/80 hover:text-foreground transition-colors whitespace-nowrap"
                          >
                            <span className="flex items-center gap-2">
                              <MapPin className="h-3.5 w-3.5 text-[#0891b2] shrink-0" />
                              <span>Hospitals in {city}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {filteredHospitals.length > 0 && (
                      <div className="border-t border-border/60 pt-1.5 pb-1">
                        <div className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Featured Centers
                        </div>
                        {filteredHospitals.slice(0, 3).map((hosp) => (
                          <Link
                            key={hosp.id || hosp.name}
                            href="/hospitals"
                            onClick={() => setActiveMenu(null)}
                            className="flex items-center justify-between px-3.5 h-8 text-xs text-foreground/85 hover:bg-accent/80 hover:text-[#0891b2] transition-colors"
                          >
                            <span className="truncate pr-2">{hosp.name}</span>
                            <span className="text-[11px] text-amber-500 font-medium shrink-0">★ {hosp.rating}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Link
                href="/treatments"
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap"
              >
                Treatments
              </Link>

              <Link
                href="/doctors"
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap"
              >
                Doctors
              </Link>

              <a
                href="/#cost-calculator"
                onClick={(e) => scrollToSection(e, 'cost-calculator')}
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap cursor-pointer"
              >
                Cost Calculator
              </a>

              <Link
                href="/about"
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap"
              >
                About
              </Link>

              <Link
                href="/blog"
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap"
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className="px-2.5 xl:px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
            </nav>

            {/* 3. Action Buttons Suite (Desktop: lg:flex) */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              {/* Quick Search / Command Palette Trigger */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                className="h-9 px-2.5 xl:px-3 rounded-[4px] bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/80 text-xs font-medium flex items-center gap-1.5 xl:gap-2 transition-all cursor-pointer group shadow-2xs"
                title="Global Search (Ctrl + K)"
              >
                <Search className="h-3.5 w-3.5 text-primary group-hover:scale-110 transition-transform" />
                <span className="hidden xl:inline text-muted-foreground">Search...</span>
                <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-background border border-border rounded-[3px]">
                  ⌘K
                </kbd>
              </button>

              {/* Branded Emerald WhatsApp Concierge Button */}
              <a
                href="https://wa.me/919217070594?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-2.5 xl:px-3 rounded-[4px] bg-emerald-500/10 dark:bg-emerald-500/15 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 dark:border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-2xs group"
                title="Direct 24/7 WhatsApp Medical Coordinator Channel"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300 shrink-0 group-hover:scale-105 transition-transform" />
                <span className="whitespace-nowrap font-medium">
                  WhatsApp<span className="hidden 2xl:inline"> Desk</span>
                </span>
              </a>

              {/* Primary Action CTA */}
              <Link
                href="/medical-inquiry"
                className="h-9 px-3 xl:px-4 rounded-[6px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs group"
              >
                <span className="whitespace-nowrap">
                  <span className="hidden 2xl:inline">Get </span>Free Doctor Opinion
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* Theme Toggle */}
              <ThemeToggle />
            </div>

            {/* 4. Mobile Controls (lg:hidden) */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
              {/* Mobile Command Palette Search Trigger */}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                className="h-11 w-11 rounded-[6px] bg-muted/60 hover:bg-muted text-foreground flex items-center justify-center border border-border transition-all active:scale-95 cursor-pointer"
                title="Search"
                aria-label="Open Search"
              >
                <Search className="h-4 w-4 text-primary" />
              </button>

              <Link
                href="/medical-inquiry"
                className="hidden sm:flex h-11 px-4 rounded-[6px] bg-primary text-primary-foreground font-medium text-xs items-center gap-1.5 whitespace-nowrap shadow-xs active:scale-[0.97] transition-transform"
              >
                <span>Free Opinion</span>
              </Link>

              <ThemeToggle />

              {/* Hamburger Button */}
              <button
                type="button"
                className={cn(
                  'h-11 w-11 rounded-[6px] flex items-center justify-center text-foreground transition-all active:scale-95 border cursor-pointer',
                  mobileOpen
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background hover:bg-accent border border-border/80'
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Lyfboat-Style Slim Secondary Specialty Bar (Desktop lg+) */}
        <div className="hidden lg:block border-t border-border/60 bg-muted/20 dark:bg-[#0b1120]/60">
          <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-10">
            <nav className="flex items-center gap-1 xl:gap-2" aria-label="Medical Specialties">
              {treatmentCategories.map((cat) => {
                const isOpen = activeMenu === cat.id
                const Icon = cat.icon
                return (
                  <div
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(cat.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveMenu((prev) => (prev === cat.id ? null : cat.id))}
                      aria-expanded={isOpen}
                      className={cn(
                        'h-10 px-2.5 xl:px-3 flex items-center gap-1.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors duration-150 cursor-pointer',
                        isOpen
                          ? 'border-[#0891b2] text-foreground bg-accent/40'
                          : 'border-transparent text-muted-foreground hover:text-foreground hover:border-[#0891b2]/50'
                      )}
                    >
                      <span>{cat.title}</span>
                      <ChevronDown
                        className={cn(
                          'h-3 w-3 transition-transform duration-150 shrink-0',
                          isOpen ? 'rotate-180 text-[#0891b2]' : 'text-muted-foreground/70'
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Crisp Single-Column Vertical Flyout (Zero Backdrop Dim, Stays Mounted) */}
                    <div
                      className={cn(
                        'absolute left-0 top-full pt-1 min-w-[265px] z-50 transition-all duration-150 ease-out origin-top',
                        isOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 -translate-y-1 pointer-events-none'
                      )}
                    >
                      <div className="bg-card dark:bg-[#0f172a] rounded-[8px] shadow-2xl border border-border overflow-hidden">
                        {/* Specialty Price Header */}
                        <div className="px-3.5 py-2.5 border-b border-border/60 flex items-center justify-between gap-3 bg-muted/30">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={cn(
                                'h-6 w-6 rounded-[4px] flex items-center justify-center shrink-0',
                                cat.accentBg
                              )}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-foreground truncate">
                              {cat.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                            From {currency === 'USD' ? cat.startingPriceUsd : cat.startingPrice}
                          </span>
                        </div>

                        {/* Clean Single-Column Procedure Rows */}
                        <ul className="py-1">
                          {cat.links.map((link) => (
                            <li key={link.name}>
                              <a
                                href="/#procedures"
                                onClick={(e) => scrollToSection(e, 'procedures')}
                                className="flex items-center justify-between gap-2 px-3.5 h-9 text-xs text-muted-foreground hover:text-foreground hover:bg-accent/80 transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <span>{link.name}</span>
                                {link.tag && (
                                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-[4px] bg-[#0891b2]/10 text-[#0891b2] dark:text-[#22d3ee] shrink-0">
                                    {link.tag}
                                  </span>
                                )}
                              </a>
                            </li>
                          ))}
                        </ul>

                        {/* Flyout Footer Link */}
                        <div className="border-t border-border/60 bg-muted/20 px-3.5 py-2 flex items-center justify-between gap-3">
                          <Link
                            href="/treatments"
                            onClick={() => setActiveMenu(null)}
                            className="text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee] hover:underline whitespace-nowrap"
                          >
                            All Treatments →
                          </Link>
                          <Link
                            href="/medical-inquiry"
                            onClick={() => setActiveMenu(null)}
                            className="text-xs font-medium text-muted-foreground hover:text-foreground whitespace-nowrap"
                          >
                            Free Opinion
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </nav>

            <Link
              href="/treatments"
              onClick={() => setActiveMenu(null)}
              className="text-xs font-medium text-[#0891b2] dark:text-[#22d3ee] hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>All 55+ Procedures</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </header>

      {/* 5. Mobile Navigation Fullscreen Drawer via Portal */}
      {mounted &&
        mobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-background flex flex-col animate-in fade-in duration-150">
            {/* Top Bar of Mobile Drawer */}
            <div className="h-16 px-4 flex items-center justify-between border-b border-border/80 bg-background shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                <BrandLogo size="sm" priority />
              </Link>

              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 rounded-md bg-background hover:bg-accent border border-border/80 flex items-center justify-center text-foreground transition-colors cursor-pointer"
                  aria-label="Close navigation"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-background pb-32">
              {/* Quick Search Input */}
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault()
                  const query = mobileSearch.trim()
                  setMobileOpen(false)
                  setMobileSearch('')
                  window.dispatchEvent(
                    new CustomEvent('open-command-palette', {
                      detail: query ? { query } : undefined,
                    })
                  )
                }}
                className="relative"
              >
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <input
                  type="search"
                  placeholder="Search doctors, hospitals & treatments..."
                  aria-label="Search doctors, hospitals and treatments"
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-9 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
                />
                {mobileSearch && (
                  <button
                    type="button"
                    onClick={() => setMobileSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </form>

              {/* Direct Contact Action Cards Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* WhatsApp Desk */}
                <a
                  href="https://wa.me/919217070594?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-[8px] bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 dark:border-emerald-500/40 flex flex-col justify-between text-left space-y-2 hover:bg-emerald-500/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-7 w-7 rounded-[4px] bg-emerald-600 text-white flex items-center justify-center">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 leading-tight">
                      WhatsApp Desk
                    </div>
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono">
                      &lt; 5 min SLA
                    </div>
                  </div>
                </a>

                {/* Official Email Desk */}
                <a
                  href="mailto:connect@mediserveindia.com"
                  className="p-3 rounded-xl bg-card border border-border/70 dark:border-border/60 flex flex-col justify-between text-left space-y-2 hover:bg-accent transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-7 w-7 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center">
                      <Mail className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] font-mono text-muted-foreground">
                      Email
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground leading-tight">Email Desk</div>
                    <div className="text-[10px] text-muted-foreground font-mono truncate">
                      connect@mediserveindia.com
                    </div>
                  </div>
                </a>
              </div>

              {/* Accordion 1: Specialized Treatments */}
              <div className="rounded-xl border border-border/70 dark:border-border/60 overflow-hidden bg-card">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'treatments' ? null : 'treatments')}
                  className="w-full flex items-center justify-between p-4 text-xs font-semibold text-foreground bg-card hover:bg-accent transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-4 w-4 text-foreground" />
                    <span>Specialized Treatments &amp; Surgeries</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-muted-foreground transition-transform duration-200',
                      mobileAccordion === 'treatments' && 'rotate-180 text-foreground'
                    )}
                  />
                </button>

                {mobileAccordion === 'treatments' && (
                  <div className="p-3 bg-background space-y-3 border-t border-border/70">
                    {treatmentCategories.map((cat) => {
                      return (
                        <div
                          key={cat.title}
                          className="p-3 rounded-lg bg-card border border-border/70 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div className="text-xs font-semibold text-foreground">{cat.title}</div>
                            <span className="font-mono text-[9px] text-muted-foreground">
                              {currency === 'USD' ? cat.startingPriceUsd : cat.startingPrice}
                            </span>
                          </div>

                          <ul className="grid grid-cols-1 gap-1 pl-2">
                            {cat.links.map((link) => (
                              <li key={link.name}>
                                <a
                                  href="/#procedures"
                                  onClick={(e) => scrollToSection(e, 'procedures')}
                                  className="text-xs text-muted-foreground hover:text-foreground py-1 flex items-center justify-between cursor-pointer"
                                >
                                  <span>{link.name}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Accordion 2: Accredited Hospitals */}
              <div className="rounded-xl border border-border/70 dark:border-border/60 overflow-hidden bg-card">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'hospitals' ? null : 'hospitals')}
                  className="w-full flex items-center justify-between p-4 text-xs font-semibold text-foreground bg-card hover:bg-accent transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-foreground" />
                    <span>Accredited Partner Hospitals</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-muted-foreground transition-transform duration-200',
                      mobileAccordion === 'hospitals' && 'rotate-180 text-foreground'
                    )}
                  />
                </button>

                {mobileAccordion === 'hospitals' && (
                  <div className="p-3 bg-background space-y-2.5 border-t border-border">
                    {hospitalsList.map((hosp) => {
                      const theme = hosp.colorTheme || {
                        gradient: 'from-accent/30 to-transparent',
                        border: 'border-border',
                        badgeBg: 'bg-primary/10 text-primary border-primary/25',
                        tagBg: 'bg-accent text-muted-foreground border-border',
                      }

                      return (
                        <Link
                          key={hosp.name}
                          href="/hospitals"
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'p-3 rounded-[8px] border bg-gradient-to-br flex flex-col space-y-1.5 transition-all block',
                            theme.gradient,
                            'border-border hover:border-primary/40'
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-0.5">
                              {hosp.badge && (
                                <span className={cn('text-[9px] font-semibold px-1.5 py-0.5 rounded-[3px] border inline-block', theme.badgeBg)}>
                                  {hosp.badge}
                                </span>
                              )}
                              <div className="font-bold text-xs text-foreground leading-snug">{hosp.name}</div>
                            </div>
                            <span className="font-mono text-[9px] font-semibold px-1.5 py-0.5 rounded-[4px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0 flex items-center gap-1">
                              <BedDouble className="h-2.5 w-2.5" />
                              {hosp.beds}
                            </span>
                          </div>

                          <div className="text-[11px] text-muted-foreground flex items-center justify-between gap-1.5 pt-0.5">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 shrink-0 text-muted-foreground" />
                              <span>{hosp.city}, {hosp.state}</span>
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-[10px] flex items-center gap-0.5">
                              <ShieldCheck className="h-3 w-3" />
                              {hosp.accreditation}
                            </span>
                          </div>

                          {hosp.specialityTags && hosp.specialityTags.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap pt-0.5">
                              {hosp.specialityTags.map((tag) => (
                                <span key={tag} className={cn('text-[9px] font-medium px-1.5 py-0.2 rounded border', theme.tagBg)}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </Link>
                      )
                    })}
                    <Link
                      href="/hospitals"
                      onClick={() => setMobileOpen(false)}
                      className="block text-center text-xs font-semibold text-primary hover:underline pt-1 cursor-pointer"
                    >
                      View All 35+ Partner Hospitals →
                    </Link>
                  </div>
                )}
              </div>

              {/* Quick Links Menu List to Dedicated Routes */}
              <div className="rounded-xl border border-border/70 dark:border-border/60 overflow-hidden bg-card divide-y divide-border/60">
                <Link
                  href="/doctors"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Stethoscope className="h-4 w-4 text-foreground" />
                    <span>Specialist Doctor Faculty</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-foreground" />
                    <span>About Mediserve &amp; Quality Standards</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-foreground" />
                    <span>Medical Tourism Guides &amp; Blog</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-foreground" />
                    <span>Contact &amp; Care Desk</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <a
                  href="/#cost-calculator"
                  onClick={(e) => scrollToSection(e, 'cost-calculator')}
                  className="flex items-center justify-between p-3.5 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Calculator className="h-4 w-4 text-foreground" />
                    <span>Cost Calculator &amp; Comparison</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </a>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border/80 shadow-layered space-y-2 z-[101]">
              <Link
                href="/medical-inquiry"
                onClick={() => setMobileOpen(false)}
                className="w-full h-11 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Get Free Doctor Opinion &amp; Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="text-[10px] text-center text-muted-foreground font-mono">
                100% Confidential • Doctor Review in 48h • No Obligation
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
