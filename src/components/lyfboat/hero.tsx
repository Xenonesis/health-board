'use client'

import { ShieldCheck, MessageSquare, Clock, ArrowRight, CheckCircle2, Phone, FileText } from 'lucide-react'
import Link from 'next/link'
import { useQuoteStore } from '@/lib/quote-store'
import { HeroSearch } from '@/components/lyfboat/hero-search'
import { HeroStats } from '@/components/lyfboat/hero-stats'

export function Hero() {
  const { openModal } = useQuoteStore()

  return (
    <section className="relative overflow-hidden bg-warm-hero text-foreground border-b border-border transition-colors">
      {/* Subtle organic warmth */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FEF08A]/20 dark:bg-[#E05338]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#FFF4F0]/60 dark:bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (60% / 7 cols): Patient Intake & Search */}
          <div className="lg:col-span-7 space-y-6">
            {/* Accreditation trust pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-foreground border border-border text-xs font-semibold shadow-subtle">
              <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                NABH &amp; JCI Hospital Network
              </span>
              <span className="text-border">•</span>
              <span className="text-primary font-bold">Zero Patient Advisory Fees</span>
            </div>

            {/* Display Headline: 100% Roman, no italic */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.15] text-balance text-foreground font-display">
              World-class medical care in India,{' '}
              <span className="drawn-underline text-primary">transparent</span> and simplified.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed text-balance">
              Compare accredited JCI &amp; NABH tertiary hospitals, receive verified surgeon opinions within 24 hours, and get transparent price estimates — with zero paperwork stress.
            </p>

            {/* Interactive Search / Intake Hub */}
            <div className="pt-2">
              <HeroSearch openModal={openModal} />
            </div>

            {/* Proof checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>Free Surgeon Opinions</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>Transparent Quotes in ₹ / $</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>Medical Visa &amp; Airport Support</span>
              </div>
            </div>
          </div>

          {/* Right Column (40% / 5 cols): Tactile Care Coordinator Card */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-warm-card relative overflow-hidden space-y-6">
              {/* Header: Coordinator Live Status */}
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-11 w-11 rounded-2xl bg-secondary flex items-center justify-center font-bold text-sm text-primary border border-border">
                      MS
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-600 border-2 border-card" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-foreground">
                      International Care Desk
                    </h2>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-emerald-700 dark:text-emerald-400" />
                      <span>Specialist Panel Online Now</span>
                    </p>
                  </div>
                </div>

                <span className="font-mono text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  &lt; 24h SLA
                </span>
              </div>

              {/* Verified Clinical Benchmark Specimen */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Verified Treatment Benchmarks (India vs Global)
                </div>

                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-secondary/70 border border-border flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-foreground">Cardiac Bypass Surgery (CABG)</div>
                      <div className="text-[11px] text-muted-foreground">Apollo / Fortis / Medanta</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-primary">₹3,20,000 (~$4,200)</div>
                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">Save 82% vs US</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-secondary/70 border border-border flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-foreground">Total Knee Replacement (TKR)</div>
                      <div className="text-[11px] text-muted-foreground">Max Healthcare / Manipal</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-primary">₹2,10,000 (~$2,750)</div>
                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">Save 78% vs UK</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="space-y-2.5 pt-2">
                <Link
                  href="/medical-inquiry"
                  className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-2 shadow-coral transition-colors active:translate-y-[1px]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Submit Reports for Free Doctor Opinion</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20medical%20treatment%20in%20India."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Chat on WhatsApp (+91 981 014 7453)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Verifiable Clinical Proof Anchors */}
        <div className="mt-14 pt-10 border-t border-border">
          <HeroStats />
        </div>
      </div>
    </section>
  )
}
