'use client'

import React from 'react'
import Image from 'next/image'
import {
  Clock,
  Globe,
  HeartHandshake,
  ShieldCheck,
  Shield
} from 'lucide-react'
import { HeroContactForm } from './hero-contact-form'

export function CinematicTrustHero() {
  return (
    <section className="relative w-full bg-[#040812] text-white overflow-hidden border-b border-[#14233a] selection:bg-[#d4af37]/30 selection:text-[#fae498]">
      
      {/* 1. Full-Bleed Hero Background Image (Doctor & Patient Empathy Visual) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Calibrated Background Image Container: Perfectly framed & unzoomed */}
        <div className="absolute right-0 top-0 w-full lg:w-[64%] h-full max-h-[500px] lg:max-h-[920px]">
          <Image
            src="/hero.webp"
            alt="Doctor comforting patient - 30 Years of Trusted Medical Care Navigation in India"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover object-[center_20%] sm:object-[center_30%] lg:object-[center_30%] filter brightness-[1.08] contrast-[1.05] saturate-[1.10]"
          />

          {/* Smooth Directional Gradient: Dark on Left (Text & Form), Crystal Clear on Right (Doctor & Patient Hands) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#040812] via-[#040812]/80 20% sm:via-[#040812]/50 35% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040812]/50 via-transparent to-[#040812]" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#040812] to-transparent" />
          
          {/* Targeted Warm Sunlight Glow Specifically Over Doctor & Patient Hands */}
          <div className="absolute top-[36%] right-[24%] w-[380px] h-[380px] bg-amber-400/15 rounded-full blur-[90px] pointer-events-none" />
        </div>

        {/* Atmospheric Ambient Lighting */}
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-[#e5a83b]/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] bg-[#146ef5]/10 rounded-full blur-[170px]" />

        {/* Microscopic Precision Coordinates & Luxury Hairline Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      {/* 2. Main Hero Grid Canvas */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 lg:pt-9 pb-8 sm:pb-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN: 3D Emblem, Headline, Guidance Pillars, Search */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 flex flex-col items-start z-20">
            
            {/* Top 3D Metallic Gold Medallion & Ribbon: "30 YEARS OF TRUST & CARE" */}
            <div className="mb-3 flex flex-wrap items-center gap-3.5">
              <div className="flex items-center gap-3.5 group">
                
                {/* 3D Minted Gold Medallion Emblem */}
                {/* 3D Minted Gold Medallion Emblem - Clean Contained Circular Medallion */}
                <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] shrink-0 filter drop-shadow-[0_4px_16px_rgba(212,175,55,0.35)]">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="crestGoldDark" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fae498" />
                        <stop offset="25%" stopColor="#e5a83b" />
                        <stop offset="50%" stopColor="#fff7d6" />
                        <stop offset="75%" stopColor="#9a6914" />
                        <stop offset="100%" stopColor="#f3ca65" />
                      </linearGradient>
                      <filter id="medallionBevel" x="-15%" y="-15%" width="130%" height="130%">
                        <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.65" />
                      </filter>
                    </defs>

                    {/* Outer Gold Medallion Circle */}
                    <circle cx="40" cy="40" r="37" fill="#091424" stroke="url(#crestGoldDark)" strokeWidth="1.8" />
                    <circle cx="40" cy="40" r="33.5" stroke="url(#crestGoldDark)" strokeWidth="0.8" strokeDasharray="2 2.5" opacity="0.65" />

                    {/* Flanking Laurel Wreaths */}
                    <path d="M16 44 C13 38 14 30 19 26 C18 29 19 34 22 37 Z" fill="url(#crestGoldDark)" opacity="0.85" />
                    <path d="M14 35 C12 30 14 23 18 20 C17 23 18 28 20 31 Z" fill="url(#crestGoldDark)" opacity="0.8" />
                    <path d="M64 44 C67 38 66 30 61 26 C62 29 61 34 58 37 Z" fill="url(#crestGoldDark)" opacity="0.85" />
                    <path d="M66 35 C68 30 66 23 62 20 C63 23 62 28 60 31 Z" fill="url(#crestGoldDark)" opacity="0.8" />

                    {/* Classical Bold 3D Numeral "30" */}
                    <text 
                      x="40" 
                      y="44" 
                      textAnchor="middle" 
                      fontFamily="var(--font-serif), Georgia, serif" 
                      fontWeight="800" 
                      fontSize="27" 
                      letterSpacing="-0.5px"
                      fill="url(#crestGoldDark)" 
                      filter="url(#medallionBevel)"
                    >
                      30
                    </text>

                    {/* Contained Lower Banner - Clean arc with EST. 1996 */}
                    <rect x="21" y="52" width="38" height="12" rx="3" fill="#060e1a" stroke="url(#crestGoldDark)" strokeWidth="0.9" />
                    <text 
                      x="40" 
                      y="60.5" 
                      textAnchor="middle" 
                      fontFamily="sans-serif" 
                      fontWeight="800" 
                      fontSize="6.2" 
                      letterSpacing="1px"
                      fill="url(#crestGoldDark)"
                    >
                      EST. 1996
                    </text>
                  </svg>
                </div>

                {/* Typography Stack next to 3D Emblem */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base font-extrabold tracking-[0.25em] text-[#fae498] uppercase leading-none font-sans">
                      YEARS
                    </span>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#e5a83b] animate-pulse" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-4 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]" />
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#e5a83b] uppercase whitespace-nowrap">
                      OF TRUST &amp; CARE
                    </span>
                    <span className="w-4 h-[1px] bg-gradient-to-l from-transparent to-[#d4af37]" />
                  </div>
                </div>

              </div>

              {/* Sub-Pill Badge: Trusted Medical Care Navigation */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a1628]/90 border border-[#d4af37]/35 text-[#f5d77f] text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
                <Shield className="w-3.5 h-3.5 text-[#e5a83b]" />
                <span className="text-[11px] font-bold tracking-widest">Trusted Medical Care Navigation</span>
              </div>
            </div>

            {/* Editorial Serif Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] xl:text-[46px] font-serif font-bold text-white leading-[1.14] tracking-tight mb-2.5">
              30 Years of Helping<br />
              Patients Access<br />
              <span className="bg-gradient-to-r from-[#ffeaa7] via-[#f5d77f] to-[#e5a83b] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(229,168,59,0.35)]">
                Treatment in India.
              </span>
            </h1>

            {/* Precision Gold Accent Divider */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-14 h-1 bg-gradient-to-r from-[#e5a83b] via-[#fae498] to-[#c18818] rounded-full shadow-[0_0_12px_rgba(229,168,59,0.6)]" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#fae498] shadow-[0_0_6px_rgba(250,228,152,0.8)]" />
              <div className="w-7 h-[1px] bg-[#d4af37]/40" />
            </div>

            {/* Narrative Subtitle */}
            {/* Narrative Subtitle - Refined Sizing on Desktop */}
            <p className="text-xs sm:text-sm lg:text-[15px] text-slate-300 font-sans leading-relaxed max-w-lg mb-4">
              Helping international patients find verified super-specialists, premier accredited tertiary hospitals, and transparent treatment options in India with clinical concierge guidance and zero paperwork stress.
            </p>

            {/* Direct Inquiry Contact Form Under Subtitle */}
            <div className="w-full max-w-[430px] z-30">
              <HeroContactForm />
            </div>

          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: Floating Clinical Trust Cards Over Photo       */}
          {/* Allows large full-bleed background doctor photo to shine    */}
          {/* ============================================================ */}
          {/* RIGHT COLUMN: Streamlined Floating Trust Badges Over Photo   */}
          {/* Scaled down ~12% & shifted right for clean aesthetic balance */}
          {/* ============================================================ */}
          <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-end items-end z-20 min-h-[420px] pointer-events-none">
            {/* Right side is intentionally clear to showcase doctor & patient background photo */}
          </div>

        </div>
      </div>
      {/* ============================================================ */}
      {/* 3. Full-Width Bottom Reassurance Strip (The 4 Trust Tenets)  */}
      {/* ============================================================ */}
      <div className="relative w-full bg-[#02050b] border-t border-[#14233a] py-4 sm:py-5 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#14233a]">
            
            {/* Tenet 1: 30 Years of Experience */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Clock className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                30 Years of Experience
              </span>
            </div>

            {/* Tenet 2: Patients from 45+ Countries */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <Globe className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Patients from 45+ Countries
              </span>
            </div>

            {/* Tenet 3: Personalised Care, Every Step */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <HeartHandshake className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Personalised Care, Every Step
              </span>
            </div>

            {/* Tenet 4: Your Partner in India */}
            <div className="flex items-center justify-center gap-3 px-2 pt-2 md:pt-0">
              <ShieldCheck className="w-5 h-5 text-[#e5a83b] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                Your Partner in India
              </span>
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}
