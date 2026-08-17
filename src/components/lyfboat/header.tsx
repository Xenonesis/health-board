'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, Search, User, Phone, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { navItems } from '@/components/lyfboat/data/navigation'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeMegaCategory, setActiveMegaCategory] = useState<string | null>(null)
  const { openModal } = useQuoteStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn(
      'sticky top-0 z-50 bg-white dark:bg-slate-900 transition-all duration-300',
      scrolled ? 'shadow-md dark:shadow-slate-950/50' : 'shadow-sm'
    )}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <div className="relative">
                <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center shadow-medical">
                  <Heart className="h-5 w-5 text-white fill-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white dark:border-slate-900" />
              </div>
              <div className="leading-none">
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Lyf<span className="text-sky-500">boat</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 tracking-wide">MEDICAL ADVISORY</div>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-orange-500 text-white leading-tight">INDIA</span>
                </div>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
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
                    'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    item.highlight
                      ? 'text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50'
                      : 'text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/50'
                  )}
                >
                  {item.label}
                  {item.mega && <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', megaOpen && 'rotate-180')} />}
                </a>

                {/* Mega Menu */}
                {item.mega && megaOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[760px]">
                    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                      <div className="grid grid-cols-3 gap-0">
                        {item.mega.categories.map((cat) => (
                          <div key={cat.title} className="p-4 border-r border-slate-50 dark:border-slate-700 last:border-r-0 hover:bg-sky-50/50 dark:hover:bg-sky-950/30 transition-colors">
                            <h4 className="text-xs font-bold uppercase tracking-wide text-sky-600 dark:text-sky-400 mb-2">{cat.title}</h4>
                            <ul className="space-y-1.5">
                              {cat.links.map((link) => (
                                <li key={link}>
                                  <a
                                    href="#procedures"
                                    className="text-sm text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:translate-x-0.5 inline-block transition-all"
                                  >
                                    {link}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-slate-800 dark:to-slate-800 p-3 flex items-center justify-between">
                        <span className="text-xs text-slate-600 dark:text-slate-300">Can&apos;t find your procedure?</span>
                        <button
                          onClick={() => openModal()}
                          className="text-xs font-semibold text-sky-600 hover:underline"
                        >
                          Request a Quote →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="/medical-inquiry"
              className="h-9 px-3.5 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-medical transition-all"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              <span>Get Medical Assistance</span>
            </Link>
            <ThemeToggle />
            <Link
              href="/admin/leads"
              className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors flex items-center gap-1"
            >
              <User className="h-3.5 w-3.5 text-slate-400" />
              <span>Admin CRM</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              className="p-2 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900">
          <nav className="container mx-auto px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.label} className="mb-2">
                <button
                  onClick={() => {
                    setMobileOpen(false); // close mobile menu when clicking a nav item
                    if (item.mega) {
                      setActiveMegaCategory(
                        activeMegaCategory === item.label ? null : item.label
                      );
                    }
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/50`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  <span>{item.label}</span>
                  {item.mega && (
                    <ChevronDown className={cn(
                      'h-3 w-3 transition-transform',
                      activeMegaCategory === item.label && 'rotate-180',
                    )} />
                  )}
                </button>
                {item.mega && activeMegaCategory === item.label && (
                  <div className="ml-4 mt-2 space-y-1">
                    {item.mega.categories.map((cat) => (
                      <div key={cat.title} className="mb-2">
                        <h3 className="text-xs font-medium text-sky-600 dark:text-sky-400">{cat.title}</h3>
                        <ul className="space-y-1 pl-2">
                          {cat.links.map((link) => (
                            <li key={link}>
                              <a
                                href="#"
                                className="block text-sm text-slate-600 dark:text-slate-400 hover:text-sky-600"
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
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2">
              <Button
                onClick={() => { openModal(); setMobileOpen(false) }}
                className="w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white"
              >
                Get a Free Quote
              </Button>
              <a href="tel:+919810147453" className="flex items-center justify-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                <Phone className="h-4 w-4 text-sky-500" />
                +91 981 014 7453
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
