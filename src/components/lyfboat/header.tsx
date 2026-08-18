'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, User, Heart, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { navItems } from '@/components/lyfboat/data/navigation'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeMegaCategory, setActiveMegaCategory] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border transition-[box-shadow,border-color] duration-200',
        scrolled ? 'shadow-warm-card border-border/80' : ''
      )}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* 1. Left: MediserveIndia Clinical Brand */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-primary">
            <div className="relative">
              <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-coral transition-transform group-hover:translate-y-[-1px]">
                <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
              </div>
              <div
                className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-700 border-2 border-card"
                title="Verified NABH & JCI Partner Network"
              />
            </div>
            <div className="leading-tight">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-display">
                Mediserve<span className="text-primary">India</span>
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-mono tracking-wider text-muted-foreground uppercase">
                  Patient Concierge
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40">
                  NABH Partner
                </span>
              </div>
            </div>
          </Link>

          {/* 2. Center: Structured Navigation Nodes */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.mega && setMegaOpen(true)}
                onMouseLeave={() => item.mega && setMegaOpen(false)}
              >
                <a
                  href={item.href}
                  className={cn(
                    'flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors',
                    item.highlight
                      ? 'text-primary bg-accent font-bold'
                      : 'text-foreground hover:text-primary hover:bg-secondary'
                  )}
                >
                  <span>{item.label}</span>
                  {item.mega && (
                    <ChevronDown
                      className={cn('h-3.5 w-3.5 text-muted-foreground transition-transform duration-200', megaOpen && 'rotate-180 text-primary')}
                      aria-hidden="true"
                    />
                  )}
                </a>

                {/* Clinical Specialities Mega Menu */}
                {item.mega && megaOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[760px] animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="bg-card rounded-2xl shadow-warm-card border border-border overflow-hidden">
                      <div className="grid grid-cols-3 gap-0">
                        {item.mega.categories.map((cat) => (
                          <div
                            key={cat.title}
                            className="p-5 border-r border-border last:border-r-0 hover:bg-secondary/40 transition-colors"
                          >
                            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary mb-3">
                              {cat.title}
                            </h4>
                            <ul className="space-y-2">
                              {cat.links.map((link) => (
                                <li key={link}>
                                  <a
                                    href="#procedures"
                                    onClick={() => setMegaOpen(false)}
                                    className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group/link"
                                  >
                                    <span>{link}</span>
                                    <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-[opacity,transform] text-primary" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="bg-secondary/70 px-5 py-3 flex items-center justify-between border-t border-border">
                        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                          <span>Need an unlisted clinical procedure estimate?</span>
                        </span>
                        <Link
                          href="/medical-inquiry"
                          onClick={() => setMegaOpen(false)}
                          className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                        >
                          <span>Submit Medical Case</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* 3. Right: WhatsApp Concierge + Free Doctor Opinion CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>WhatsApp Concierge</span>
            </a>

            <Link
              href="/medical-inquiry"
              className="h-10 px-5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center gap-2 shadow-coral transition-colors active:translate-y-[1px]"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>Free Doctor Opinion</span>
            </Link>

            <ThemeToggle />

            <Link
              href="/admin/leads"
              className="h-10 px-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-medium transition-colors flex items-center gap-1.5"
              title="Staff Medical Portal"
            >
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="hidden xl:inline">Portal</span>
            </Link>
          </div>

          {/* Mobile Actions */}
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
              className="p-2 rounded-xl text-foreground hover:bg-secondary transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card shadow-warm-card">
          <nav className="container mx-auto px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.label} className="mb-2">
                <button
                  onClick={() => {
                    if (item.mega) {
                      setActiveMegaCategory(activeMegaCategory === item.label ? null : item.label)
                    } else {
                      setMobileOpen(false)
                    }
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-primary" />
                    <span>{item.label}</span>
                  </div>
                  {item.mega && (
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-muted-foreground transition-transform',
                        activeMegaCategory === item.label && 'rotate-180 text-primary'
                      )}
                    />
                  )}
                </button>
                {item.mega && activeMegaCategory === item.label && (
                  <div className="ml-4 mt-2 space-y-3 p-3.5 rounded-xl bg-secondary border border-border">
                    {item.mega.categories.map((cat) => (
                      <div key={cat.title}>
                        <h5 className="text-[11px] font-mono font-bold text-primary uppercase mb-1">{cat.title}</h5>
                        <ul className="space-y-1 pl-2">
                          {cat.links.map((link) => (
                            <li key={link}>
                              <a
                                href="#procedures"
                                onClick={() => setMobileOpen(false)}
                                className="block text-xs text-muted-foreground hover:text-primary py-1"
                              >
                                {link}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-border space-y-2.5">
              <a
                href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold text-xs flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                <span>Chat with WhatsApp Coordinator</span>
              </a>

              <Link
                href="/medical-inquiry"
                onClick={() => setMobileOpen(false)}
                className="w-full h-11 rounded-full bg-primary text-primary-foreground font-semibold text-xs flex items-center justify-center gap-2 shadow-coral"
              >
                <Heart className="h-4 w-4 fill-current" />
                <span>Submit Free Medical Inquiry</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
