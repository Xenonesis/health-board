'use client'

import Link from 'next/link'
import { Phone, Mail, ShieldCheck } from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'

export function TopBar() {
  const { currency, setCurrency } = useCurrencyStore()

  return (
    <div className="hidden md:block bg-background text-foreground text-xs border-b border-border transition-colors relative z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
        {/* Left: Direct Hotline & Coordinator Channel */}
        <div className="flex items-center gap-5 text-xs">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 text-[#363636] hover:text-[#080808] dark:text-[#d4d4d4] dark:hover:text-white transition-colors font-medium group"
          >
            <Phone className="h-3.5 w-3.5 text-[#080808] dark:text-white shrink-0 group-hover:scale-105 transition-transform" aria-hidden="true" />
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

        {/* Center: Live Doctor Review Status */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-[4px] border border-border text-xs text-[#5a5a5a] dark:text-[#a3a3a3] bg-muted/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d722] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00d722]" />
          </span>
          <span>Doctor Review Panel:</span>
          <span className="font-medium text-[#008f17] dark:text-[#00d722]">Online</span>
          <span className="text-border">•</span>
          <span className="font-mono text-xs font-medium text-foreground">&lt; 24h Turnaround SLA</span>
        </div>

        {/* Right: Accreditation & 1-Click Segmented Currency Pill Switch */}
        <div className="flex items-center gap-3.5">
          <div className="hidden lg:flex items-center gap-3 text-xs">
            <Link
              href="/portal/status"
              className="text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              Track Case
            </Link>
            <span className="text-border">•</span>
            <Link
              href="/portal/login"
              className="text-foreground hover:underline font-semibold transition-colors flex items-center gap-1"
            >
              <span>Patient Portal</span>
            </Link>
          </div>

          <span className="hidden lg:inline text-border">|</span>

          {/* 1-Click Segmented Currency Toggle (Zero-Dropdown Instant Switch) */}
          <div className="flex items-center p-0.5 rounded-[4px] bg-muted border border-border relative" role="group" aria-label="Currency selection">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn(
                'relative px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium transition-all duration-200 cursor-pointer select-none active:scale-95',
                currency === 'USD'
                  ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              )}
              aria-pressed={currency === 'USD'}
              title="Display all prices in US Dollars ($)"
            >
              $ USD
            </button>
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={cn(
                'relative px-2.5 py-1 rounded-[2px] font-mono text-[11px] font-medium transition-all duration-200 cursor-pointer select-none active:scale-95',
                currency === 'INR'
                  ? 'bg-primary text-primary-foreground font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              )}
              aria-pressed={currency === 'INR'}
              title="Display all prices in Indian Rupees (₹)"
            >
              ₹ INR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
