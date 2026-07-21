'use client'

import { Search, Clock, Compass, ShieldCheck, Headphones, Gift, Globe2, Building2 } from 'lucide-react'
import { AnimatedCounter } from '@/components/lyfboat/animated-counter'

const reasons = [
  {
    icon: Search,
    title: 'Find the right Hospitals & Doctors',
    description: 'Researching hospitals and doctors can be time consuming and overwhelming. We simplify the process. Find hospitals by treatment or location with price estimates, imagery, profiles and reviews.',
    color: 'from-sky-400 to-sky-500',
  },
  {
    icon: Clock,
    title: 'Quick Responses',
    description: 'We understand you are probably anxious to get better soon. Each hospital has dedicated international travel teams available to respond to your queries in hours.',
    color: 'from-cyan-400 to-sky-500',
  },
  {
    icon: Compass,
    title: 'Medical Travel Facilitation',
    description: 'Rely on our quality information and guidance to assist with picking the right hospital and doctor. Get help with booking flights, accommodations, transportation, and translation.',
    color: 'from-teal-400 to-cyan-500',
  },
  {
    icon: ShieldCheck,
    title: 'Accredited Hospitals',
    description: 'Undergoing any procedure can be scary. We hand pick each hospital — only internationally accredited hospitals are included to ensure you receive high quality care.',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Service',
    description: 'Rest easy knowing real people are ready to help 24 hours a day. Contact us anytime via website chat, email or telephone — we are always here for you.',
    color: 'from-sky-500 to-blue-500',
  },
  {
    icon: Gift,
    title: 'It\'s Free to Use',
    description: 'Patients can create a free account on Lyfboat and do independent research for hospitals and doctors. Patients do not pay anything to Lyfboat for using its services.',
    color: 'from-violet-400 to-purple-500',
  },
]

export function WhyUseLyfboat() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-b from-white dark:from-slate-900 to-slate-50 dark:to-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Globe2 className="h-3.5 w-3.5" />
            WHY USE LYFBOAT
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Your Trusted Partner for Medical Travel
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            We make finding the right medical care abroad simple, transparent and stress-free.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-700 hover:shadow-medical transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <reason.icon className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{reason.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom stats banner */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { end: 150, suffix: '+', label: 'Accredited Hospitals', icon: Building2 },
            { end: 50, suffix: 'K+', label: 'Happy Patients', icon: Globe2 },
            { end: 100, suffix: '+', label: 'Countries Served', icon: Compass },
            { end: 98, suffix: '%', label: 'Satisfaction Rate', icon: Headphones },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-slate-900 rounded-2xl p-6 text-center border border-slate-100 dark:border-slate-800 hover:shadow-medical hover:-translate-y-1 transition-all group">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-100 to-sky-50 dark:from-sky-950/40 dark:to-slate-800 flex items-center justify-center mx-auto mb-3 group-hover:from-sky-500 group-hover:to-sky-600 transition-all">
                <stat.icon className="h-6 w-6 text-sky-500 group-hover:text-white transition-colors" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
