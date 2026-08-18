'use client'

import { Star, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useQuoteStore } from '@/lib/quote-store'
import { HeroSearch } from '@/components/lyfboat/hero-search'
import { HeroTrustBadges } from '@/components/lyfboat/hero-trust-badges'
import { HeroStats } from '@/components/lyfboat/hero-stats'

export function Hero() {
  const { openModal } = useQuoteStore()

  return (
    <section className="relative overflow-hidden bg-warm-hero text-[#1E1A14] dark:text-[#F4F0E8] border-b border-[#EFECE6] dark:border-white/10">
      {/* Subtle organic warm gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#FEF08A]/30 dark:bg-[#E85D42]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#FFF5F2] dark:bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2EFE9] dark:bg-white/10 border border-[#EFECE6] dark:border-white/10 text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] mb-6 shadow-subtle">
            <span className="flex h-2 w-2 rounded-full bg-[#E85D42]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94]">
              Letters for Healthcare
            </span>
            <span className="text-[#D8D2C7]">•</span>
            <span className="font-medium">Patients, not Paperwork</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] text-balance mb-6 text-[#1E1A14] dark:text-[#F4F0E8]">
            World-class medical care in India,{' '}
            <span className="inline-block relative">
              <span className="highlight-marker">simplified.</span>
            </span>
          </h1>

          <p className="text-base lg:text-lg text-[#6E675F] dark:text-[#A69E94] max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
            Compare accredited JCI &amp; NABH hospitals, receive verified surgeon opinions, transparent price estimates, and free 24/7 coordinator assistance — without confusing paperwork.
          </p>

          <HeroSearch openModal={openModal} />
          <HeroTrustBadges />
          <HeroStats />
        </div>
      </div>
    </section>
  )
}
