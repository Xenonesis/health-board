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
  hospitalHighlights,
} from '@/components/mediserve/data/navigation'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeMenu, setActiveMenu] = useState<'treatments' | 'hospitals' | null>(null)
  const [selectedHubCity, setSelectedHubCity] = useState<string>('All')
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('treatments')
  const [megaSearch, setMegaSearch] = useState('')
  const [mobileSearch, setMobileSearch] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const { currency } = useCurrencyStore()

  // Dynamic Database Query for Partner Hospitals (with instant static fallback)
  const { data: dbHospitalsData } = useApi<{
    hospitals: Array<{
      id: string
      name: string
      location: string
      rating: number
      reviews: number
      specialities: string[]
      accredited: boolean
    }>
  }>('/api/hospitals?featured=true&limit=20')

  const hospitalsList = useMemo(() => {
    if (dbHospitalsData?.hospitals && dbHospitalsData.hospitals.length > 0) {
      return hospitalHighlights.map((curated) => {
        const curatedNameLower = curated.name.toLowerCase()
        const curatedCityLower = curated.city.toLowerCase()

        // High-precision matching preventing cross-mapping chains (e.g. Apollo Delhi vs Apollo Chennai)
        const match = dbHospitalsData.hospitals.find((h) => {
          const hNameLower = h.name.toLowerCase()
          const hLocLower = (h.location || '').toLowerCase()

          if (hNameLower === curatedNameLower) return true

          if (curatedNameLower.includes('apollo') || hNameLower.includes('apollo')) {
            const hasApollo = hNameLower.includes('apollo')
            const cityMatch = hLocLower.includes(curatedCityLower) || hNameLower.includes(curatedCityLower)
            if (curatedNameLower.includes('indraprastha')) {
              return hasApollo && (hNameLower.includes('indraprastha') || cityMatch)
            }
            if (curatedCityLower.includes('chennai') || curatedNameLower.includes('greams')) {
              return hasApollo && (cityMatch || hNameLower.includes('proton') || hNameLower.includes('greams'))
            }
            return hasApollo && cityMatch
          }

          const distinctive = curatedNameLower
            .split(/[\s—-]+/)
            .filter((w) => w.length > 4 && w !== 'hospital' && w !== 'hospitals' && w !== 'super' && w !== 'speciality')

          return distinctive.some((w) => hNameLower.includes(w))
        })

        if (match) {
          return {
            ...curated,
            rating: String(match.rating || curated.rating),
            reviewCount: match.reviews || curated.reviewCount,
            // Preserve rich curated 3 tags unless database provides 3+ verified tags
            specialityTags:
              match.specialities && match.specialities.length >= 3
                ? match.specialities.slice(0, 3)
                : curated.specialityTags,
          }
        }
        return curated
      })
    }
    return hospitalHighlights
  }, [dbHospitalsData])

  const filteredHospitals = useMemo(() => {
    if (selectedHubCity === 'All') {
      return hospitalsList.slice(0, 6)
    }
    const target = selectedHubCity.toLowerCase()
    const matches = hospitalsList.filter((h) => {
      const city = h.city.toLowerCase()
      const state = h.state.toLowerCase()
      if (target === 'delhi ncr') {
        return city.includes('delhi') || city.includes('gurugram') || city.includes('saket') || state.includes('delhi')
      }
      return city.includes(target) || state.includes(target)
    })
    return matches.length > 0 ? matches : hospitalsList.slice(0, 6)
  }, [hospitalsList, selectedHubCity])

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

  // Hover menu helpers with slight delay to prevent jitter
  const handleMouseEnter = (menu: 'treatments' | 'hospitals') => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current)
    setActiveMenu(menu)
  }

  const handleMouseLeave = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current)
    megaMenuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null)
    }, 220)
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

  // Filter clinical categories based on live search
  const filteredCategories = useMemo(() => {
    if (!megaSearch.trim()) return treatmentCategories
    const query = megaSearch.toLowerCase()
    return treatmentCategories
      .map((cat) => {
        const matchingLinks = cat.links.filter(
          (link) =>
            link.name.toLowerCase().includes(query) ||
            link.tag?.toLowerCase().includes(query)
        )
        const matchesCategory = cat.title.toLowerCase().includes(query)
        if (matchesCategory || matchingLinks.length > 0) {
          return {
            ...cat,
            links: matchingLinks.length > 0 ? matchingLinks : cat.links,
          }
        }
        return null
      })
      .filter((cat): cat is (typeof treatmentCategories)[0] => cat !== null)
  }, [megaSearch])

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

            {/* 2. Desktop Navigation Nodes */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main Navigation">
              {/* Treatments Mega Trigger */}
              <div
                onMouseEnter={() => handleMouseEnter('treatments')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveMenu((prev) => (prev === 'treatments' ? null : 'treatments'))}
                  className={cn(
                    'flex items-center gap-1 px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium tracking-normal transition-colors cursor-pointer border whitespace-nowrap',
                    activeMenu === 'treatments'
                      ? 'bg-accent text-foreground border-border'
                      : 'text-muted-foreground border-transparent hover:text-foreground hover:bg-accent/60'
                  )}
                  aria-expanded={activeMenu === 'treatments'}
                >
                  <span className="whitespace-nowrap">Treatments</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 shrink-0',
                      activeMenu === 'treatments' && 'rotate-180 text-foreground'
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Accredited Hospitals Mega Trigger */}
              <div
                onMouseEnter={() => handleMouseEnter('hospitals')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveMenu((prev) => (prev === 'hospitals' ? null : 'hospitals'))}
                  className={cn(
                    'flex items-center gap-1 px-3 py-1.5 rounded-[4px] text-xs xl:text-[13px] font-medium tracking-normal transition-colors cursor-pointer border whitespace-nowrap',
                    activeMenu === 'hospitals'
                      ? 'bg-accent text-foreground border-border'
                      : 'text-muted-foreground border-transparent hover:text-foreground hover:bg-accent/60'
                  )}
                  aria-expanded={activeMenu === 'hospitals'}
                >
                  <span className="whitespace-nowrap">Hospitals</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 shrink-0',
                      activeMenu === 'hospitals' && 'rotate-180 text-foreground'
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Direct Links to Dedicated Pages */}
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
                href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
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
                className="h-9 px-3 xl:px-4 rounded-[4px] bg-foreground hover:bg-foreground/90 text-background font-semibold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs group"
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
                className="h-9 w-9 rounded-[4px] bg-muted/60 hover:bg-muted text-foreground flex items-center justify-center border border-border transition-colors cursor-pointer"
                title="Search"
                aria-label="Open Search"
              >
                <Search className="h-4 w-4 text-primary" />
              </button>

              <Link
                href="/medical-inquiry"
                className="hidden sm:flex h-9 px-3 rounded-[4px] bg-foreground text-background font-medium text-xs items-center gap-1.5 whitespace-nowrap shadow-2xs"
              >
                <span>Free Opinion</span>
              </Link>

              <ThemeToggle />

              {/* Hamburger Button */}
              <button
                type="button"
                className={cn(
                  'h-9 w-9 rounded-[4px] flex items-center justify-center text-foreground transition-colors border cursor-pointer',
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

          {/* Backdrop Overlay for Desktop Mega Menus to prevent underlying content bleed */}
          {activeMenu && (
            <div
              className="fixed inset-0 top-[64px] lg:top-[72px] bg-black/45 backdrop-blur-[2px] z-40 animate-in fade-in duration-150 cursor-pointer"
              onClick={() => setActiveMenu(null)}
              aria-hidden="true"
            />
          )}

          {/* Desktop Mega Menus */}
          {activeMenu === 'treatments' && (
            <div
              className="absolute left-0 right-0 top-full pt-2 mx-auto max-w-[960px] animate-in fade-in zoom-in-95 duration-150 z-50"
              onMouseEnter={() => handleMouseEnter('treatments')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="bg-card rounded-xl shadow-layered border border-border/70 dark:border-border/60 overflow-hidden p-6 space-y-4">
                {/* Header Row with Search */}
                <div className="flex items-center justify-between pb-3.5 border-b border-border/70 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground flex items-center gap-1.5">
                      <Stethoscope className="h-3.5 w-3.5 text-[#080808] dark:text-white" />
                      Clinical Specialty Directory
                    </span>
                    <span className="text-muted-foreground/40">•</span>
                    <span className="text-xs text-muted-foreground">150+ Verified Procedures</span>
                  </div>

                  {/* Quick Filter Search */}
                  <div className="relative w-64">
                    <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Filter procedures..."
                      value={megaSearch}
                      onChange={(e) => setMegaSearch(e.target.value)}
                      className="w-full h-8 pl-8 pr-3 text-xs rounded-md bg-muted/40 border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground text-foreground transition-colors"
                    />
                    {megaSearch && (
                      <button
                        type="button"
                        onClick={() => setMegaSearch('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 6 Specialties Grid */}
                <div className="grid grid-cols-3 gap-3.5">
                  {filteredCategories.map((cat) => {
                    const Icon = cat.icon
                    return (
                      <div
                        key={cat.title}
                        className={cn(
                          'rounded-[8px] p-4 border border-[#e8e8e8] dark:border-[#222222] bg-[#fafafa] dark:bg-[#171717] hover:bg-white dark:hover:bg-[#1c1c1c] transition-all space-y-2.5',
                          cat.accentBorder
                        )}
                      >
                        {/* Card Header with Chromatic Icon */}
                        <div className="flex items-center gap-2.5">
                          <div
                            className={cn(
                              'h-8 w-8 rounded-[4px] flex items-center justify-center shrink-0 border border-current/20',
                              cat.accentBg
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-semibold text-foreground leading-tight truncate">
                              {cat.title}
                            </h4>
                            <span className="font-mono text-[10px] text-muted-foreground">
                              From {currency === 'USD' ? `${cat.startingPriceUsd} (${cat.startingPrice})` : `${cat.startingPrice} (${cat.startingPriceUsd})`}
                            </span>
                          </div>
                        </div>

                        {/* Procedure Links */}
                        <ul className="space-y-1 pt-1.5 border-t border-[#ececec] dark:border-[#262626]">
                          {cat.links.map((link) => (
                            <li key={link.name}>
                              <a
                                href="/#procedures"
                                onClick={(e) => scrollToSection(e, 'procedures')}
                                className="flex items-center justify-between py-0.5 text-xs text-[#5a5a5a] dark:text-[#a3a3a3] hover:text-[#080808] dark:hover:text-white transition-colors group/item cursor-pointer"
                              >
                                <span className="truncate group-hover/item:underline underline-offset-2">
                                  {link.name}
                                </span>
                                {link.tag && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-xs bg-muted border border-border/70 text-muted-foreground shrink-0 ml-1">
                                    {link.tag}
                                  </span>
                                )}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>

                {/* Bottom Dispatch Ribbon */}
                <div className="bg-muted/30 -mx-6 -mb-4 px-6 py-3 flex items-center justify-between border-t border-border/70">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-[#080808] dark:text-white shrink-0" />
                    <span>Seeking custom surgeon second opinions or unlisted procedures?</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/treatments"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-semibold text-foreground hover:underline transition-colors cursor-pointer"
                    >
                      View All 150+ Treatments →
                    </Link>
                    <Link
                      href="/medical-inquiry"
                      onClick={() => setActiveMenu(null)}
                      className="px-4 py-2 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-medium hover:bg-[#222222] dark:hover:bg-[#eaeaea] transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>Submit Medical Case</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'hospitals' && (
            <div
              className="absolute left-0 right-0 top-full pt-2 mx-auto max-w-[880px] xl:max-w-[940px] animate-in fade-in zoom-in-95 duration-150 z-50 px-2 sm:px-0"
              onMouseEnter={() => handleMouseEnter('hospitals')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="bg-card/98 dark:bg-[#0c121e]/98 backdrop-blur-2xl rounded-[12px] shadow-2xl border border-border/85 overflow-hidden p-4 sm:p-5 space-y-3.5">
                {/* Header Strip with Live Active Badge and Interactive Top Hub Cities */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-border/70">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-[6px] bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                          Top Partner Tertiary Institutions
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          50+ Verified Centers
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Direct surgeon reviews &amp; expedited priority medical visas
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground flex-wrap">
                    {(['All', 'Delhi NCR', 'Mumbai', 'Chennai', 'Bengaluru'] as const).map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setSelectedHubCity(city)}
                        className={cn(
                          'px-2.5 py-1 rounded-full text-[10px] font-medium transition-all cursor-pointer border',
                          selectedHubCity === city
                            ? 'bg-foreground text-background font-semibold border-foreground shadow-xs'
                            : 'bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border-border/60'
                        )}
                      >
                        {city === 'All' ? 'All Hubs' : city}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hospital Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredHospitals.map((hosp) => (
                    <Link
                      key={hosp.id || hosp.name}
                      href="/hospitals"
                      onClick={() => setActiveMenu(null)}
                      className="p-3 sm:p-3.5 rounded-[10px] bg-card/75 dark:bg-[#131b29]/75 hover:bg-card dark:hover:bg-[#172234] transition-all duration-200 border border-border/80 hover:border-primary/50 hover:shadow-md relative overflow-hidden flex flex-col justify-between group/hosp cursor-pointer"
                    >
                      {/* Top Ambient Glow Indicator on Hover */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover/hosp:opacity-100 transition-opacity" />

                      <div className="space-y-2">
                        {/* Title & Bed Count */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            {hosp.badge && (
                              <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-[3px] bg-primary/10 text-primary border border-primary/20 mb-1 uppercase tracking-tight">
                                {hosp.badge}
                              </span>
                            )}
                            <h4 className="text-[13px] font-bold text-foreground leading-snug group-hover/hosp:text-primary transition-colors">
                              {hosp.name}
                            </h4>
                          </div>
                          <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-[4px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0 flex items-center gap-1">
                            <BedDouble className="h-3 w-3" />
                            {hosp.beds}
                          </span>
                        </div>

                        {/* Location & Accreditation Row */}
                        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground pt-0.5">
                          <span className="flex items-center gap-1 font-medium text-foreground/80">
                            <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
                            {hosp.city}, {hosp.state}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-800 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 px-1.5 py-0.5 rounded-[3px] text-[10px]">
                            <ShieldCheck className="h-3 w-3" />
                            {hosp.accreditation}
                          </span>
                        </div>

                        {/* Specialty Tags */}
                        {hosp.specialityTags && hosp.specialityTags.length > 0 ? (
                          <div className="flex items-center gap-1.5 flex-wrap pt-1">
                            {hosp.specialityTags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-medium px-2 py-0.5 rounded-[3px] bg-muted/60 dark:bg-muted/40 text-foreground/80 border border-border/60"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div className="text-[10px] text-muted-foreground truncate pt-0.5">
                            {hosp.speciality}
                          </div>
                        )}
                      </div>

                      {/* Rating & Action Strip (Always visible CTA) */}
                      <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-border/50 text-[11px]">
                        <div className="flex items-center gap-1 text-amber-500 font-semibold">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span>{hosp.rating}</span>
                          <span className="text-[10px] text-muted-foreground font-normal">
                            ({hosp.reviewCount.toLocaleString()}+ reviews)
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-primary/85 group-hover/hosp:text-primary transition-all flex items-center gap-1 shrink-0">
                          <span>View Hospital</span>
                          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/hosp:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Footer Strip */}
                <div className="bg-accent/40 dark:bg-accent/20 -mx-4 sm:-mx-5 -mb-4 sm:-mb-5 px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-border/80 text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>All partner hospitals offer VIP international patient lounges &amp; airport pick-up.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/hospitals"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <span>Explore All 50+ Accredited Hospitals</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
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
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search 150+ surgeries &amp; partner hospitals..."
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-9 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
                />
                {mobileSearch && (
                  <button
                    type="button"
                    onClick={() => setMobileSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Direct Contact Action Cards Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* WhatsApp Desk */}
                <a
                  href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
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

                {/* 24/7 International Calling Hotline */}
                <a
                  href="tel:+919810147453"
                  className="p-3 rounded-xl bg-card border border-border/70 dark:border-border/60 flex flex-col justify-between text-left space-y-2 hover:bg-accent transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-7 w-7 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] font-mono text-muted-foreground">
                      24/7
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground leading-tight">Call Desk</div>
                    <div className="text-[10px] text-muted-foreground font-mono truncate">
                      +91 981 014 7453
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
                      View All 50+ Partner Hospitals →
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
                    <span>24/7 Contact &amp; Care Desk</span>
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
                100% Confidential • 24h Medical Panel SLA • No Obligation
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
