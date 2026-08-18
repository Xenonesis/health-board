'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, User, Heart, Sparkles } from 'lucide-react'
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
    <header
      className={cn(
        'sticky top-0 z-50 bg-[#FFFFFF] dark:bg-[#1F1B16] border-b border-[#EFECE6] dark:border-white/10 transition-all duration-300',
        scrolled ? 'shadow-warm-card dark:shadow-black/50' : ''
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative">
              <div className="h-10 w-10 rounded-2xl bg-[#E85D42] text-white flex items-center justify-center shadow-coral transition-transform group-hover:scale-105">
                <Heart className="h-5 w-5 fill-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#2D5A43] border-2 border-white dark:border-[#1F1B16]" />
            </div>
            <div className="leading-none">
              <span className="text-xl font-bold tracking-tight text-[#1E1A14] dark:text-[#F4F0E8]">
                Mediserve<span className="text-[#E85D42]">India</span>
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="text-[9.5px] font-mono tracking-wider text-[#6E675F] dark:text-[#A69E94] uppercase">
                  Care Concierge
                </div>
                <span className="text-[8.5px] font-bold px-1.5 py-0.2 rounded-full bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] border border-[#E85D42]/20">
                  EST. 2015
                </span>
              </div>
            </div>
          </Link>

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
                    'flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all',
                    item.highlight
                      ? 'text-[#E85D42] bg-[#FFF5F2] dark:bg-white/5 dark:text-[#F87154]'
                      : 'text-[#1E1A14] dark:text-[#F4F0E8] hover:text-[#E85D42] hover:bg-[#F2EFE9] dark:hover:bg-white/10'
                  )}
                >
                  {item.label}
                  {item.mega && (
                    <ChevronDown className={cn('h-3.5 w-3.5 opacity-60 transition-transform', megaOpen && 'rotate-180')} />
                  )}
                </a>

                {/* Mega Menu */}
                {item.mega && megaOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[780px]">
                    <div className="bg-[#FFFFFF] dark:bg-[#1F1B16] rounded-3xl shadow-warm-card border border-[#EFECE6] dark:border-white/10 overflow-hidden">
                      <div className="grid grid-cols-3 gap-0">
                        {item.mega.categories.map((cat) => (
                          <div
                            key={cat.title}
                            className="p-5 border-r border-[#EFECE6] dark:border-white/10 last:border-r-0 hover:bg-[#FAF8F4] dark:hover:bg-white/5 transition-colors"
                          >
                            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E85D42] mb-3">
                              {cat.title}
                            </h4>
                            <ul className="space-y-2">
                              {cat.links.map((link) => (
                                <li key={link}>
                                  <a
                                    href="#procedures"
                                    className="text-xs font-medium text-[#6E675F] dark:text-[#A69E94] hover:text-[#E85D42] dark:hover:text-[#F87154] hover:translate-x-1 inline-block transition-all"
                                  >
                                    {link}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="bg-[#F2EFE9] dark:bg-black/30 px-5 py-3.5 flex items-center justify-between border-t border-[#EFECE6] dark:border-white/10">
                        <span className="text-xs text-[#6E675F] dark:text-[#A69E94] flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[#E85D42]" />
                          Need an unlisted procedure opinion?
                        </span>
                        <Link
                          href="/medical-inquiry"
                          className="text-xs font-semibold text-[#E85D42] hover:underline"
                        >
                          Submit Medical Case →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/medical-inquiry"
              className="h-10 px-5 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs flex items-center gap-2 shadow-coral transition-all"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              <span>Get Medical Assistance</span>
            </Link>
            <ThemeToggle />
            <Link
              href="/admin/leads"
              className="h-10 px-4 rounded-full bg-[#F2EFE9] dark:bg-white/10 hover:bg-[#EDE9E1] text-[#1E1A14] dark:text-[#F4F0E8] border border-[#EFECE6] dark:border-white/10 text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <User className="h-3.5 w-3.5 text-[#6E675F]" />
              <span>Admin CRM</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/medical-inquiry"
              className="h-8 px-3 rounded-full bg-[#E85D42] text-white font-semibold text-[11px] flex items-center gap-1"
            >
              <Heart className="h-3 w-3 fill-white" />
              <span>Intake</span>
            </Link>
            <ThemeToggle />
            <button
              className="p-2 rounded-xl text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-[#F2EFE9] dark:hover:bg-white/10"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EFECE6] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] shadow-warm-card">
          <nav className="container mx-auto px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.label} className="mb-2">
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    if (item.mega) {
                      setActiveMegaCategory(activeMegaCategory === item.label ? null : item.label)
                    }
                  }}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-[#F2EFE9] dark:hover:bg-white/10"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-[#E85D42]" />
                    <span>{item.label}</span>
                  </div>
                  {item.mega && (
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 text-[#6E675F] transition-transform',
                        activeMegaCategory === item.label && 'rotate-180'
                      )}
                    />
                  )}
                </button>
                {item.mega && activeMegaCategory === item.label && (
                  <div className="ml-4 mt-2 space-y-1.5 p-3 rounded-2xl bg-[#F2EFE9] dark:bg-white/5">
                    {item.mega.categories.map((cat) => (
                      <div key={cat.title} className="mb-2">
                        <h3 className="text-xs font-mono font-bold text-[#E85D42] uppercase">{cat.title}</h3>
                        <ul className="space-y-1 pl-2 mt-1">
                          {cat.links.map((link) => (
                            <li key={link}>
                              <a
                                href="#procedures"
                                className="block text-xs text-[#6E675F] dark:text-[#A69E94] hover:text-[#E85D42]"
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
            <div className="pt-4 border-t border-[#EFECE6] dark:border-white/10 space-y-2.5">
              <Link
                href="/medical-inquiry"
                className="w-full h-11 rounded-full bg-[#E85D42] text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-coral"
              >
                <Heart className="h-4 w-4 fill-white" />
                <span>Submit Medical Inquiry</span>
              </Link>
              <Link
                href="/admin/leads"
                className="w-full h-10 rounded-full bg-[#F2EFE9] text-[#1E1A14] border border-[#EFECE6] font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <User className="h-4 w-4 text-[#6E675F]" />
                <span>Admin CRM Leads</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
