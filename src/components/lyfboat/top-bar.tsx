'use client'

import { Phone, Mail, ShieldCheck, Clock, MessageSquare, Globe, Sparkles } from 'lucide-react'

export function TopBar() {
  return (
    <div className="hidden md:block bg-secondary text-foreground text-xs border-b border-border/80 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-9">
        {/* Left: Direct Hotline & Coordinator Channel */}
        <div className="flex items-center gap-5">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
          >
            <Phone className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums font-semibold">+91 981 014 7453</span>
            <span className="text-[10px] text-muted-foreground">(24/7 International Desk)</span>
          </a>

          <span className="text-border">|</span>

          <a
            href="mailto:care@mediserveindia.com"
            aria-label="Email Medical Records"
            className="flex items-center gap-1.5 hover:text-primary text-muted-foreground transition-colors"
          >
            <Mail className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
            <span>care@mediserveindia.com</span>
          </a>
        </div>

        {/* Center: Live Review Status Pill */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-0.5 rounded-full bg-card border border-border shadow-subtle text-[11px]">
          <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-muted-foreground">Doctor Review Panel:</span>
          <span className="font-bold text-foreground">Active Now</span>
          <span className="text-border">•</span>
          <span className="font-mono font-medium text-emerald-700 dark:text-emerald-400">&lt; 24h SLA</span>
        </div>

        {/* Right: Accreditation & Multilingual Currency Selectors */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-card border border-border text-[11px] font-medium shadow-subtle">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>NABH &amp; JCI Certified Hospital Partner</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-medium text-foreground">
            <span className="text-primary font-bold">EN</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">عربي</span>
            <span className="text-border">|</span>
            <span className="font-mono font-bold text-foreground">USD ($)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
