'use client'

import { useState, useEffect, useRef } from 'react'
import { Phone, Mail, ShieldCheck, Check, ChevronDown, Globe } from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'

export function TopBar() {
  const { currency, setCurrency } = useCurrencyStore()
  const [lang, setLang] = useState<'EN' | 'AR' | 'FR' | 'RU'>('EN')
  const [langOpen, setLangOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)

  const langRef = useRef<HTMLDivElement>(null)
  const currencyRef = useRef<HTMLDivElement>(null)

  const languages = [
    { code: 'EN', label: 'English', flag: '🇬🇧' },
    { code: 'AR', label: 'العربية (Arabic)', flag: '🇦🇪' },
    { code: 'FR', label: 'Français', flag: '🇫🇷' },
    { code: 'RU', label: 'Русский', flag: '🇷🇺' },
  ] as const

  const currencies = [
    { code: 'USD', symbol: '$', label: 'USD ($)' },
    { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  ] as const

  // Handle outside click to close dropdowns reliably
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false)
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setCurrencyOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
        setCurrencyOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="hidden md:block bg-background text-foreground text-xs border-b border-border transition-colors relative z-[60]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
        {/* Left: Direct Hotline & Coordinator Channel */}
        <div className="flex items-center gap-5 text-xs">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 text-[#363636] hover:text-[#080808] dark:text-[#d4d4d4] dark:hover:text-white transition-colors font-medium group"
          >
            <Phone className="h-3.5 w-3.5 text-[#080808] dark:text-white shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums font-medium tracking-tight">+91 981 014 7453</span>
            <span className="text-xs text-[#898989] hidden sm:inline">(24/7 International Care Desk)</span>
          </a>

          <span className="text-border">|</span>

          <a
            href="mailto:care@mediserveindia.com"
            aria-label="Email Medical Records"
            className="flex items-center gap-1.5 text-[#5a5a5a] hover:text-[#080808] dark:text-[#a3a3a3] dark:hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#080808] dark:text-white shrink-0" aria-hidden="true" />
            <span>care@mediserveindia.com</span>
          </a>
        </div>

        {/* Center: Live Review Status */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-[4px] border border-border text-xs text-[#5a5a5a] dark:text-[#a3a3a3]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d722] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00d722]" />
          </span>
          <span>Doctor Review Panel:</span>
          <span className="font-medium text-[#080808] dark:text-white">Active</span>
          <span className="text-border">•</span>
          <span className="font-mono text-xs font-medium text-[#080808] dark:text-white">&lt; 24h Turnaround SLA</span>
        </div>

        {/* Right: Accreditation & Multilingual Currency Selectors */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-border text-xs font-medium text-[#080808] dark:text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-[#080808] dark:text-white shrink-0" aria-hidden="true" />
            <span>NABH &amp; JCI Hospital Network</span>
          </div>

          {/* Language Selector */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev)
                setCurrencyOpen(false)
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-border hover:bg-accent transition-colors text-xs font-medium text-foreground cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              aria-expanded={langOpen}
            >
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{lang}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full pt-1.5 z-[70]">
                <div className="w-48 rounded-[4px] bg-card border border-border shadow-layered py-1 animate-in fade-in zoom-in-95 duration-100">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code)
                        setLangOpen(false)
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-accent transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span className={lang === l.code ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
                          {l.label}
                        </span>
                      </span>
                      {lang === l.code && <Check className="h-3.5 w-3.5 text-foreground" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <span className="text-border">|</span>

          {/* Currency Selector (USD & INR supported with global state sync) */}
          <div className="relative" ref={currencyRef}>
            <button
              type="button"
              onClick={() => {
                setCurrencyOpen((prev) => !prev)
                setLangOpen(false)
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-border hover:bg-accent transition-colors text-xs font-mono font-medium text-foreground cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              aria-expanded={currencyOpen}
            >
              <span>{currency}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {currencyOpen && (
              <div className="absolute right-0 top-full pt-1.5 z-[70]">
                <div className="w-36 rounded-[4px] bg-card border border-border shadow-modal py-1 animate-in fade-in zoom-in-95 duration-100">
                  {currencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCurrency(c.code)
                        setCurrencyOpen(false)
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-accent transition-colors cursor-pointer font-mono"
                    >
                      <span className={currency === c.code ? 'font-bold text-foreground' : 'text-muted-foreground'}>
                        {c.label}
                      </span>
                      {currency === c.code && <Check className="h-3.5 w-3.5 text-foreground" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
