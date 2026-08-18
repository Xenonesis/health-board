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
  Sparkles,
  Search,
  Star,
  Globe,
  Calculator,
  Compass,
  FileText,
  Check,
  Lock,
  BedDouble,
  MapPin,
  Flame,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import {
  treatmentCategories,
  hospitalHighlights,
  primaryNavItems,
} from '@/components/lyfboat/data/navigation'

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

  useEffect(() => {
    setMounted(true)
  }, [])

  // Track scroll position for sticky styling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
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

  // Close mobile menu on Escape key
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
    }, 180)
  }

  // Filtered procedures for mega search
  const filteredCategories = useMemo(() => {
    if (!megaSearch.trim()) return treatmentCategories
    const q = megaSearch.toLowerCase()
    return treatmentCategories
      .map((cat) => {
        const matchesCategory = cat.title.toLowerCase().includes(q)
        const matchingLinks = cat.links.filter((l) => l.name.toLowerCase().includes(q))
        if (matchesCategory || matchingLinks.length > 0) {
          return {
            ...cat,
            links: matchesCategory ? cat.links : matchingLinks,
          }
        }
        return null
      })
      .filter(Boolean) as typeof treatmentCategories
  }, [megaSearch])

  // Filtered items for mobile search
  const mobileFilteredProcedures = useMemo(() => {
    if (!mobileSearch.trim()) return []
    const q = mobileSearch.toLowerCase()
    const results: { category: string; name: string }[] = []
    treatmentCategories.forEach((cat) => {
      cat.links.forEach((l) => {
        if (l.name.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q)) {
          results.push({ category: cat.title, name: l.name })
        }
      })
    })
    return results.slice(0, 8)
  }, [mobileSearch])

  const mobileFilteredHospitals = useMemo(() => {
    if (!mobileSearch.trim()) return []
    const q = mobileSearch.toLowerCase()
    return hospitalHighlights.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.speciality.toLowerCase().includes(q)
    )
  }, [mobileSearch])

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          'sticky top-0 z-50 bg-card/95 backdrop-blur-xl border-b border-border/80 transition-all duration-300',
          scrolled ? 'shadow-warm-card border-border/95 bg-card/98 py-0.5' : 'py-1'
        )}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* 1. Brand Identity */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded-2xl py-1 pr-2"
              aria-label="MediserveIndia Home"
              onClick={() => {
                setActiveMenu(null)
                setMobileOpen(false)
              }}
            >
              <div className="relative">
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-gradient-to-br from-primary to-[#d2462c] text-primary-foreground flex items-center justify-center shadow-coral transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                  <Heart className="h-5 w-5 sm:h-5.5 sm:w-5.5 fill-current" aria-hidden="true" />
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-card ring-1 ring-emerald-500/20"
                  title="Verified NABH & JCI Hospital Partner Network"
                />
              </div>

              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-[22px] font-bold tracking-tight text-foreground font-display">
                    Mediserve<span className="text-primary font-black">India</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-muted-foreground uppercase font-semibold">
                    Patient Concierge
                  </span>
                  <span className="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 font-mono">
                    <ShieldCheck className="h-2.5 w-2.5 shrink-0" />
                    JCI / NABH
                  </span>
                </div>
              </div>
            </Link>

            {/* 2. Desktop Navigation Nodes (xl:flex) */}
            <nav className="hidden xl:flex items-center gap-1.5" aria-label="Main Navigation">
              {/* Treatments Mega Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('treatments')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'treatments' ? null : 'treatments')}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-150',
                    activeMenu === 'treatments'
                      ? 'bg-accent text-primary font-bold shadow-subtle'
                      : 'text-foreground hover:text-primary hover:bg-secondary/80'
                  )}
                  aria-expanded={activeMenu === 'treatments'}
                >
                  <span>Treatments &amp; Surgeries</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
                      activeMenu === 'treatments' && 'rotate-180 text-primary'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Treatments Mega Menu */}
                {activeMenu === 'treatments' && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[880px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                    <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden p-6 space-y-5 backdrop-blur-2xl">
                      {/* Header Row with Search */}
                      <div className="flex items-center justify-between pb-3.5 border-b border-border/80 gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                              <Stethoscope className="h-3.5 w-3.5" />
                              Clinical Specialty Directory
                            </span>
                            <span className="text-border">•</span>
                            <span className="text-xs text-muted-foreground">150+ Verified Surgical Procedures</span>
                          </div>
                        </div>

                        {/* Quick Filter Search inside mega menu */}
                        <div className="relative w-64">
                          <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Search procedure..."
                            value={megaSearch}
                            onChange={(e) => setMegaSearch(e.target.value)}
                            className="w-full h-8 pl-8 pr-3 text-xs rounded-full bg-secondary/80 border border-border focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-muted-foreground/70"
                          />
                          {megaSearch && (
                            <button
                              type="button"
                              onClick={() => setMegaSearch('')}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 6 Specialties Grid */}
                      <div className="grid grid-cols-3 gap-5 max-h-[380px] overflow-y-auto pr-1">
                        {filteredCategories.map((cat) => {
                          const Icon = cat.icon
                          return (
                            <div
                              key={cat.title}
                              className="group/card rounded-2xl p-3.5 border border-border/60 bg-secondary/30 hover:bg-secondary/70 hover:border-primary/30 transition-all duration-200 space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <div
                                    className={cn(
                                      'h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover/card:scale-105',
                                      cat.bgLight,
                                      cat.bgDark,
                                      cat.color
                                    )}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-bold text-foreground leading-tight group-hover/card:text-primary transition-colors">
                                      {cat.title}
                                    </h4>
                                    <span className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                                      From {cat.startingPrice} ({cat.startingPriceUsd})
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <ul className="space-y-1 pl-1">
                                {cat.links.slice(0, 4).map((link) => (
                                  <li key={link.name}>
                                    <Link
                                      href="/#procedures"
                                      onClick={() => setActiveMenu(null)}
                                      className="text-[11px] text-muted-foreground hover:text-primary transition-colors flex items-center justify-between py-0.5 group/link"
                                    >
                                      <span className="truncate pr-1 group-hover/link:translate-x-0.5 transition-transform">
                                        {link.name}
                                      </span>
                                      {link.tag && (
                                        <span className="shrink-0 text-[8px] font-bold px-1.5 py-0.2 rounded-full bg-primary/10 text-primary font-mono">
                                          {link.tag}
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        })}
                      </div>

                      {/* Bottom Dispatch Ribbon */}
                      <div className="bg-secondary/70 -mx-6 -mb-6 px-6 py-3 flex items-center justify-between border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span>Seeking custom surgeon second opinions or unlisted procedures?</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Link
                            href="/#procedures"
                            onClick={() => setActiveMenu(null)}
                            className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                          >
                            View All Procedures →
                          </Link>
                          <Link
                            href="/medical-inquiry"
                            onClick={() => setActiveMenu(null)}
                            className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-coral hover:bg-primary/90 transition-colors flex items-center gap-1.5"
                          >
                            <span>Submit Medical Case</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Accredited Hospitals Mega Trigger */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('hospitals')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveMenu(activeMenu === 'hospitals' ? null : 'hospitals')}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-150',
                    activeMenu === 'hospitals'
                      ? 'bg-accent text-primary font-bold shadow-subtle'
                      : 'text-foreground hover:text-primary hover:bg-secondary/80'
                  )}
                  aria-expanded={activeMenu === 'hospitals'}
                >
                  <span>Accredited Hospitals</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
                      activeMenu === 'hospitals' && 'rotate-180 text-primary'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Hospitals Dropdown */}
                {activeMenu === 'hospitals' && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[760px] animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                    <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden p-6 space-y-4 backdrop-blur-2xl">
                      <div className="flex items-center justify-between pb-3 border-b border-border">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-primary" />
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                            Top Partner Tertiary Institutions
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">Delhi NCR · Mumbai · Chennai · Bengaluru</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {hospitalHighlights.map((hosp) => (
                          <div
                            key={hosp.name}
                            className="p-3.5 rounded-2xl bg-secondary/40 border border-border/80 hover:border-primary/40 hover:bg-secondary/70 transition-all duration-150 space-y-1.5 group/hosp"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-xs font-bold text-foreground leading-snug group-hover/hosp:text-primary transition-colors">
                                {hosp.name}
                              </h4>
                              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/50 shrink-0">
                                {hosp.beds}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-muted-foreground/70" />
                                {hosp.city}, {hosp.state}
                              </span>
                              <span>•</span>
                              <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                                {hosp.accreditation}
                              </span>
                            </div>
                            <div className="text-[10px] text-primary/90 font-medium truncate">
                              {hosp.speciality}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-secondary/70 -mx-6 -mb-6 px-6 py-3.5 flex items-center justify-between border-t border-border text-xs">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-3.5 w-3.5 text-primary" />
                          <span>All partner facilities offer priority airport transfers &amp; international suites.</span>
                        </div>
                        <Link
                          href="/#hospitals"
                          onClick={() => setActiveMenu(null)}
                          className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                        >
                          <span>Compare All Hospital Quotes</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Links */}
              <Link
                href="/#cost-calculator"
                className="px-3 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              >
                Cost Calculator
              </Link>

              <Link
                href="/#how-it-works"
                className="px-3 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              >
                Care Protocol
              </Link>

              <Link
                href="/#testimonials"
                className="px-3 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              >
                Patient Stories
              </Link>

              <Link
                href="/#faq"
                className="px-3 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
              >
                FAQ
              </Link>
            </nav>

            {/* 3. Action Buttons Suite (Desktop: xl:flex) */}
            <div className="hidden xl:flex items-center gap-2.5 shrink-0">
              {/* WhatsApp Concierge Button */}
              <a
                href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3.5 rounded-full bg-emerald-50/90 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800 text-xs font-semibold flex items-center gap-2 transition-all shadow-subtle hover:shadow whitespace-nowrap shrink-0"
                title="Direct WhatsApp Coordinator Channel"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span className="whitespace-nowrap">WhatsApp Desk</span>
              </a>

              {/* Primary Action CTA - Fixed whitespace-nowrap */}
              <Link
                href="/medical-inquiry"
                className="h-10 px-4.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs flex items-center gap-2 shadow-coral transition-all hover:shadow-lg active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Heart className="h-3.5 w-3.5 fill-current shrink-0" />
                <span className="whitespace-nowrap">Free Doctor Opinion</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Staff Portal */}
              <Link
                href="/admin/leads"
                className="h-10 px-3 rounded-full bg-secondary/80 hover:bg-secondary text-foreground border border-border text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                title="Hospital Staff Medical Portal"
              >
                <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span>Portal</span>
              </Link>
            </div>

            {/* 4. Mobile Actions (< xl) */}
            <div className="xl:hidden flex items-center gap-2">
              {/* Quick Intake CTA */}
              <Link
                href="/medical-inquiry"
                className="h-9 px-3 sm:px-3.5 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center gap-1.5 shadow-coral active:scale-[0.97] whitespace-nowrap"
              >
                <Heart className="h-3.5 w-3.5 fill-current shrink-0" />
                <span>Free Opinion</span>
              </Link>

              <ThemeToggle />

              {/* Hamburger Button */}
              <button
                type="button"
                className={cn(
                  'h-9 w-9 rounded-xl flex items-center justify-center text-foreground transition-colors border',
                  mobileOpen
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-secondary/80 hover:bg-secondary border-border'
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
      </header>

      {/* 5. Mobile Navigation Fullscreen Drawer via Portal to escape Header positioning/filter containment */}
      {mounted &&
        mobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-2xl flex flex-col animate-in fade-in duration-200">
            {/* Top Bar of Mobile Drawer */}
            <div className="h-16 px-4 flex items-center justify-between border-b border-border/80 bg-card/98 shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2.5"
                onClick={() => setMobileOpen(false)}
              >
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-[#d2462c] text-primary-foreground flex items-center justify-center shadow-coral">
                  <Heart className="h-4.5 w-4.5 fill-current" />
                </div>
                <div>
                  <span className="text-lg font-bold text-foreground font-display">
                    Mediserve<span className="text-primary font-black">India</span>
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
                  className="h-9 w-9 rounded-xl bg-secondary/80 hover:bg-secondary border border-border flex items-center justify-center text-foreground transition-colors"
                  aria-label="Close navigation"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Navigation Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-background/95 pb-32">
              {/* Quick Search Input */}
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search 150+ surgeries &amp; partner hospitals..."
                  value={mobileSearch}
                  onChange={(e) => setMobileSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-9 text-xs rounded-2xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none placeholder:text-muted-foreground shadow-subtle"
                />
                {mobileSearch && (
                  <button
                    type="button"
                    onClick={() => setMobileSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Mobile Search Results */}
              {mobileSearch.trim() && (
                <div className="p-3.5 rounded-2xl bg-card border border-border shadow-subtle space-y-3">
                  <div className="text-[11px] font-mono font-bold text-primary uppercase">
                    Search Results ({mobileFilteredProcedures.length + mobileFilteredHospitals.length})
                  </div>

                  {mobileFilteredProcedures.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase">Procedures</div>
                      {mobileFilteredProcedures.map((item) => (
                        <Link
                          key={item.name}
                          href="/#procedures"
                          onClick={() => setMobileOpen(false)}
                          className="block p-2 rounded-xl bg-secondary/50 border border-border/60 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span>{item.name}</span>
                            <span className="text-[10px] text-muted-foreground font-normal">{item.category}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {mobileFilteredHospitals.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase">Hospitals</div>
                      {mobileFilteredHospitals.map((hosp) => (
                        <Link
                          key={hosp.name}
                          href="/#hospitals"
                          onClick={() => setMobileOpen(false)}
                          className="block p-2 rounded-xl bg-secondary/50 border border-border/60 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span>{hosp.name}</span>
                            <span className="text-[10px] text-emerald-700 dark:text-emerald-400">{hosp.city}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {mobileFilteredProcedures.length === 0 && mobileFilteredHospitals.length === 0 && (
                    <div className="text-xs text-muted-foreground text-center py-2">
                      No matching procedure or hospital found. Submit a case for personalized guidance.
                    </div>
                  )}
                </div>
              )}

              {/* Direct Contact Action Cards Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* WhatsApp Desk */}
                <a
                  href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/90 dark:border-emerald-800/80 flex flex-col justify-between text-left space-y-2 hover:bg-emerald-100 transition-colors shadow-subtle"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-7 w-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200 leading-tight">
                      WhatsApp Desk
                    </div>
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono font-medium">
                      &lt; 5 min SLA
                    </div>
                  </div>
                </a>

                {/* 24/7 International Calling Hotline */}
                <a
                  href="tel:+919810147453"
                  className="p-3 rounded-2xl bg-card border border-border flex flex-col justify-between text-left space-y-2 hover:bg-secondary transition-colors shadow-subtle"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-7 w-7 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-coral">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-primary/10 text-primary font-mono">
                      24/7 LIVE
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground leading-tight">Call Desk</div>
                    <div className="text-[10px] text-muted-foreground font-mono font-semibold truncate">
                      +91 981 014 7453
                    </div>
                  </div>
                </a>
              </div>

              {/* Accordion 1: Specialized Treatments */}
              <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-subtle">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'treatments' ? null : 'treatments')}
                  className="w-full flex items-center justify-between p-4 text-xs font-bold text-foreground bg-secondary/40 hover:bg-secondary transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Stethoscope className="h-3.5 w-3.5" />
                    </div>
                    <span>Specialized Treatments &amp; Surgeries</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-muted-foreground transition-transform duration-200',
                      mobileAccordion === 'treatments' && 'rotate-180 text-primary'
                    )}
                  />
                </button>

                {mobileAccordion === 'treatments' && (
                  <div className="p-3 bg-card space-y-3 border-t border-border">
                    {treatmentCategories.map((cat) => {
                      const Icon = cat.icon
                      return (
                        <div
                          key={cat.title}
                          className="p-3 rounded-xl bg-secondary/30 border border-border/60 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className={cn(
                                  'h-6 w-6 rounded-lg flex items-center justify-center shrink-0 border',
                                  cat.bgLight,
                                  cat.bgDark,
                                  cat.color
                                )}
                              >
                                <Icon className="h-3 w-3" />
                              </div>
                              <div className="text-xs font-bold text-foreground">{cat.title}</div>
                            </div>
                            <span className="font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded-md border border-emerald-200/50 dark:border-emerald-800/50">
                              {cat.startingPrice}
                            </span>
                          </div>

                          <ul className="grid grid-cols-1 gap-1 pl-8">
                            {cat.links.map((link) => (
                              <li key={link.name}>
                                <Link
                                  href="/#procedures"
                                  onClick={() => setMobileOpen(false)}
                                  className="text-xs text-muted-foreground hover:text-primary py-1 flex items-center justify-between"
                                >
                                  <span>{link.name}</span>
                                  {link.tag && (
                                    <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded-full bg-accent text-primary">
                                      {link.tag}
                                    </span>
                                  )}
                                </Link>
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
              <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-subtle">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'hospitals' ? null : 'hospitals')}
                  className="w-full flex items-center justify-between p-4 text-xs font-bold text-foreground bg-secondary/40 hover:bg-secondary transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                      <Building2 className="h-3.5 w-3.5" />
                    </div>
                    <span>Accredited Partner Hospitals</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-muted-foreground transition-transform duration-200',
                      mobileAccordion === 'hospitals' && 'rotate-180 text-primary'
                    )}
                  />
                </button>

                {mobileAccordion === 'hospitals' && (
                  <div className="p-3 bg-card space-y-2.5 border-t border-border">
                    {hospitalHighlights.map((hosp) => (
                      <div
                        key={hosp.name}
                        className="p-3 rounded-xl bg-secondary/30 border border-border/60 space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-bold text-xs text-foreground">{hosp.name}</div>
                          <span className="font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                            {hosp.beds}
                          </span>
                        </div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{hosp.city}, {hosp.state}</span>
                          <span>•</span>
                          <span className="text-emerald-700 dark:text-emerald-400">{hosp.accreditation}</span>
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/#hospitals"
                      onClick={() => setMobileOpen(false)}
                      className="block text-center text-xs font-bold text-primary hover:underline pt-1"
                    >
                      View All 50+ Partner Hospitals →
                    </Link>
                  </div>
                )}
              </div>

              {/* Quick Links Menu List */}
              <div className="rounded-2xl border border-border overflow-hidden bg-card divide-y divide-border/60 shadow-subtle">
                <Link
                  href="/#cost-calculator"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-lg bg-orange-500/10 text-orange-600 flex items-center justify-center">
                      <Calculator className="h-3.5 w-3.5" />
                    </div>
                    <span>Cost Calculator &amp; Quotations</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/#how-it-works"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
                      <Compass className="h-3.5 w-3.5" />
                    </div>
                    <span>Care Protocol &amp; Visa Assistance</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/#testimonials"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-lg bg-rose-500/10 text-rose-600 flex items-center justify-center">
                      <Heart className="h-3.5 w-3.5" />
                    </div>
                    <span>Verified Patient Stories &amp; Reviews</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/#faq"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center">
                      <FileText className="h-3.5 w-3.5" />
                    </div>
                    <span>FAQ &amp; Clinical Disclaimers</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  href="/admin/leads"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between p-3.5 text-xs font-semibold text-foreground hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-6 w-6 rounded-lg bg-secondary text-muted-foreground flex items-center justify-center">
                      <User className="h-3.5 w-3.5" />
                    </div>
                    <span>Hospital Staff CRM Portal</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </div>
            </div>

            {/* Sticky Bottom Action Bar inside Mobile Drawer */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-card/98 border-t border-border shadow-2xl backdrop-blur-md space-y-2 z-[101]">
              <Link
                href="/medical-inquiry"
                onClick={() => setMobileOpen(false)}
                className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-coral active:scale-[0.98] transition-all"
              >
                <Heart className="h-4 w-4 fill-current" />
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
