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
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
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
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('treatments')
  const [megaSearch, setMegaSearch] = useState('')
  const [mobileSearch, setMobileSearch] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const { currency } = useCurrencyStore()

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
        className="w-full bg-background/95 backdrop-blur-xl border-b border-[#d8d8d8] dark:border-[#262626]"
      >
        <div className="container mx-auto px-4 sm:px-6 relative">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* 1. MediserveIndia Brand Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[4px]"
              aria-label="MediserveIndia Home"
              onClick={() => setActiveMenu(null)}
            >
              <div className="relative flex items-center justify-center h-10 w-10 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-bold text-lg">
                <span>M</span>
              </div>

              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-[22px] font-semibold tracking-tight text-foreground">
                    Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">India</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] font-mono tracking-wider text-muted-foreground uppercase font-medium">
                    Patient Concierge
                  </span>
                </div>
              </div>
            </Link>

            {/* 2. Desktop Navigation Nodes */}
            <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
              {/* Treatments Mega Trigger */}
              <div
                onMouseEnter={() => handleMouseEnter('treatments')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveMenu((prev) => (prev === 'treatments' ? null : 'treatments'))}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-xs font-medium tracking-wide transition-colors cursor-pointer border',
                    activeMenu === 'treatments'
                      ? 'bg-accent text-foreground border-[#d8d8d8] dark:border-[#262626]'
                      : 'text-[#363636] dark:text-[#d4d4d4] border-transparent hover:text-foreground hover:bg-accent'
                  )}
                  aria-expanded={activeMenu === 'treatments'}
                >
                  <span>Treatments &amp; Surgeries</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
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
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-xs font-medium tracking-wide transition-colors cursor-pointer border',
                    activeMenu === 'hospitals'
                      ? 'bg-accent text-foreground border-[#d8d8d8] dark:border-[#262626]'
                      : 'text-[#363636] dark:text-[#d4d4d4] border-transparent hover:text-foreground hover:bg-accent'
                  )}
                  aria-expanded={activeMenu === 'hospitals'}
                >
                  <span>Accredited Hospitals</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
                      activeMenu === 'hospitals' && 'rotate-180 text-foreground'
                    )}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Direct Links to Dedicated Pages */}
              <Link
                href="/doctors"
                className="px-3 py-2 rounded-[4px] text-xs font-medium tracking-wide text-[#363636] dark:text-[#d4d4d4] hover:text-foreground hover:bg-accent transition-colors"
              >
                Doctors
              </Link>

              <Link
                href="/about"
                className="px-3 py-2 rounded-[4px] text-xs font-medium tracking-wide text-[#363636] dark:text-[#d4d4d4] hover:text-foreground hover:bg-accent transition-colors"
              >
                About Us
              </Link>

              <Link
                href="/blog"
                className="px-3 py-2 rounded-[4px] text-xs font-medium tracking-wide text-[#363636] dark:text-[#d4d4d4] hover:text-foreground hover:bg-accent transition-colors"
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className="px-3 py-2 rounded-[4px] text-xs font-medium tracking-wide text-[#363636] dark:text-[#d4d4d4] hover:text-foreground hover:bg-accent transition-colors"
              >
                Contact
              </Link>

              <a
                href="/#cost-calculator"
                onClick={(e) => scrollToSection(e, 'cost-calculator')}
                className="px-3 py-2 rounded-[4px] text-xs font-medium tracking-wide text-[#363636] dark:text-[#d4d4d4] hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
              >
                Cost Calculator
              </a>
            </nav>

            {/* 3. Action Buttons Suite (Desktop: xl:flex) */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              {/* Branded Emerald WhatsApp Concierge Button */}
              <a
                href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3.5 rounded-[4px] bg-emerald-500/10 dark:bg-emerald-500/15 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 dark:border-emerald-500/40 text-xs font-medium flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs group"
                title="Direct 24/7 WhatsApp Medical Coordinator Channel"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300 shrink-0 group-hover:scale-105 transition-transform" />
                <span className="whitespace-nowrap font-medium">WhatsApp Desk</span>
              </a>

              {/* Primary Action CTA */}
              <Link
                href="/medical-inquiry"
                className="h-10 px-5 rounded-[4px] bg-[#080808] dark:bg-white hover:bg-[#222222] dark:hover:bg-[#eaeaea] text-white dark:text-[#080808] font-medium text-xs flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs group"
              >
                <span className="whitespace-nowrap font-medium">Get Free Doctor Opinion</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Staff Portal with unified 4px radius */}
              <Link
                href="/admin/leads"
                className="h-10 px-3 rounded-[4px] bg-background hover:bg-accent text-foreground border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                title="Hospital Staff Medical Portal"
              >
                <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span>Portal</span>
              </Link>
            </div>

            {/* 4. Mobile Controls (xl:hidden) */}
            <div className="flex xl:hidden items-center gap-2">
              <Link
                href="/medical-inquiry"
                className="h-9 px-3 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-medium text-xs flex items-center gap-1.5 whitespace-nowrap"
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
                    ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] border-[#080808] dark:border-white'
                    : 'bg-background hover:bg-accent border-[#d8d8d8] dark:border-[#262626]'
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Desktop Mega Menus */}
          {activeMenu === 'treatments' && (
            <div
              className="absolute left-0 right-0 top-full pt-2 mx-auto max-w-[960px] animate-in fade-in zoom-in-95 duration-150 z-50"
              onMouseEnter={() => handleMouseEnter('treatments')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="bg-white dark:bg-[#121212] rounded-[8px] shadow-layered border border-[#d8d8d8] dark:border-[#262626] overflow-hidden p-6 space-y-4">
                {/* Header Row with Search */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#d8d8d8] dark:border-[#262626] gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground flex items-center gap-1.5">
                      <Stethoscope className="h-3.5 w-3.5 text-[#080808] dark:text-white" />
                      Clinical Specialty Directory
                    </span>
                    <span className="text-[#d8d8d8] dark:text-[#262626]">•</span>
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
                      className="w-full h-8 pl-8 pr-3 text-xs rounded-[4px] bg-[#fafafa] dark:bg-[#1c1c1c] border border-[#d8d8d8] dark:border-[#262626] focus:border-[#080808] dark:focus:border-white focus:outline-none placeholder:text-muted-foreground text-foreground transition-colors"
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
                                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-[2px] bg-white dark:bg-[#262626] border border-[#d8d8d8] dark:border-[#333333] text-muted-foreground shrink-0 ml-1">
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
                <div className="bg-[#f7f7f7] dark:bg-[#181818] -mx-6 -mb-4 px-6 py-3 flex items-center justify-between border-t border-[#d8d8d8] dark:border-[#262626]">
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
              className="absolute left-0 right-0 top-full pt-2 mx-auto max-w-[800px] animate-in fade-in zoom-in-95 duration-150 z-50"
              onMouseEnter={() => handleMouseEnter('hospitals')}
              onMouseLeave={handleMouseLeave}
            >
              <div className="bg-white dark:bg-[#121212] rounded-[8px] shadow-layered border border-[#d8d8d8] dark:border-[#262626] overflow-hidden p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#d8d8d8] dark:border-[#262626]">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#080808] dark:text-white" />
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
                      Top Partner Tertiary Institutions
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">Delhi NCR · Mumbai · Chennai · Bengaluru</span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {hospitalHighlights.map((hosp) => (
                    <div
                      key={hosp.name}
                      className="p-3.5 rounded-[8px] bg-[#fafafa] dark:bg-[#171717] border border-[#e8e8e8] dark:border-[#222222] hover:bg-white dark:hover:bg-[#1c1c1c] hover:border-[#3b89ff]/40 transition-all space-y-1.5 group/hosp"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-foreground leading-snug">
                          {hosp.name}
                        </h4>
                        <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-[2px] bg-white dark:bg-[#222222] border border-[#d8d8d8] dark:border-[#333333] text-foreground shrink-0">
                          {hosp.beds}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          {hosp.city}, {hosp.state}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-foreground">
                          {hosp.accreditation}
                        </span>
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">
                        {hosp.speciality}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#f7f7f7] dark:bg-[#181818] -mx-6 -mb-4 px-6 py-3 flex items-center justify-between border-t border-[#d8d8d8] dark:border-[#262626] text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-[#080808] dark:text-white" />
                    <span>All partner facilities offer priority airport transfers &amp; international suites.</span>
                  </div>
                  <Link
                    href="/hospitals"
                    onClick={() => setActiveMenu(null)}
                    className="text-xs font-semibold text-foreground hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Explore All 50+ Accredited Hospitals</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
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
            <div className="h-16 px-4 flex items-center justify-between border-b border-[#d8d8d8] dark:border-[#262626] bg-background shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2.5"
                onClick={() => setMobileOpen(false)}
              >
                <div className="h-8 w-8 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-bold flex items-center justify-center">
                  <span>M</span>
                </div>
                <div>
                  <span className="text-lg font-semibold text-foreground">
                    Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">India</span>
                  </span>
                  <div className="text-[9px] font-mono text-muted-foreground uppercase">
                    Patient Concierge
                  </div>
                </div>
              </Link>

              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 w-9 rounded-[4px] bg-background hover:bg-accent border border-[#d8d8d8] dark:border-[#262626] flex items-center justify-center text-foreground transition-colors cursor-pointer"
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
                  className="w-full h-11 pl-10 pr-9 text-xs rounded-[4px] bg-background border border-[#d8d8d8] dark:border-[#262626] focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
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
                  className="p-3 rounded-[8px] bg-card border border-[#d8d8d8] dark:border-[#262626] flex flex-col justify-between text-left space-y-2 hover:bg-accent transition-colors"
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
              <div className="rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] overflow-hidden bg-card">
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
                  <div className="p-3 bg-background space-y-3 border-t border-[#d8d8d8] dark:border-[#262626]">
                    {treatmentCategories.map((cat) => {
                      return (
                        <div
                          key={cat.title}
                          className="p-3 rounded-[4px] bg-card border border-[#d8d8d8] dark:border-[#262626] space-y-2"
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
              <div className="rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] overflow-hidden bg-card">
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
                  <div className="p-3 bg-background space-y-2.5 border-t border-[#d8d8d8] dark:border-[#262626]">
                    {hospitalHighlights.map((hosp) => (
                      <div
                        key={hosp.name}
                        className="p-3 rounded-[4px] bg-card border border-[#d8d8d8] dark:border-[#262626] space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-semibold text-xs text-foreground">{hosp.name}</div>
                          <span className="font-mono text-[9px] text-muted-foreground">
                            {hosp.beds}
                          </span>
                        </div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{hosp.city}, {hosp.state}</span>
                          <span>•</span>
                          <span className="text-foreground">{hosp.accreditation}</span>
                        </div>
                      </div>
                    ))}
                    <a
                      href="/#hospitals"
                      onClick={(e) => scrollToSection(e, 'hospitals')}
                      className="block text-center text-xs font-medium text-foreground hover:underline pt-1 cursor-pointer"
                    >
                      View All 50+ Partner Hospitals →
                    </a>
                  </div>
                )}
              </div>

              {/* Quick Links Menu List to Dedicated Routes */}
              <div className="rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] overflow-hidden bg-card divide-y divide-[#d8d8d8] dark:divide-[#262626]">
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
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-[#d8d8d8] dark:border-[#262626] shadow-layered space-y-2 z-[101]">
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
