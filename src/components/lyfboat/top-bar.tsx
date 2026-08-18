'use client'

import { Phone, Mail, ShieldCheck, Clock, MessageSquare } from 'lucide-react'

export function TopBar() {
  return (
    <div className="hidden md:block bg-secondary/80 text-muted-foreground text-xs border-b border-border transition-colors">
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-9">
        {/* Left: Direct Coordinator Desk Contact */}
        <div className="flex items-center gap-5">
          <a
            href="tel:+919810147453"
            aria-label="Direct Patient Care Desk Hotline"
            className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium text-foreground"
          >
            <Phone className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono tabular-nums">+91 981 014 7453</span>
          </a>

          <a
            href="mailto:care@mediserveindia.com"
            aria-label="Email Medical Records"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <Mail className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
            <span>care@mediserveindia.com</span>
          </a>

          <div className="hidden lg:flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-3 w-3 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider">24/7 Patient Concierge</span>
          </div>
        </div>

        {/* Right: Accreditation Badge & Multilingual Dispatch */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-card border border-border text-[11px] text-foreground font-medium shadow-subtle">
            <ShieldCheck className="h-3 w-3 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>NABH &amp; JCI Hospital Partner</span>
          </div>

          <a
            href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline text-[11px] font-medium"
          >
            <MessageSquare className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>WhatsApp Coordinator</span>
          </a>

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-foreground">
            <span className="text-primary font-semibold">EN</span>
            <span className="text-border">|</span>
            <span className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">عربي</span>
            <span className="text-border">|</span>
            <span className="font-mono text-muted-foreground">USD $</span>
          </div>
        </div>
      </div>
    </div>
  )
}
