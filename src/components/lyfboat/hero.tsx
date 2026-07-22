'use client'

import { Star } from 'lucide-react'
import { useQuoteStore } from '@/lib/quote-store'
import { HeroSearch } from '@/components/lyfboat/hero-search'
import { HeroTrustBadges } from '@/components/lyfboat/hero-trust-badges'
import { HeroStats } from '@/components/lyfboat/hero-stats'

export function Hero() {
  const { openModal } = useQuoteStore()

  return (
    <section className="relative overflow-hidden bg-mesh text-white">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-sky-900/70 to-sky-700/60" />

      {/* Decorative shapes */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-300/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-emerald-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-purple-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      {/* Gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-sky-500/5 via-cyan-400/5 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-6 animate-pulse-ring">
            <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
            <span>World&apos;s Most Trusted Medical Advisory & Discount Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-balance mb-4">
            Find & Compare{' '}
            <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-white bg-clip-text text-transparent">Top</span>{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-transparent">Hospitals</span>{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-cyan-200 via-emerald-200 to-teal-200 bg-clip-text text-transparent">
                in India &amp; Worldwide
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400/50 via-emerald-400/50 to-teal-400/50 rounded-full blur-sm" />
            </span>
          </h1>
          <p className="text-base lg:text-lg text-sky-100/90 max-w-2xl mx-auto mb-8 text-balance">
            Compare India&apos;s top hospitals & global accredited hospitals. Get expert opinions,
            price comparisons in ₹, teleconsultation and 24/7 patient assistance — all in one place.
          </p>

          <HeroSearch openModal={openModal} />
          <HeroTrustBadges />
          <HeroStats />
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,50 1440,40 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
