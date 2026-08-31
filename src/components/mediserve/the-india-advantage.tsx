'use client'

import React from 'react'
import Image from 'next/image'
import {
  Calendar,
  Info,
  Stethoscope
} from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'
// Flag Components matching Image #1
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

const FlagUK = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <clipPath id="uk-clip-adv"><path d="M0 0h640v480H0z"/></clipPath>
    <g clipPath="url(#uk-clip-adv)">
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path fill="#fff" d="M0 0l640 480m0-480L0 480" stroke="#fff" strokeWidth="60" />
      <path fill="#c8102e" d="M0 0l640 480m0-480L0 480" stroke="#c8102e" strokeWidth="40" />
      <path fill="#fff" d="M320 0v480M0 240h640" stroke="#fff" strokeWidth="100" />
      <path fill="#c8102e" d="M320 0v480M0 240h640" stroke="#c8102e" strokeWidth="60" />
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

const FlagGermany = () => (
  <svg className="w-8 h-5.5 rounded-[4px] shadow-xs border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0" viewBox="0 0 640 480">
    <path fill="#000" d="M0 0h640v160H0z" />
    <path fill="#d00" d="M0 160h640v160H0z" />
    <path fill="#ffce00" d="M0 320h640v160H0z" />
  </svg>
)

// Data Table Matrix with dual USD & INR support
interface ProcedureComparison {
  id: string
  name: string
  subtitle: string
  iconType: 'cardio' | 'knee' | 'hip' | 'spine' | 'liver' | 'ivf'
  footnote?: string
  indiaUsd: string
  indiaInr: string
  thailandUsd: string
  thailandInr: string
  thailandSubUsd?: string
  thailandSubInr?: string
  uaeUsd: string
  uaeInr: string
  uaeSubUsd?: string
  uaeSubInr?: string
  ukUsd: string
  ukInr: string
  usaUsd: string
  usaInr: string
  singaporeUsd: string
  singaporeInr: string
  singaporeSubUsd?: string
  singaporeSubInr?: string
  germanyUsd: string
  germanyInr: string
}

const COMPARISON_DATA: ProcedureComparison[] = [
  {
    id: 'cabg',
    name: 'Heart Bypass Surgery',
    subtitle: '(CABG)',
    iconType: 'cardio',
    indiaUsd: '$4,500 – $6,600',
    indiaInr: '₹3,75,000 – ₹5,50,000',
    thailandUsd: '$35,000 – $43,000',
    thailandInr: '₹29,00,000 – ₹35,70,000',
    uaeUsd: '$45,000+',
    uaeInr: '₹37,35,000+',
    ukUsd: '$27,000 – $41,000',
    ukInr: '₹22,40,000 – ₹34,00,000',
    usaUsd: '$70,000+',
    usaInr: '₹58,10,000+',
    singaporeUsd: '$80,000 – $90,000+',
    singaporeInr: '₹66,40,000 – ₹74,70,000+',
    germanyUsd: '$35,000 – $50,000',
    germanyInr: '₹29,00,000 – ₹41,50,000'
  },
  {
    id: 'knee',
    name: 'Knee Replacement',
    subtitle: '(Single Knee)',
    iconType: 'knee',
    indiaUsd: '$3,000 – $5,500',
    indiaInr: '₹2,50,000 – ₹4,55,000',
    thailandUsd: '$9,000 – $14,000',
    thailandInr: '₹7,50,000 – ₹11,60,000',
    uaeUsd: 'Quote required',
    uaeInr: 'Quote required',
    ukUsd: '~$21,000',
    ukInr: '~₹17,45,000',
    usaUsd: '$40,000+',
    usaInr: '₹33,20,000+',
    singaporeUsd: '$29,000 – $38,000',
    singaporeInr: '₹24,00,000 – ₹31,50,000',
    germanyUsd: '$18,000 – $28,000',
    germanyInr: '₹14,95,000 – ₹23,25,000'
  },
  {
    id: 'hip',
    name: 'Hip Replacement',
    subtitle: '(Total Hip)',
    iconType: 'hip',
    indiaUsd: '$3,600 – $6,500',
    indiaInr: '₹3,00,000 – ₹5,40,000',
    thailandUsd: '$13,000+',
    thailandInr: '₹10,80,000+',
    uaeUsd: 'Quote required',
    uaeInr: 'Quote required',
    ukUsd: '~$21,000',
    ukInr: '~₹17,45,000',
    usaUsd: '$35,000+',
    usaInr: '₹29,05,000+',
    singaporeUsd: '$35,000 – $43,000',
    singaporeInr: '₹29,05,000 – ₹35,70,000',
    germanyUsd: '$20,000 – $30,000',
    germanyInr: '₹16,60,000 – ₹24,90,000'
  },
  {
    id: 'spine',
    name: 'Spine Surgery*',
    subtitle: '(Lumbar Fusion / Discectomy)',
    iconType: 'spine',
    footnote: '*',
    indiaUsd: '$3,600 – $7,200',
    indiaInr: '₹3,00,000 – ₹6,00,000',
    thailandUsd: '$12,000 – $20,000',
    thailandInr: '₹9,95,000 – ₹16,60,000',
    uaeUsd: 'Quote required',
    uaeInr: 'Quote required',
    ukUsd: '$13,000+',
    ukInr: '₹10,80,000+',
    usaUsd: '$40,000+',
    usaInr: '₹33,20,000+',
    singaporeUsd: 'Quote required',
    singaporeInr: 'Quote required',
    germanyUsd: '$15,000 – $25,000',
    germanyInr: '₹12,45,000 – ₹20,75,000'
  },
  {
    id: 'liver',
    name: 'Liver Transplant',
    subtitle: '(Living Donor)',
    iconType: 'liver',
    indiaUsd: '$24,000 – $35,000',
    indiaInr: '₹20,00,000 – ₹29,00,000',
    thailandUsd: 'Not comparable',
    thailandInr: 'Not comparable',
    uaeUsd: 'Quote required',
    uaeInr: 'Quote required',
    ukUsd: 'Not comparable',
    ukInr: 'Not comparable',
    usaUsd: 'Highly variable',
    usaInr: 'Highly variable',
    singaporeUsd: 'Not comparable',
    singaporeInr: 'Not comparable',
    germanyUsd: 'Not comparable',
    germanyInr: 'Not comparable'
  },
  {
    id: 'ivf',
    name: 'IVF Treatment**',
    subtitle: '(One Cycle)',
    iconType: 'ivf',
    footnote: '**',
    indiaUsd: '$1,000 – $2,500',
    indiaInr: '₹83,000 – ₹2,08,000',
    thailandUsd: 'Varies',
    thailandInr: 'Varies',
    thailandSubUsd: '(Approx. $3,000 – $6,000)',
    thailandSubInr: '(Approx. ₹2.5L – ₹5.0L)',
    uaeUsd: 'Varies',
    uaeInr: 'Varies',
    uaeSubUsd: '(Approx. $4,000 – $7,000)',
    uaeSubInr: '(Approx. ₹3.3L – ₹5.8L)',
    ukUsd: '$6,000 – $8,000+',
    ukInr: '₹4,98,000 – ₹6,64,000+',
    usaUsd: '$12,000 – $20,000+',
    usaInr: '₹9,96,000 – ₹16,60,000+',
    singaporeUsd: 'Varies',
    singaporeInr: 'Varies',
    singaporeSubUsd: '(Approx. $6,000 – $10,000)',
    singaporeSubInr: '(Approx. ₹5.0L – ₹8.3L)',
    germanyUsd: '$3,500 – $6,500',
    germanyInr: '₹2,90,000 – ₹5,40,000'
  }
]

// Procedure Icon Helper matching Image #1
const renderProcedureIcon = (type: ProcedureComparison['iconType']) => {
  switch (type) {
    case 'cardio':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.5 12h3l2-3 3 6 2-4 1.5 1h5" strokeWidth="1.5" />
        </svg>
      )
    case 'knee':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v4" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 16v4" />
          <path d="M8 8a6 6 0 0 1 8 0" />
          <path d="M8 16a6 6 0 0 0 8 0" />
        </svg>
      )
    case 'hip':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 6c2-2 6-2 8 1l3 5" />
          <circle cx="16" cy="12" r="3.5" />
          <path d="M16 15.5v5.5" />
          <path d="M5 6v6a4 4 0 0 0 4 4" />
        </svg>
      )
    case 'spine':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v18" strokeDasharray="1 2" strokeWidth="1.2" />
          <rect x="8" y="4" width="8" height="3" rx="1" />
          <rect x="7" y="9" width="10" height="3" rx="1" />
          <rect x="7" y="14" width="10" height="3" rx="1" />
          <rect x="8" y="19" width="8" height="3" rx="1" />
        </svg>
      )
    case 'liver':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 10c0-3.5 3-6 7.5-6 6.5 0 9.5 4 9.5 8.5 0 5-4.5 7.5-9 7.5-4 0-8-3-8-10Z" />
          <path d="M12 7c2 2 3 5 3 7" strokeWidth="1.4" />
        </svg>
      )
    case 'ivf':
      return (
        <svg className="w-5 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="13" r="5" />
          <circle cx="15" cy="11" r="5" />
          <circle cx="10" cy="13" r="1.5" fill="currentColor" />
          <circle cx="14" cy="11" r="1.5" fill="currentColor" />
        </svg>
      )
  }
}

// Reusable Taj Mahal image card component
function TajMahalCard() {
  return (
    <div className="relative w-56 h-36 rounded-2xl overflow-hidden shadow-[0_8px_25px_rgba(0,0,0,0.08)] border border-[#e2ecf9] dark:border-slate-800 group">
      <Image
        src="/images/taj-mahal.webp"
        alt="Taj Mahal, Agra, India - Global Medical Tourism Destination"
        fill
        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 250px"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white drop-shadow-md text-[10px] font-bold tracking-wide uppercase">
        <span>Agra, India</span>
        <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/30 text-[9px]">World Wonder</span>
      </div>
    </div>
  )
}

// Reusable World Map + Heart Badge component
function WorldMapBadge() {
  return (
    <div className="relative w-56 h-36 flex items-center justify-center">
      {/* Dotted / Pale World Map Vector */}
      <svg className="w-full h-full text-slate-300 dark:text-slate-700 opacity-65" viewBox="0 0 240 120" fill="currentColor">
        <circle cx="45" cy="35" r="2" /><circle cx="55" cy="30" r="2" /><circle cx="65" cy="32" r="2.5" />
        <circle cx="40" cy="45" r="2.5" /><circle cx="50" cy="42" r="3" /><circle cx="60" cy="45" r="2" />
        <circle cx="48" cy="55" r="2" /><circle cx="58" cy="52" r="2.5" />
        <circle cx="75" cy="72" r="2.5" /><circle cx="82" cy="80" r="3" /><circle cx="85" cy="90" r="2.5" /><circle cx="80" cy="100" r="2" />
        <circle cx="115" cy="32" r="2.5" /><circle cx="125" cy="30" r="2" /><circle cx="130" cy="38" r="2.5" />
        <circle cx="122" cy="55" r="3" /><circle cx="130" cy="62" r="3.5" /><circle cx="128" cy="75" r="3" /><circle cx="135" cy="85" r="2.5" />
        <circle cx="150" cy="32" r="2.5" /><circle cx="162" cy="30" r="3" /><circle cx="175" cy="35" r="2.5" />
        <circle cx="155" cy="45" r="3" /><circle cx="168" cy="48" r="3" /><circle cx="180" cy="45" r="2.5" />
        <circle cx="160" cy="60" r="3.5" /><circle cx="165" cy="68" r="2.5" />
        <circle cx="205" cy="82" r="3" /><circle cx="215" cy="85" r="2.5" /><circle cx="210" cy="92" r="2" />
      </svg>

      {/* Green Heart Badge with ECG Pulse */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-13 h-13 rounded-2xl bg-gradient-to-br from-[#006644] to-[#004d33] shadow-[0_8px_20px_rgba(0,102,68,0.35)] flex items-center justify-center border-2 border-white dark:border-emerald-400/40">
        <svg className="w-7 h-7 text-white stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.5 12h3.5l2-4 3 8 2-5 1.5 1h5" strokeWidth="1.8" />
        </svg>
      </div>
    </div>
  )
}

export function TheIndiaAdvantage() {
  const { currency } = useCurrencyStore()
  const isINR = currency === 'INR'

  return (
    <section className="py-14 sm:py-20 bg-[#f8fbff] dark:bg-[#030712] text-slate-900 dark:text-slate-100 border-b border-[#e2ecf9] dark:border-slate-800 relative overflow-hidden transition-colors">
      
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Header Section with Authentic Taj Mahal Photograph & World Map Graphics */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-y-0 items-center mb-10 sm:mb-12">
          
          {/* Mobile: Taj Mahal image shown on small screens, hidden on desktop */}
          <div className="flex md:hidden justify-center mb-4">
            <TajMahalCard />
          </div>

          {/* Desktop Left: Taj Mahal Image positioned at col-start-1 */}
          <div className="hidden md:block md:col-span-3 md:col-start-1">
            <TajMahalCard />
          </div>

          {/* Center: Title & Subtitle */}
          <div className="md:col-span-6 md:col-start-4 text-center px-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0a1c3b] dark:text-white uppercase font-sans">
              THE INDIA ADVANTAGE
            </h2>
            <p className="mt-1.5 text-base sm:text-lg lg:text-xl font-bold text-[#027a48] dark:text-emerald-400 font-sans tracking-tight">
              World-class treatment. Exceptional expertise. Remarkable value.
            </p>
            <div className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              <p>Indicative private-care treatment costs in {currency} across key international destinations.</p>
              <p className="font-medium text-slate-700 dark:text-slate-200">India offers the right combination of quality, safety and affordability.</p>
            </div>
          </div>

          {/* Desktop Right: World Map + Heart Badge */}
          <div className="hidden md:block md:col-span-3 md:col-start-10">
            <WorldMapBadge />
          </div>

        </div>

        {/* 2. Main Comparison Matrix Table */}
        <div className="rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 shadow-[0_8px_30px_rgba(0,82,204,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-4 sm:p-6 lg:p-7 transition-all overflow-hidden mb-6">
          <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            <table className="w-full border-collapse text-left min-w-[980px]">
              
              {/* Table Header */}
              <thead>
                <tr className="border-b border-[#e2ecf9] dark:border-slate-800">
                  
                  {/* Column 1: Treatment / Procedure Pill Box */}
                  <th className="py-4 px-4 sm:px-5 w-[22%] bg-[#071d49] dark:bg-[#091b38] rounded-tl-2xl rounded-bl-none text-white align-middle">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                        <Stethoscope className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-[13px] sm:text-sm font-extrabold tracking-wide uppercase leading-tight font-sans">
                          TREATMENT /
                        </div>
                        <div className="text-[13px] sm:text-sm font-extrabold tracking-wide uppercase leading-tight font-sans">
                          PROCEDURE
                        </div>
                      </div>
                    </div>
                  </th>

                  {/* Column 2: INDIA (USD/INR) - Highlighted Column */}
                  <th className="py-4 px-4 text-center w-[12%] bg-[#f0faf5] dark:bg-emerald-950/40 border-t-2 border-t-[#007a3d] dark:border-t-emerald-400 border-x border-[#c6ecda] dark:border-emerald-800/40">
                    <div className="flex flex-col items-center justify-center">
                      <FlagIndia />
                      <span className="text-sm font-extrabold text-[#007a3d] dark:text-emerald-400 uppercase tracking-wide mt-1.5 font-sans">
                        INDIA
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 3: THAILAND */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagThailand />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        THAILAND
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 4: UAE */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUAE />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        UAE
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 5: UK (London) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUK />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans leading-tight">
                        UK<br /><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 normal-case">(London)</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 6: USA */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUSA />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        USA
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 7: SINGAPORE */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagSingapore />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        SINGAPORE
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                  {/* Column 8: GERMANY */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagGermany />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        GERMANY
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        ({currency})
                      </span>
                    </div>
                  </th>

                </tr>
              </thead>

              {/* Table Body: 6 Procedure Rows */}
              <tbody className="divide-y divide-[#eef4fc] dark:divide-slate-800/80 text-sm">
                {COMPARISON_DATA.map((row) => (
                  <tr 
                    key={row.id} 
                    className="hover:bg-[#f8fbff] dark:hover:bg-slate-900/50 transition-colors group"
                  >
                    
                    {/* Procedure Name & Icon */}
                    <td className="py-4 px-4 sm:px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-[#cbe0fc] dark:border-sky-500/30 bg-[#f0f6ff] dark:bg-sky-950/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                          {renderProcedureIcon(row.iconType)}
                        </div>
                        <div>
                          <div className="font-bold text-[#0a1c3b] dark:text-white text-sm sm:text-[14.5px] leading-tight font-sans">
                            {row.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                            {row.subtitle}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* India - Highlighted Pricing Cell */}
                    <td className="py-4 px-3 text-center bg-[#f0faf5] dark:bg-emerald-950/30 border-x border-[#c6ecda] dark:border-emerald-800/40 align-middle">
                      <span className="font-black text-[#007a3d] dark:text-emerald-400 text-sm sm:text-base font-sans tracking-tight">
                        {isINR ? row.indiaInr : row.indiaUsd}
                      </span>
                    </td>

                    {/* Thailand */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <div>{isINR ? row.thailandInr : row.thailandUsd}</div>
                      {(isINR ? row.thailandSubInr : row.thailandSubUsd) && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {isINR ? row.thailandSubInr : row.thailandSubUsd}
                        </div>
                      )}
                    </td>

                    {/* UAE */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn((isINR ? row.uaeInr : row.uaeUsd) === 'Quote required' ? 'text-slate-600 dark:text-slate-400 font-normal text-xs' : '')}>
                        {isINR ? row.uaeInr : row.uaeUsd}
                      </span>
                      {(isINR ? row.uaeSubInr : row.uaeSubUsd) && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {isINR ? row.uaeSubInr : row.uaeSubUsd}
                        </div>
                      )}
                    </td>

                    {/* UK */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn((isINR ? row.ukInr : row.ukUsd) === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {isINR ? row.ukInr : row.ukUsd}
                      </span>
                    </td>

                    {/* USA */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn((isINR ? row.usaInr : row.usaUsd) === 'Highly variable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {isINR ? row.usaInr : row.usaUsd}
                      </span>
                    </td>

                    {/* Singapore */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn((isINR ? row.singaporeInr : row.singaporeUsd) === 'Quote required' || (isINR ? row.singaporeInr : row.singaporeUsd) === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {isINR ? row.singaporeInr : row.singaporeUsd}
                      </span>
                      {(isINR ? row.singaporeSubInr : row.singaporeSubUsd) && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {isINR ? row.singaporeSubInr : row.singaporeSubUsd}
                        </div>
                      )}
                    </td>

                    {/* Germany */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn((isINR ? row.germanyInr : row.germanyUsd) === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {isINR ? row.germanyInr : row.germanyUsd}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* 3. Value Strip: "Why patients choose India" matching Image #1 */}
        <div className="rounded-2xl bg-[#f0faf5] dark:bg-emerald-950/20 border border-[#c6ecda] dark:border-emerald-800/40 p-4 sm:p-5 mb-5 shadow-xs">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
            
            {/* Left Title */}
            <div className="shrink-0 text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-black text-[#03543f] dark:text-emerald-400 leading-tight font-sans">
                Why patients<br className="hidden lg:inline" /> choose India
              </h3>
            </div>

            {/* 6 Value Pillars Grid with exact line-art SVGs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 w-full flex-1">
              
              {/* Pillar 1: Highly Experienced Specialists */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2" />
                    <path d="M9 14l3 3 3-3" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Highly Experienced Specialists
                </span>
              </div>

              {/* Pillar 2: World-Class Hospitals & Infrastructure */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18" />
                    <path d="M7 21V7l5-4 5 4v14" />
                    <path d="M12 9v4" />
                    <path d="M10 11h4" />
                    <circle cx="9" cy="17" r="0.8" fill="currentColor" />
                    <circle cx="15" cy="17" r="0.8" fill="currentColor" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  World-Class Hospitals & Infrastructure
                </span>
              </div>

              {/* Pillar 3: International Accreditations */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="6" />
                    <path d="M12 3l1.5 1.8 2.3-.4.6 2.3 2.3.8-.3 2.4 1.7 1.7-1.1 2.1.7 2.3-2.3.8-.6 2.3-2.3-.3L12 15l-1.8-1.7-2.3.3-.6-2.3-2.3-.8.7-2.3-1.1-2.1 1.7-1.7-.3-2.4 2.3-.8.6-2.3 2.3.4L12 3Z" strokeWidth="1.3" />
                    <path d="M8.5 14.5L7 21l5-2 5 2-1.5-6.5" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  International Accreditations
                </span>
              </div>

              {/* Pillar 4: Transparent Pricing No Hidden Costs */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 6v12" />
                    <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 3 5 2 5 5a2.5 2.5 0 0 1-5 0" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Transparent Pricing No Hidden Costs
                </span>
              </div>

              {/* Pillar 5: Dedicated International Patient Support */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M6 19a6 6 0 0 1 12 0" />
                    <path d="M8 8a4 4 0 0 1 8 0v2.5" />
                    <circle cx="16" cy="10.5" r="0.8" fill="currentColor" />
                    <path d="M9 19v2a2 2 0 0 0 4 0v-2" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Dedicated International Patient Support
                </span>
              </div>

              {/* Pillar 6: Travel, Stay & Aftercare Support */}
              <div className="flex items-center gap-2.5 bg-white/75 dark:bg-slate-900/60 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Travel, Stay & Aftercare Support
                </span>
              </div>

            </div>

          </div>
        </div>

        {/* 4. Footnotes & Verification Details matching Image #1 */}
        <div className="rounded-2xl bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 p-4 sm:p-6 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Left: Disclaimer 4 Bullet Points */}
            <div className="md:col-span-6 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center shrink-0 text-slate-500 dark:text-slate-400 mt-0.5">
                <Info className="w-4 h-4" />
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                <li className="flex items-start gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Costs are indicative private-care estimates based on publicly available hospital, government and healthcare pricing data.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Packages, inclusions, exchange rates and patient-specific requirements vary by country and provider.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>These figures are for comparison only and are not quotations.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-slate-400">•</span>
                  <span>Final treatment costs are confirmed after clinical assessment and a hospital-issued estimate.</span>
                </li>
              </ul>
            </div>

            {/* Middle: Footnotes * and ** */}
            <div className="md:col-span-3 border-t md:border-t-0 md:border-l md:border-r border-slate-200 dark:border-slate-800 pt-4 md:pt-0 md:px-5 space-y-2 text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
              <p>
                <span className="font-bold text-slate-800 dark:text-slate-200">*</span> Spine surgery costs vary based on the specific procedure, levels involved and technology used.
              </p>
              <p>
                <span className="font-bold text-slate-800 dark:text-slate-200">**</span> IVF costs vary based on medication, ICSI, genetic testing, embryo freezing and other components.
              </p>
            </div>

            {/* Right: Last Updated Badge */}
            <div className="md:col-span-3 flex items-center gap-3 bg-[#f8fbff] dark:bg-slate-900/60 p-3.5 rounded-xl border border-[#dce7f6] dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Last Updated:
                </div>
                <div className="text-sm font-extrabold text-[#0a1c3b] dark:text-white">
                  May 2026
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                  Source: Hospital websites, government health data, industry reports.
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
