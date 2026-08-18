'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Menu,
  X,
  ChevronDown,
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
  const [activeMenu, setActiveMenu] = useState<'treatments' | 'hospitals' | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  return (
    <header
      ref={navRef}
      className={cn(
        'sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border transition-[box-shadow,border-color,background-color] duration-200',
        scrolled ? 'shadow-warm-card border-border/90' : ''
      )}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* 1. Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded-xl"
            aria-label="MediserveIndia Home"
          >
            <div className="relative">
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-coral transition-transform group-hover:translate-y-[-1px]">
                <Heart className="h-6 w-6 fill-current" aria-hidden="true" />
              </div>
              <span
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-600 border-2 border-card ring-1 ring-emerald-500/20"
                title="Verified NABH & JCI Hospital Partner Network"
              />
            </div>

            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-display">
                  Mediserve<span className="text-primary">India</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-mono tracking-wider text-muted-foreground uppercase font-medium">
                  Patient Concierge
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50 font-mono">
                  JCI / NABH Partner
                </span>
              </div>
            </div>
          </Link>

          {/* 2. Desktop Navigation Nodes */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {/* Treatments Mega Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu('treatments')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'treatments' ? null : 'treatments')}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors',
                  activeMenu === 'treatments'
                    ? 'bg-accent text-primary font-bold'
                    : 'text-foreground hover:text-primary hover:bg-secondary'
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
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[840px] animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  <div className="bg-card rounded-3xl shadow-warm-card border border-border overflow-hidden p-6 space-y-6">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                          Clinical Speciality Directory
                        </span>
                        <span className="text-border">•</span>
                        <span className="text-xs text-muted-foreground">Transparent indicative price bands in ₹ and $</span>
                      </div>
                      <Link
                        href="/#procedures"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                      >
                        <span>View All Procedures</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>

                    {/* 6 Specialities Grid */}
                    <div className="grid grid-cols-3 gap-6">
                      {treatmentCategories.map((cat) => {
                        const Icon = cat.icon
                        return (
                          <div key={cat.title} className="space-y-2.5">
                            <div className="flex items-center gap-2">
                              <div className="h-7 w-7 rounded-lg bg-accent text-primary flex items-center justify-center shrink-0">
                                <Icon className="h-3.5 w-3.5" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-foreground leading-none">{cat.title}</h4>
                                <span className="font-mono text-[10px] text-muted-foreground">{cat.startingPrice}</span>
                              </div>
                            </div>
                            <ul className="space-y-1 pl-9">
                              {cat.links.slice(0, 4).map((link) => (
                                <li key={link}>
                                  <Link
                                    href="/#procedures"
                                    onClick={() => setActiveMenu(null)}
                                    className="text-[11px] text-muted-foreground hover:text-primary transition-colors block py-0.5"
                                  >
                                    {link}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      })}
                    </div>

                    {/* Bottom Dispatch Ribbon */}
                    <div className="bg-secondary/70 -mx-6 -mb-6 px-6 py-3.5 flex items-center justify-between border-t border-border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                        <span>Seeking an unlisted surgery or rare disease second opinion?</span>
                      </div>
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
              )}
            </div>

            {/* Accredited Hospitals Mega Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu('hospitals')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'hospitals' ? null : 'hospitals')}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors',
                  activeMenu === 'hospitals'
                    ? 'bg-accent text-primary font-bold'
                    : 'text-foreground hover:text-primary hover:bg-secondary'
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
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[720px] animate-in fade-in slide-in-from-top-1 duration-150 z-50">
                  <div className="bg-card rounded-3xl shadow-warm-card border border-border overflow-hidden p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                        Top Partner Tertiary Institutions
                      </span>
                      <span className="text-xs text-muted-foreground">Delhi NCR · Mumbai · Chennai · Bengaluru</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {hospitalHighlights.map((hosp) => (
                        <div
                          key={hosp.name}
                          className="p-3 rounded-2xl bg-secondary/50 border border-border hover:border-primary/40 transition-colors space-y-1"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-xs font-bold text-foreground leading-snug">{hosp.name}</h4>
                            <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                              {hosp.beds}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground">{hosp.city} · {hosp.accreditation}</div>
                          <div className="text-[10px] text-primary font-medium">{hosp.speciality}</div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-secondary/70 -mx-6 -mb-6 px-6 py-3 flex items-center justify-between border-t border-border text-xs">
                      <span className="text-muted-foreground">All partner hospitals feature dedicated international patient lounges.</span>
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
              className="px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              Cost Calculator
            </Link>

            <Link
              href="/#how-it-works"
              className="px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              Care Protocol
            </Link>

            <Link
              href="/#testimonials"
              className="px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              Patient Stories
            </Link>

            <Link
              href="/#faq"
              className="px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide text-foreground hover:text-primary hover:bg-secondary transition-colors"
            >
              FAQ
            </Link>
          </nav>

          {/* 3. Action Buttons Suite */}
          <div className="hidden lg:flex items-center gap-3">
            {/* WhatsApp Concierge Button */}
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold flex items-center gap-2 transition-colors shadow-subtle"
              title="Direct WhatsApp Coordinator Channel"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>WhatsApp Concierge</span>
            </a>

            {/* Primary Action CTA */}
            <Link
              href="/medical-inquiry"
              className="h-10 px-5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center gap-2 shadow-coral transition-colors active:translate-y-[1px]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>Free Doctor Opinion</span>
              <ArrowRight className="h-3 w-3" />
            </Link>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Staff Portal */}
            <Link
              href="/admin/leads"
              className="h-10 px-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-medium transition-colors flex items-center gap-1.5"
              title="Hospital Staff Medical Portal"
            >
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="hidden xl:inline">Portal</span>
            </Link>
          </div>

          {/* Mobile Actions (< 1024px) */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/medical-inquiry"
              className="h-9 px-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-xs flex items-center gap-1.5 shadow-coral active:translate-y-[1px]"
            >
              <Heart className="h-3 w-3 fill-current" />
              <span>Intake</span>
            </Link>

            <ThemeToggle />

            <button
              type="button"
              className="p-2 rounded-xl text-foreground hover:bg-secondary transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card shadow-warm-card animate-in fade-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto">
          <nav className="container mx-auto px-4 py-5 space-y-3">
            {/* Quick Emergency / WhatsApp Strip */}
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold text-xs flex items-center justify-between px-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                <MessageSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                <span>24/7 WhatsApp Patient Desk</span>
              </div>
              <span className="font-mono text-[11px] font-bold">&lt; 5m SLA</span>
            </a>

            {/* Accordion: Treatments */}
            <div className="rounded-2xl border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === 'treatments' ? null : 'treatments')}
                className="w-full flex items-center justify-between p-3.5 text-xs font-bold text-foreground bg-secondary/40 hover:bg-secondary transition-colors text-left"
              >
                <span>Specialized Treatments &amp; Surgeries</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-muted-foreground transition-transform',
                    mobileAccordion === 'treatments' && 'rotate-180 text-primary'
                  )}
                />
              </button>

              {mobileAccordion === 'treatments' && (
                <div className="p-4 bg-card space-y-3 border-t border-border">
                  {treatmentCategories.map((cat) => (
                    <div key={cat.title}>
                      <div className="text-[11px] font-mono font-bold text-primary uppercase">{cat.title}</div>
                      <div className="text-[10px] text-muted-foreground mb-1">{cat.startingPrice}</div>
                      <ul className="space-y-1 pl-2">
                        {cat.links.map((link) => (
                          <li key={link}>
                            <Link
                              href="/#procedures"
                              onClick={() => setMobileOpen(false)}
                              className="text-xs text-muted-foreground hover:text-primary py-0.5 block"
                            >
                              {link}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Hospitals */}
            <div className="rounded-2xl border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === 'hospitals' ? null : 'hospitals')}
                className="w-full flex items-center justify-between p-3.5 text-xs font-bold text-foreground bg-secondary/40 hover:bg-secondary transition-colors text-left"
              >
                <span>Accredited Hospitals</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-muted-foreground transition-transform',
                    mobileAccordion === 'hospitals' && 'rotate-180 text-primary'
                  )}
                />
              </button>

              {mobileAccordion === 'hospitals' && (
                <div className="p-4 bg-card space-y-2.5 border-t border-border">
                  {hospitalHighlights.map((hosp) => (
                    <div key={hosp.name} className="p-2.5 rounded-xl bg-secondary/50 text-xs">
                      <div className="font-bold text-foreground">{hosp.name}</div>
                      <div className="text-[11px] text-muted-foreground">{hosp.city} · {hosp.beds}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Direct Mobile Links */}
            <div className="space-y-1 pt-1">
              <Link
                href="/#cost-calculator"
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Cost Calculator
              </Link>
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Care Protocol &amp; Visa Support
              </Link>
              <Link
                href="/#testimonials"
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Verified Patient Stories
              </Link>
              <Link
                href="/#faq"
                onClick={() => setMobileOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                FAQ &amp; Clinical Disclaimers
              </Link>
            </div>

            {/* Primary Action Button */}
            <div className="pt-3 border-t border-border space-y-2">
              <Link
                href="/medical-inquiry"
                onClick={() => setMobileOpen(false)}
                className="w-full h-12 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center gap-2 shadow-coral"
              >
                <Heart className="h-4 w-4 fill-current" />
                <span>Submit Free Medical Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/admin/leads"
                onClick={() => setMobileOpen(false)}
                className="w-full h-10 rounded-full bg-secondary text-foreground border border-border font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <User className="h-4 w-4 text-muted-foreground" />
                <span>Hospital Staff CRM Portal</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
