'use client'

import Link from 'next/link'
import { Phone, Mail, ShieldCheck } from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'

export function TopBar() {
  const { currency, setCurrency } = useCurrencyStore()

  return (
    <div className="hidden lg:block bg-muted/40 text-muted-foreground text-xs border-b border-border/80 transition-colors relative z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
        {/* Left: Direct Hotline & Support Email */}
        <div className="flex items-center gap-4 text-[11px]">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 text-foreground hover:text-primary transition-colors font-medium group"
          >
            <Phone className="h-3 w-3 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" aria-hidden="true" />
            <span className="font-mono tabular-nums tracking-tight">+91 981 014 7453</span>
            <span className="text-[10px] text-muted-foreground hidden xl:inline font-normal">(24/7 International Desk)</span>
          </a>

          <span className="text-border select-none">|</span>

          <a
            href="mailto:care@mediserveindia.com"
            aria-label="Email Medical Records"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors font-medium group"
          >
            <Mail className="h-3 w-3 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors" aria-hidden="true" />
            <span className="font-mono">care@mediserveindia.com</span>
          </a>
        </div>

        {/* Center: Live Doctor Review Status */}
        <div className="hidden xl:flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-background border border-border/80 text-[11px] shadow-2xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-muted-foreground">Doctor Panel:</span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">Online</span>
          <span className="text-border">•</span>
          <span className="font-mono text-[10px] font-medium text-foreground">&lt; 24h Turnaround SLA</span>
        </div>

        {/* Right: Portal Access & Segmented Currency Toggle */}
        <div className="flex items-center gap-3.5 text-[11px]">
          <div className="flex items-center gap-2.5">
            <Link
              href="/portal/status"
              className="text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              Track Case
            </Link>
            <span className="text-border select-none">•</span>
            <Link
              href="/admin/login"
              className="text-foreground hover:text-primary font-medium transition-colors flex items-center gap-1"
            >
              <span>Staff / Patient Portal</span>
            </Link>
          </div>

          <span className="text-border select-none">|</span>

          {/* 1-Click Segmented Currency Toggle */}
          <div className="flex items-center p-0.5 rounded-[4px] bg-background border border-border/80 shadow-2xs" role="group" aria-label="Currency selection">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn(
                'px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-semibold transition-all cursor-pointer select-none',
                currency === 'USD'
                  ? 'bg-foreground text-background shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={currency === 'USD'}
              title="Display prices in USD ($)"
            >
              $ USD
            </button>
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={cn(
                'px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-semibold transition-all cursor-pointer select-none',
                currency === 'INR'
                  ? 'bg-foreground text-background shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={currency === 'INR'}
              title="Display prices in INR (₹)"
            >
              ₹ INR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
