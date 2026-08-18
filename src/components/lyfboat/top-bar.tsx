'use client'

import { useState } from 'react'
import { Phone, Mail, ShieldCheck, Check, ChevronDown, Globe, Sparkles } from 'lucide-react'

export function TopBar() {
  const [currency, setCurrency] = useState<'USD' | 'INR' | 'EUR' | 'GBP' | 'AED'>('USD')
  const [lang, setLang] = useState<'EN' | 'AR' | 'FR' | 'RU'>('EN')
  const [langOpen, setLangOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)

  const languages = [
    { code: 'EN', label: 'English', flag: '🇬🇧' },
    { code: 'AR', label: 'العربية (Arabic)', flag: '🇦🇪' },
    { code: 'FR', label: 'Français', flag: '🇫🇷' },
    { code: 'RU', label: 'Русский', flag: '🇷🇺' },
  ] as const

  const currencies = [
    { code: 'USD', symbol: '$', label: 'USD ($)' },
    { code: 'INR', symbol: '₹', label: 'INR (₹)' },
    { code: 'EUR', symbol: '€', label: 'EUR (€)' },
    { code: 'GBP', symbol: '£', label: 'GBP (£)' },
    { code: 'AED', symbol: 'AED', label: 'AED (د.إ)' },
  ] as const

  return (
    <div className="hidden md:block bg-secondary/80 text-foreground text-xs border-b border-border/70 backdrop-blur-sm transition-colors relative z-40">
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-9">
        {/* Left: Direct Hotline & Coordinator Channel */}
        <div className="flex items-center gap-4 lg:gap-5 text-[11px]">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium group"
          >
            <div className="h-4.5 w-4.5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone className="h-2.5 w-2.5 text-primary shrink-0" aria-hidden="true" />
            </div>
            <span className="font-mono tabular-nums font-semibold tracking-tight text-foreground group-hover:text-primary">+91 981 014 7453</span>
            <span className="text-[10px] text-muted-foreground hidden sm:inline">(24/7 International Desk)</span>
          </a>

          <span className="text-border">|</span>

          <a
            href="mailto:care@mediserveindia.com"
            aria-label="Email Medical Records"
            className="flex items-center gap-1.5 hover:text-primary text-muted-foreground transition-colors group"
          >
            <Mail className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
            <span className="group-hover:text-foreground">care@mediserveindia.com</span>
          </a>
        </div>

        {/* Center: Live Review Status Pill */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-0.5 rounded-full bg-card/90 border border-border/80 shadow-subtle text-[11px]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span className="text-muted-foreground">Doctor Review Panel:</span>
          <span className="font-bold text-foreground">Active Now</span>
          <span className="text-border">•</span>
          <span className="font-mono font-medium text-emerald-700 dark:text-emerald-400">&lt; 24h Clinical SLA</span>
        </div>

        {/* Right: Accreditation & Multilingual Currency Selectors */}
        <div className="flex items-center gap-3 lg:gap-4">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-card/90 border border-border/80 text-[11px] font-medium shadow-subtle text-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>NABH &amp; JCI Certified Network</span>
          </div>

          {/* Language Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen(!langOpen)
                setCurrencyOpen(false)
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-card border border-transparent hover:border-border transition-colors text-[11px] font-semibold text-foreground"
              aria-expanded={langOpen}
            >
              <Globe className="h-3 w-3 text-muted-foreground" />
              <span>{lang}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {langOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-card border border-border shadow-warm-card py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseLeave={() => setLangOpen(false)}
              >
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLang(l.code)
                      setLangOpen(false)
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-secondary transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span className={lang === l.code ? 'font-bold text-primary' : 'text-foreground'}>
                        {l.label}
                      </span>
                    </span>
                    {lang === l.code && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="text-border">|</span>

          {/* Currency Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCurrencyOpen(!currencyOpen)
                setLangOpen(false)
              }}
              className="flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-card border border-transparent hover:border-border transition-colors text-[11px] font-mono font-bold text-foreground"
              aria-expanded={currencyOpen}
            >
              <span>{currency}</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>

            {currencyOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-36 rounded-xl bg-card border border-border shadow-warm-card py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseLeave={() => setCurrencyOpen(false)}
              >
                {currencies.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setCurrency(c.code)
                      setCurrencyOpen(false)
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-secondary transition-colors"
                  >
                    <span className={currency === c.code ? 'font-bold text-primary' : 'text-foreground'}>
                      {c.label}
                    </span>
                    {currency === c.code && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
