'use client'

import React from 'react'
import Image from 'next/image'
import {
  ShieldCheck,
  Info
} from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'
const FlagIndia = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#f93" d="M0 0h640v160H0z" />
    <path fill="#fff" d="M0 160h640v160H0z" />
    <path fill="#128807" d="M0 320h640v160H0z" />
    <g transform="matrix(3.2 0 0 3.2 320 240)">
      <circle r="20" fill="#008" />
      <circle r="17.5" fill="#fff" />
      <circle r="3.5" fill="#008" />
      <g id="d">
        <g id="c">
          <g id="b">
            <g id="a">
              <circle r=".9" fill="#008" transform="rotate(7.5) translate(17.5)" />
              <path fill="#008" d="M0 17.5L.6 3 0 0l-.6 3L0 17.5z" />
            </g>
            <use href="#a" transform="scale(-1)" />
          </g>
          <use href="#b" transform="rotate(90)" />
        </g>
        <use href="#c" transform="rotate(45)" />
      </g>
      <use href="#d" transform="rotate(22.5)" />
    </g>
  </svg>
)

const FlagThailand = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#a51931" d="M0 0h640v480H0z" />
    <path fill="#f4f5f8" d="M0 80h640v320H0z" />
    <path fill="#2d2a4a" d="M0 160h640v160H0z" />
  </svg>
)

const FlagUAE = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#00732f" d="M0 0h640v160H0z" />
    <path fill="#fff" d="M0 160h640v160H0z" />
    <path fill="#000" d="M0 320h640v160H0z" />
    <path fill="red" d="M0 0h200v480H0z" />
  </svg>
)

const FlagChina = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#de2910" d="M0 0h640v480H0z" />
    {/* Large Star */}
    <g transform="translate(100, 120) scale(40)">
      <polygon fill="#ffde00" points="0,-1 0.588,0.809 -0.951,-0.309 0.951,-0.309 -0.588,0.809" />
    </g>
    {/* Small Stars */}
    <g transform="translate(190, 50) rotate(-20) scale(14)">
      <polygon fill="#ffde00" points="0,-1 0.588,0.809 -0.951,-0.309 0.951,-0.309 -0.588,0.809" />
    </g>
    <g transform="translate(230, 90) rotate(10) scale(14)">
      <polygon fill="#ffde00" points="0,-1 0.588,0.809 -0.951,-0.309 0.951,-0.309 -0.588,0.809" />
    </g>
    <g transform="translate(230, 150) scale(14)">
      <polygon fill="#ffde00" points="0,-1 0.588,0.809 -0.951,-0.309 0.951,-0.309 -0.588,0.809" />
    </g>
    <g transform="translate(190, 190) rotate(20) scale(14)">
      <polygon fill="#ffde00" points="0,-1 0.588,0.809 -0.951,-0.309 0.951,-0.309 -0.588,0.809" />
    </g>
  </svg>
)

const FlagUK = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <clipPath id="uk-clip-chart"><path d="M0 0h640v480H0z"/></clipPath>
    <g clipPath="url(#uk-clip-chart)">
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path fill="#fff" d="M0 0l640 480m0-480L0 480" stroke="#fff" strokeWidth="60" />
      <path fill="#c8102e" d="M0 0l640 480m0-480L0 480" stroke="#c8102e" strokeWidth="40" />
      <path fill="#fff" d="M320 0v480M0 240h640" stroke="#fff" strokeWidth="100" />
      <path fill="#c8102e" d="M320 0v480M0 240h640" stroke="#c8102e" strokeWidth="60" />
    </g>
  </svg>
)

const FlagGermany = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#000" d="M0 0h640v160H0z" />
    <path fill="#d00" d="M0 160h640v160H0z" />
    <path fill="#ffce00" d="M0 320h640v160H0z" />
  </svg>
)

const FlagSingapore = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#ed2939" d="M0 0h640v240H0z" />
    <path fill="#fff" d="M0 240h640v240H0z" />
    <circle cx="120" cy="120" r="60" fill="#fff" />
    <circle cx="140" cy="120" r="60" fill="#ed2939" />
    <g fill="#fff">
      <circle cx="160" cy="90" r="6" />
      <circle cx="180" cy="110" r="6" />
      <circle cx="170" cy="140" r="6" />
      <circle cx="145" cy="140" r="6" />
      <circle cx="135" cy="110" r="6" />
    </g>
  </svg>
)

const FlagUSA = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#bd3d44" d="M0 0h640v480H0z" />
    <path stroke="#fff" strokeWidth="37" d="M0 55.5h640M0 129.5h640M0 203.5h640M0 277.5h640M0 351.5h640M0 425.5h640" />
    <path fill="#192f5d" d="M0 0h260v260H0z" />
    <g fill="#fff">
      <circle cx="40" cy="40" r="8" />
      <circle cx="90" cy="40" r="8" />
      <circle cx="140" cy="40" r="8" />
      <circle cx="190" cy="40" r="8" />
      <circle cx="65" cy="80" r="8" />
      <circle cx="115" cy="80" r="8" />
      <circle cx="165" cy="80" r="8" />
      <circle cx="40" cy="120" r="8" />
      <circle cx="90" cy="120" r="8" />
      <circle cx="140" cy="120" r="8" />
      <circle cx="190" cy="120" r="8" />
      <circle cx="65" cy="160" r="8" />
      <circle cx="115" cy="160" r="8" />
      <circle cx="165" cy="160" r="8" />
      <circle cx="40" cy="200" r="8" />
      <circle cx="90" cy="200" r="8" />
      <circle cx="140" cy="200" r="8" />
      <circle cx="190" cy="200" r="8" />
    </g>
  </svg>
)

// 8 Countries Data Matrix
interface ChartBarItem {
  id: string
  name: string
  costFormattedUsd: string
  costFormattedInr: string
  costValue: number // in thousands USD for height computation
  barColor: string
  flag: React.ReactNode
}

const BAR_CHART_DATA: ChartBarItem[] = [
  {
    id: 'india',
    name: 'INDIA',
    costFormattedUsd: '$8K',
    costFormattedInr: '₹6.6L',
    costValue: 8,
    barColor: 'bg-[#0052cc] dark:bg-[#0066ff]',
    flag: <FlagIndia />
  },
  {
    id: 'thailand',
    name: 'THAILAND',
    costFormattedUsd: '$20K',
    costFormattedInr: '₹16.6L',
    costValue: 20,
    barColor: 'bg-[#009688] dark:bg-[#0ea5e9]',
    flag: <FlagThailand />
  },
  {
    id: 'uae',
    name: 'UAE',
    costFormattedUsd: '$30K',
    costFormattedInr: '₹24.9L',
    costValue: 30,
    barColor: 'bg-[#8b5cf6] dark:bg-[#a78bfa]',
    flag: <FlagUAE />
  },
  {
    id: 'china',
    name: 'CHINA',
    costFormattedUsd: '$33K',
    costFormattedInr: '₹27.4L',
    costValue: 33,
    barColor: 'bg-[#ec4899] dark:bg-[#f472b6]',
    flag: <FlagChina />
  },
  {
    id: 'uk',
    name: 'UK (LONDON)',
    costFormattedUsd: '$45K',
    costFormattedInr: '₹37.3L',
    costValue: 45,
    barColor: 'bg-[#f97316] dark:bg-[#fb923c]',
    flag: <FlagUK />
  },
  {
    id: 'germany',
    name: 'GERMANY',
    costFormattedUsd: '$55K',
    costFormattedInr: '₹45.6L',
    costValue: 55,
    barColor: 'bg-[#0a2540] dark:bg-[#1e293b]',
    flag: <FlagGermany />
  },
  {
    id: 'singapore',
    name: 'SINGAPORE',
    costFormattedUsd: '$60K',
    costFormattedInr: '₹49.8L',
    costValue: 60,
    barColor: 'bg-[#4f46e5] dark:bg-[#6366f1]',
    flag: <FlagSingapore />
  },
  {
    id: 'usa',
    name: 'USA',
    costFormattedUsd: '$75K+',
    costFormattedInr: '₹62.2L+',
    costValue: 75,
    barColor: 'bg-[#ef4444] dark:bg-[#f87171]',
    flag: <FlagUSA />
  }
]

const Y_AXIS_TICKS = [
  { labelUsd: '$80K', labelInr: '₹66.4L', percent: 100 },
  { labelUsd: '$70K', labelInr: '₹58.1L', percent: 87.5 },
  { labelUsd: '$60K', labelInr: '₹49.8L', percent: 75 },
  { labelUsd: '$50K', labelInr: '₹41.5L', percent: 62.5 },
  { labelUsd: '$40K', labelInr: '₹33.2L', percent: 50 },
  { labelUsd: '$30K', labelInr: '₹24.9L', percent: 37.5 },
  { labelUsd: '$20K', labelInr: '₹16.6L', percent: 25 },
  { labelUsd: '$10K', labelInr: '₹8.3L', percent: 12.5 },
  { labelUsd: '$0', labelInr: '₹0', percent: 0 }
]
export function CostComparisonChart() {
  const { currency } = useCurrencyStore()
  const isINR = currency === 'INR'

  return (
    <section className="py-14 sm:py-20 bg-[#f8fbff] dark:bg-[#030712] text-slate-900 dark:text-slate-100 border-b border-[#e2ecf9] dark:border-slate-800 relative overflow-hidden transition-colors">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Section Top Badge & Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e6f0fc] dark:bg-sky-950/40 border border-[#cbe0fc] dark:border-sky-800/40 text-xs font-bold text-[#0052cc] dark:text-sky-400 uppercase tracking-wider mb-4 shadow-2xs">
            <span>CROSS-BORDER PRICE TRANSPARENCY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0a1c3b] dark:text-white uppercase font-sans">
            See How India Offers World-Class Care at Lower Costs
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
            Indicative private-care overall treatment costs in {currency}. Lower cost. Same quality. Better experience.
          </p>

        </div>

        {/* 2. Main Comparison Chart Card */}
        <div className="rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 shadow-[0_8px_30px_rgba(0,82,204,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-6 sm:p-8 lg:p-10 transition-all mb-6">
          
          {/* Card Sub-Header */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6 pb-6 border-b border-[#eef4fc] dark:border-slate-800 mb-8">
            
            {/* Blue Pill Box */}
            <div className="bg-[#0052cc] text-white px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2.5 shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-white" />
              <span>OVERALL TREATMENT COST COMPARISON <span className="font-normal text-white/90">({currency})</span></span>
            </div>

            {/* Sub-Header Explanation */}
            <div className="text-xs sm:text-sm text-[#0a1c3b] dark:text-slate-200 font-medium leading-relaxed">
              Average indicative cost of major treatments across specialties including cardiac, orthopedics, oncology, transplant, neurosurgery and fertility.
            </div>

          </div>

          {/* 3. Bar Chart Area */}
          <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            <div className="min-w-[760px] sm:min-w-[850px] relative pt-12 sm:pt-14 pb-2">
              
              {/* Y-Axis Label positioned comfortably above the chart without overlap */}
              <div className="absolute top-0 left-0 text-[11px] sm:text-xs font-bold text-[#0a1c3b] dark:text-slate-200 leading-tight">
                Average Overall<br />Treatment Cost ({currency})
              </div>

              {/* Grid & Chart Container */}
              <div className="relative h-[290px] sm:h-[320px] ml-16 sm:ml-20 mr-4 border-b border-slate-300 dark:border-slate-700">
                
                {/* Horizontal Dotted Grid Lines & Y-Axis Labels */}
                {Y_AXIS_TICKS.map((tick, idx) => (
                  <div 
                    key={idx} 
                    className="absolute w-full flex items-center"
                    style={{ bottom: `${tick.percent}%` }}
                  >
                    {/* Tick Label */}
                    <span className="absolute -left-16 sm:-left-20 w-14 sm:w-18 text-right pr-3 text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono select-none">
                      {isINR ? tick.labelInr : tick.labelUsd}
                    </span>

                    {/* Dotted Grid Line */}
                    {tick.percent > 0 && (
                      <div className="w-full border-b border-dashed border-slate-200 dark:border-slate-800/80" />
                    )}
                  </div>
                ))}

                {/* 8 Ascending Bars */}
                <div className="absolute inset-0 flex items-end justify-between px-2 sm:px-4">
                  {BAR_CHART_DATA.map((item) => {
                    const heightPercent = Math.min(100, Math.max(5, (item.costValue / 80) * 100))
                    return (
                      <div 
                        key={item.id}
                        className="flex flex-col items-center group w-12 sm:w-16 md:w-20"
                      >
                        {/* Cost Value Label above Bar */}
                        <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-white mb-1.5 font-sans group-hover:-translate-y-1 transition-transform">
                          {isINR ? item.costFormattedInr : item.costFormattedUsd}
                        </span>

                        {/* Solid Colored Bar */}
                        <div 
                          className={cn(
                            "w-full rounded-t-lg sm:rounded-t-xl transition-all duration-300 group-hover:brightness-110 shadow-xs",
                            item.barColor
                          )}
                          style={{ height: `${heightPercent * 2.8}px` }}
                        />
                      </div>
                    )
                  })}
                </div>

              </div>

              {/* X-Axis Flags & Country Names */}
              <div className="flex items-start justify-between ml-14 sm:ml-16 mr-4 mt-3.5 px-2 sm:px-4">
                {BAR_CHART_DATA.map((item) => (
                  <div 
                    key={item.id}
                    className="flex flex-col items-center text-center w-12 sm:w-16 md:w-20"
                  >
                    <div className="mb-1.5">
                      {item.flag}
                    </div>
                    <span className="text-[11px] sm:text-xs font-black text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight font-sans">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* 4. Bottom Two Reassurance Callout Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          
          {/* Left Reassurance Card */}
          <div className="rounded-2xl bg-[#f0f6ff] dark:bg-slate-900/60 border border-[#dce7f6] dark:border-slate-800 p-4 sm:p-5 flex items-center gap-4 shadow-2xs hover:border-[#0052cc]/30 transition-all">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden relative shrink-0 border border-blue-200 dark:border-blue-900 shadow-xs bg-slate-100 dark:bg-slate-800">
              <Image
                src="/images/concierge/pillar-hospital.jpg"
                alt="Accredited Hospital Infrastructure"
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-white font-sans">
                World-Class Accredited Care
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed font-sans">
                India combines internationally accredited hospitals, highly experienced specialists and advanced technology with a fraction of the cost.
              </div>
            </div>
          </div>

          {/* Right Reassurance Card */}
          <div className="rounded-2xl bg-[#f0f6ff] dark:bg-slate-900/60 border border-[#dce7f6] dark:border-slate-800 p-4 sm:p-5 flex items-center gap-4 shadow-2xs hover:border-[#0052cc]/30 transition-all">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden relative shrink-0 border border-blue-200 dark:border-blue-900 shadow-xs bg-slate-100 dark:bg-slate-800">
              <Image
                src="/images/concierge/pillar-pricing.jpg"
                alt="Transparent Treatment Costs"
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-white font-sans">
                All costs are indicative and for comparison only.
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed font-sans">
                Final treatment costs are confirmed after clinical assessment and a hospital-issued estimate.
              </div>
            </div>
          </div>

        </div>

        {/* 5. Verification Source Footnote */}
        <div className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4 flex items-center justify-center gap-1.5 font-sans">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>Source: Hospital websites, government health portals, industry reports, and publicly available data as of May 2026.</span>
        </div>

      </div>
    </section>
  )
}
