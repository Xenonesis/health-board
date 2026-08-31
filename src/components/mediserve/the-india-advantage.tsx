'use client'

import React from 'react'
import {
  Heart,
  Activity,
  Calendar,
  Info,
  CheckCircle2,
  Plane,
  Building2,
  Award,
  CircleDollarSign,
  Headphones,
  UserCheck,
  Stethoscope,
  Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'

// SVG Country Flags
const FlagIndia = () => (
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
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
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
    <path fill="#a51931" d="M0 0h640v480H0z" />
    <path fill="#f4f5f8" d="M0 80h640v320H0z" />
    <path fill="#2d2a4a" d="M0 160h640v160H0z" />
  </svg>
)

const FlagUAE = () => (
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
    <path fill="#00732f" d="M0 0h640v160H0z" />
    <path fill="#fff" d="M0 160h640v160H0z" />
    <path fill="#000" d="M0 320h640v160H0z" />
    <path fill="red" d="M0 0h220v480H0z" />
  </svg>
)

const FlagUK = () => (
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
    <clipPath id="uk-clip"><path d="M0 0h640v480H0z"/></clipPath>
    <g clipPath="url(#uk-clip)">
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path fill="#fff" d="M0 0l640 480m0-480L0 480" stroke="#fff" strokeWidth="60" />
      <path fill="#c8102e" d="M0 0l640 480m0-480L0 480" stroke="#c8102e" strokeWidth="40" />
      <path fill="#fff" d="M320 0v480M0 240h640" stroke="#fff" strokeWidth="100" />
      <path fill="#c8102e" d="M320 0v480M0 240h640" stroke="#c8102e" strokeWidth="60" />
    </g>
  </svg>
)

const FlagUSA = () => (
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
    <path fill="#bd3d44" d="M0 0h640v480H0z" />
    <path stroke="#fff" strokeWidth="37" d="M0 55.5h640M0 129.5h640M0 203.5h640M0 277.5h640M0 351.5h640M0 425.5h640" />
    <path fill="#192f5d" d="M0 0h260v260H0z" />
    {/* Stars abstraction */}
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
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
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
  <svg className="w-8 h-5.5 rounded-sm shadow-xs border border-slate-200 dark:border-slate-700" viewBox="0 0 640 480">
    <path fill="#000" d="M0 0h640v160H0z" />
    <path fill="#d00" d="M0 160h640v160H0z" />
    <path fill="#ffce00" d="M0 320h640v160H0z" />
  </svg>
)

// Taj Mahal Artwork SVG
const TajMahalArt = () => (
  <div className="relative w-36 sm:w-44 md:w-56 h-28 sm:h-32 flex items-center justify-center select-none pointer-events-none">
    <svg className="w-full h-full drop-shadow-md text-[#d6b177] dark:text-[#c49a58]" viewBox="0 0 200 130" fill="none">
      <defs>
        <linearGradient id="tajSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff8ed" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fdfbf7" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="tajMarble" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f7f3ec" />
          <stop offset="100%" stopColor="#e8dfcf" />
        </linearGradient>
      </defs>
      
      {/* Background Soft Glow */}
      <circle cx="100" cy="65" r="55" fill="url(#tajSky)" />
      
      {/* Reflection Pool */}
      <path d="M75 105 L125 105 L135 125 L65 125 Z" fill="#e8f3fc" stroke="#c0daf5" strokeWidth="0.8" opacity="0.7" />
      <line x1="85" y1="112" x2="115" y2="112" stroke="#90c0ef" strokeWidth="0.6" strokeDasharray="3 2" />
      <line x1="78" y1="118" x2="122" y2="118" stroke="#90c0ef" strokeWidth="0.6" strokeDasharray="4 2" />

      {/* Base Plinth */}
      <rect x="50" y="88" width="100" height="8" rx="1" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.9" />
      
      {/* Main Central Block */}
      <rect x="68" y="58" width="64" height="30" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.9" />
      {/* Grand Arch (Iwan) */}
      <path d="M84 88 V68 Q100 58 116 68 V88 Z" fill="#4a3e31" stroke="currentColor" strokeWidth="0.8" />
      <path d="M88 88 V72 Q100 64 112 72 V88 Z" fill="#2d241c" />
      
      {/* Side Arches Left & Right */}
      <path d="M72 70 V62 Q76 58 80 62 V70 Z" fill="#ded5c4" stroke="currentColor" strokeWidth="0.6" />
      <path d="M72 84 V76 Q76 72 80 76 V84 Z" fill="#ded5c4" stroke="currentColor" strokeWidth="0.6" />
      <path d="M120 70 V62 Q124 58 128 62 V70 Z" fill="#ded5c4" stroke="currentColor" strokeWidth="0.6" />
      <path d="M120 84 V76 Q124 72 128 76 V84 Z" fill="#ded5c4" stroke="currentColor" strokeWidth="0.6" />

      {/* Main Central Onion Dome */}
      <path d="M85 58 C85 40 92 32 100 24 C108 32 115 40 115 58 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="1" />
      {/* Dome Finial */}
      <line x1="100" y1="24" x2="100" y2="15" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="15" r="1.5" fill="#d6b177" stroke="currentColor" strokeWidth="0.5" />

      {/* Small Side Domes (Chattris) */}
      <path d="M73 58 C73 50 77 46 80 44 C83 46 87 50 87 58 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.8" />
      <line x1="80" y1="44" x2="80" y2="39" stroke="currentColor" strokeWidth="0.8" />
      <path d="M113 58 C113 50 117 46 120 44 C123 46 127 50 127 58 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.8" />
      <line x1="120" y1="44" x2="120" y2="39" stroke="currentColor" strokeWidth="0.8" />

      {/* Left Outer Minaret */}
      <path d="M38 96 L41 42 L45 42 L48 96 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.9" />
      <line x1="39" y1="78" x2="47" y2="78" stroke="currentColor" strokeWidth="0.8" />
      <line x1="40" y1="60" x2="46" y2="60" stroke="currentColor" strokeWidth="0.8" />
      <path d="M40 42 C40 38 43 36 43 34 C43 36 46 38 46 42 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.8" />
      <line x1="43" y1="34" x2="43" y2="30" stroke="currentColor" strokeWidth="0.8" />

      {/* Right Outer Minaret */}
      <path d="M152 96 L155 42 L159 42 L162 96 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.9" />
      <line x1="153" y1="78" x2="161" y2="78" stroke="currentColor" strokeWidth="0.8" />
      <line x1="154" y1="60" x2="160" y2="60" stroke="currentColor" strokeWidth="0.8" />
      <path d="M154 42 C154 38 157 36 157 34 C157 36 160 38 160 42 Z" fill="url(#tajMarble)" stroke="currentColor" strokeWidth="0.8" />
      <line x1="157" y1="34" x2="157" y2="30" stroke="currentColor" strokeWidth="0.8" />

      {/* Garden Trees */}
      <circle cx="28" cy="92" r="6" fill="#7fa668" opacity="0.8" />
      <circle cx="34" cy="94" r="5" fill="#5f8c47" opacity="0.8" />
      <circle cx="166" cy="94" r="5" fill="#5f8c47" opacity="0.8" />
      <circle cx="172" cy="92" r="6" fill="#7fa668" opacity="0.8" />
    </svg>
  </div>
)

// World Map with Heart Badge SVG
const WorldMapHeartArt = () => (
  <div className="relative w-36 sm:w-44 md:w-56 h-28 sm:h-32 flex items-center justify-center select-none pointer-events-none">
    {/* Dotted World Map Background */}
    <svg className="w-full h-full text-slate-300 dark:text-slate-700 opacity-60" viewBox="0 0 240 120" fill="currentColor">
      {/* North America */}
      <circle cx="45" cy="35" r="2" /><circle cx="55" cy="30" r="2" /><circle cx="65" cy="32" r="2.5" />
      <circle cx="40" cy="45" r="2.5" /><circle cx="50" cy="42" r="3" /><circle cx="60" cy="45" r="2" />
      <circle cx="48" cy="55" r="2" /><circle cx="58" cy="52" r="2.5" />
      {/* South America */}
      <circle cx="75" cy="72" r="2.5" /><circle cx="82" cy="80" r="3" /><circle cx="85" cy="90" r="2.5" /><circle cx="80" cy="100" r="2" />
      {/* Europe */}
      <circle cx="115" cy="32" r="2.5" /><circle cx="125" cy="30" r="2" /><circle cx="120" cy="40" r="3" /><circle cx="130" cy="38" r="2.5" />
      {/* Africa */}
      <circle cx="122" cy="55" r="3" /><circle cx="130" cy="62" r="3.5" /><circle cx="128" cy="75" r="3" /><circle cx="135" cy="85" r="2.5" />
      {/* Asia & India */}
      <circle cx="150" cy="32" r="2.5" /><circle cx="162" cy="30" r="3" /><circle cx="175" cy="35" r="2.5" />
      <circle cx="155" cy="45" r="3" /><circle cx="168" cy="48" r="3" /><circle cx="180" cy="45" r="2.5" />
      <circle cx="160" cy="60" r="3.5" /><circle cx="165" cy="68" r="2.5" /> {/* India Beacon */}
      {/* Australia */}
      <circle cx="205" cy="82" r="3" /><circle cx="215" cy="85" r="2.5" /><circle cx="210" cy="92" r="2" />
    </svg>

    {/* Green Heart Badge with ECG Pulse */}
    <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#006644] to-[#004d33] shadow-[0_8px_20px_rgba(0,102,68,0.35)] flex items-center justify-center border-2 border-white/80 dark:border-emerald-400/40 transform hover:scale-105 transition-transform">
      <svg className="w-7 h-7 text-white stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.5 12h3.5l2-4 3 8 2-5 1.5 1h5" strokeWidth="1.8" />
      </svg>
    </div>
  </div>
)

// Data Table Matrix
interface ProcedureComparison {
  id: string
  name: string
  subtitle: string
  iconType: 'cardio' | 'knee' | 'hip' | 'spine' | 'liver' | 'ivf'
  footnote?: string
  india: string
  thailand: string
  thailandSub?: string
  uae: string
  uaeSub?: string
  uk: string
  usa: string
  singapore: string
  singaporeSub?: string
  germany: string
}

const COMPARISON_DATA: ProcedureComparison[] = [
  {
    id: 'cabg',
    name: 'Heart Bypass Surgery',
    subtitle: '(CABG)',
    iconType: 'cardio',
    india: '$4,500 – $6,600',
    thailand: '$35,000 – $43,000',
    uae: '$45,000+',
    uk: '$27,000 – $41,000',
    usa: '$70,000+',
    singapore: '$80,000 – $90,000+',
    germany: '$35,000 – $50,000'
  },
  {
    id: 'knee',
    name: 'Knee Replacement',
    subtitle: '(Single Knee)',
    iconType: 'knee',
    india: '$3,000 – $5,500',
    thailand: '$9,000 – $14,000',
    uae: 'Quote required',
    uk: '~$21,000',
    usa: '$40,000+',
    singapore: '$29,000 – $38,000',
    germany: '$18,000 – $28,000'
  },
  {
    id: 'hip',
    name: 'Hip Replacement',
    subtitle: '(Total Hip)',
    iconType: 'hip',
    india: '$3,600 – $6,500',
    thailand: '$13,000+',
    uae: 'Quote required',
    uk: '~$21,000',
    usa: '$35,000+',
    singapore: '$35,000 – $43,000',
    germany: '$20,000 – $30,000'
  },
  {
    id: 'spine',
    name: 'Spine Surgery*',
    subtitle: '(Lumbar Fusion / Discectomy)',
    iconType: 'spine',
    footnote: '*',
    india: '$3,600 – $7,200',
    thailand: '$12,000 – $20,000',
    uae: 'Quote required',
    uk: '$13,000+',
    usa: '$40,000+',
    singapore: 'Quote required',
    germany: '$15,000 – $25,000'
  },
  {
    id: 'liver',
    name: 'Liver Transplant',
    subtitle: '(Living Donor)',
    iconType: 'liver',
    india: '$24,000 – $35,000',
    thailand: 'Not comparable',
    uae: 'Quote required',
    uk: 'Not comparable',
    usa: 'Highly variable',
    singapore: 'Not comparable',
    germany: 'Not comparable'
  },
  {
    id: 'ivf',
    name: 'IVF Treatment**',
    subtitle: '(One Cycle)',
    iconType: 'ivf',
    footnote: '**',
    india: '$1,000 – $2,500',
    thailand: 'Varies',
    thailandSub: '(Approx. $3,000 – $6,000)',
    uae: 'Varies',
    uaeSub: '(Approx. $4,000 – $7,000)',
    uk: '$6,000 – $8,000+',
    usa: '$12,000 – $20,000+',
    singapore: 'Varies',
    singaporeSub: '(Approx. $6,000 – $10,000)',
    germany: '$3,500 – $6,500'
  }
]

// Procedure Icon Helper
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

export function TheIndiaAdvantage() {
  return (
    <section className="py-14 sm:py-20 bg-[#f9fbfe] dark:bg-[#030712] text-slate-900 dark:text-slate-100 border-b border-[#e2ecf9] dark:border-slate-800 relative overflow-hidden transition-colors">
      
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 1. Header Section with Taj Mahal & World Map Graphics */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 sm:mb-12">
          
          {/* Left: Taj Mahal Artwork */}
          <div className="hidden md:flex justify-start shrink-0">
            <TajMahalArt />
          </div>

          {/* Center: Title & Subtitle */}
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0a1c3b] dark:text-white uppercase font-sans">
              THE INDIA ADVANTAGE
            </h2>
            <p className="mt-1.5 text-base sm:text-lg md:text-xl font-bold text-[#027a48] dark:text-emerald-400 font-sans tracking-tight">
              World-class treatment. Exceptional expertise. Remarkable value.
            </p>
            <div className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              <p>Indicative private-care treatment costs across key international destinations.</p>
              <p className="font-medium text-slate-700 dark:text-slate-200">India offers the right combination of quality, safety and affordability.</p>
            </div>
          </div>

          {/* Right: World Map + Heart Badge Artwork */}
          <div className="hidden md:flex justify-end shrink-0">
            <WorldMapHeartArt />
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

                  {/* Column 2: INDIA (USD) - Highlighted Column */}
                  <th className="py-4 px-4 text-center w-[12%] bg-[#f0faf5] dark:bg-emerald-950/40 border-t-2 border-t-[#007a3d] dark:border-t-emerald-400 border-x border-[#c6ecda] dark:border-emerald-800/40">
                    <div className="flex flex-col items-center justify-center">
                      <FlagIndia />
                      <span className="text-sm font-extrabold text-[#007a3d] dark:text-emerald-400 uppercase tracking-wide mt-1.5 font-sans">
                        INDIA
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 3: THAILAND (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagThailand />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        THAILAND
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 4: UAE (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUAE />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        UAE
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 5: UK (London) (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUK />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans leading-tight">
                        UK<br /><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 normal-case">(London)</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 6: USA (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagUSA />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        USA
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 7: SINGAPORE (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagSingapore />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        SINGAPORE
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
                      </span>
                    </div>
                  </th>

                  {/* Column 8: GERMANY (USD) */}
                  <th className="py-4 px-3.5 text-center w-[11%]">
                    <div className="flex flex-col items-center justify-center">
                      <FlagGermany />
                      <span className="text-xs sm:text-sm font-extrabold text-[#0a1c3b] dark:text-slate-100 uppercase tracking-tight mt-1.5 font-sans">
                        GERMANY
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        (USD)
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
                        {row.india}
                      </span>
                    </td>

                    {/* Thailand */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <div>{row.thailand}</div>
                      {row.thailandSub && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {row.thailandSub}
                        </div>
                      )}
                    </td>

                    {/* UAE */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn(row.uae === 'Quote required' ? 'text-slate-600 dark:text-slate-400 font-normal text-xs' : '')}>
                        {row.uae}
                      </span>
                      {row.uaeSub && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {row.uaeSub}
                        </div>
                      )}
                    </td>

                    {/* UK */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn(row.uk === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {row.uk}
                      </span>
                    </td>

                    {/* USA */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn(row.usa === 'Highly variable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {row.usa}
                      </span>
                    </td>

                    {/* Singapore */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn(row.singapore === 'Quote required' || row.singapore === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {row.singapore}
                      </span>
                      {row.singaporeSub && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {row.singaporeSub}
                        </div>
                      )}
                    </td>

                    {/* Germany */}
                    <td className="py-4 px-3 text-center text-slate-700 dark:text-slate-300 font-medium text-xs sm:text-sm align-middle">
                      <span className={cn(row.germany === 'Not comparable' ? 'text-slate-500 dark:text-slate-400 font-normal text-xs' : '')}>
                        {row.germany}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Value Strip: "Why patients choose India" */}
        <div className="rounded-2xl bg-[#f0faf5] dark:bg-emerald-950/20 border border-[#c6ecda] dark:border-emerald-800/40 p-4 sm:p-5 mb-5 shadow-xs">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
            
            {/* Left Title */}
            <div className="shrink-0 text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-black text-[#03543f] dark:text-emerald-400 leading-tight font-sans">
                Why patients<br className="hidden lg:inline" /> choose India
              </h3>
            </div>

            {/* 6 Value Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 w-full flex-1">
              
              {/* Pillar 1 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Highly Experienced Specialists
                </span>
              </div>

              {/* Pillar 2 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <Building2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  World-Class Hospitals & Infrastructure
                </span>
              </div>

              {/* Pillar 3 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  International Accreditations
                </span>
              </div>

              {/* Pillar 4 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <CircleDollarSign className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Transparent Pricing No Hidden Costs
                </span>
              </div>

              {/* Pillar 5 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <Headphones className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Dedicated International Patient Support
                </span>
              </div>

              {/* Pillar 6 */}
              <div className="flex items-center gap-2.5 bg-white/70 dark:bg-slate-900/50 p-2 sm:p-2.5 rounded-xl border border-[#d2efe2] dark:border-emerald-900/50">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0 text-[#007a3d] dark:text-emerald-400">
                  <Plane className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                  Travel, Stay & Aftercare Support
                </span>
              </div>

            </div>

          </div>
        </div>

        {/* 4. Footnotes & Verification Details */}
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
