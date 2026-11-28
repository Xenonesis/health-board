'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Clock,
  Globe,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Building2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { HeroContactForm } from './hero-contact-form'
import { IOS_EASE, IOS_SPRING } from '@/lib/motion'

export function CinematicTrustHero() {
  return (
    <section
      data-enter
      className="relative w-full bg-[#090d16] text-white overflow-hidden border-b border-slate-800/80"
    >
      {/* 1. Full-Bleed Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute right-0 top-0 w-full lg:w-[64%] h-full max-h-[420px] sm:max-h-[520px] lg:max-h-[900px]">
          <Image
            src="/hero.webp"
            alt="Doctor comforting patient - Trusted Medical Care Navigation in India"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover object-[center_20%] sm:object-[center_30%] brightness-[0.95] contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/85 sm:via-[#090d16]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090d16]/60 via-transparent to-[#090d16]" />
        </div>
      </div>

      {/* 2. Main Hero Grid Canvas */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14 pb-8 sm:pb-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: IOS_EASE }}
            className="lg:col-span-7 flex flex-col items-start z-20"
          >
            {/* Clinical Trust Pill */}
            <Badge
              variant="outline"
              className="mb-4 px-3 py-1.5 rounded-full bg-slate-900/90 border-[#0891b2]/40 text-[#67e8f9] text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#22d3ee] mr-1.5" />
              30 Years of Trusted Medical Care Navigation
            </Badge>

            {/* Primary Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-white leading-[1.1] tracking-tight mb-4 text-balance">
              World-Class Medical Care in India,{' '}
              <span className="text-[#22d3ee]">Zero Paperwork Stress.</span>
            </h1>

            {/* Hard Fact Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-5">
              Compare <strong className="text-white font-semibold">40+ JCI &amp; NABH accredited hospitals</strong> and{' '}
              <strong className="text-white font-semibold">730+ verified specialists</strong>. Receive itemized quotes and direct surgeon opinions within 24 hours.
            </p>

            {/* Primary & Secondary CTAs (Mobile-first 44px+ targets) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-6">
              <Button asChild variant="brand" size="lg" className="w-full sm:w-auto font-semibold">
                <Link href="/medical-inquiry">
                  <span>Get Free 24h Opinion</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-slate-900/80 border-slate-700 text-white hover:bg-slate-800 hover:text-white"
              >
                <Link href="/hospitals">
                  <Building2 className="w-4 h-4 text-[#22d3ee]" />
                  <span>Explore 40+ Hospitals</span>
                </Link>
              </Button>
            </div>

            {/* Direct Quick Inquiry Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...IOS_SPRING, delay: 0.08 }}
              className="w-full max-w-[460px] z-30"
            >
              <HeroContactForm />
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Open space over doctor-patient photo + subtle verified card on desktop */}
          <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-end items-end z-20 min-h-[420px] pointer-events-none">
            <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800/90 rounded-[10px] p-4 max-w-xs space-y-2 shadow-layered">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#22d3ee]">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span>Direct Hospital Pricing Guarantee</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Zero markup on hospital bills. Pay directly at the hospital desk with full visa &amp; airport concierge support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Full-Width Bottom Trust Strip */}
      <div className="relative w-full bg-[#060910] border-t border-slate-800/80 py-4 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 md:divide-x divide-slate-800/80">
            <div className="flex items-center justify-start md:justify-center gap-2.5 px-1">
              <Clock className="w-4 h-4 text-[#22d3ee] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                30 Years Experience
              </span>
            </div>
            <div className="flex items-center justify-start md:justify-center gap-2.5 px-1 md:pl-6">
              <Globe className="w-4 h-4 text-[#22d3ee] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                45+ Countries Served
              </span>
            </div>
            <div className="flex items-center justify-start md:justify-center gap-2.5 px-1 md:pl-6">
              <HeartHandshake className="w-4 h-4 text-[#059669] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                Dedicated Care Desk
              </span>
            </div>
            <div className="flex items-center justify-start md:justify-center gap-2.5 px-1 md:pl-6">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                JCI &amp; NABH Accredited
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
