'use client'

import { ShieldCheck, Award, Globe2 } from 'lucide-react'

const accreditations = [
  {
    name: 'JCI',
    fullName: 'Joint Commission International',
    description: 'The highest international standard of quality for healthcare organizations.',
    color: 'text-sky-600',
    bg: 'bg-sky-50 dark:bg-sky-950/30',
  },
  {
    name: 'NABH',
    fullName: 'National Accreditation Board for Hospitals & Healthcare Providers',
    description: 'India\'s premier healthcare accreditation standard.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
  {
    name: 'ISQua',
    fullName: 'International Society for Quality in Healthcare',
    description: 'Global authority on healthcare quality and accreditation.',
    color: 'text-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
  },
  {
    name: 'MSQH',
    fullName: 'The Malaysian Society for Quality in Health',
    description: 'Malaysian healthcare accreditation body ensuring quality standards.',
    color: 'text-rose-600',
    bg: 'bg-rose-50 dark:bg-rose-950/30',
  },
  {
    name: 'NABL',
    fullName: 'National Accreditation Board for Testing & Calibration Laboratories',
    description: 'Quality assurance for medical laboratories and diagnostics.',
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
  },
  {
    name: 'MTQUA',
    fullName: 'Medical Travel Quality Alliance',
    description: 'Recognizing excellence in medical travel and tourism.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50 dark:bg-cyan-950/30',
  },
]

export function Accreditations() {
  return (
    <section className="py-14 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-sky-50/50 dark:to-slate-900 border-y border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            QUALITY YOU CAN TRUST
          </div>
          <h2 className="text-xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2 text-balance">
            Only Internationally Accredited Hospitals
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 text-balance">
            Lyfboat only includes hospitals that have earned the highest international standards of quality and patient safety.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {accreditations.map((acc) => (
            <div
              key={acc.name}
              className="group bg-white dark:bg-slate-900 rounded-xl p-5 text-center border border-slate-100 dark:border-slate-800 hover:shadow-medical hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className={`mx-auto mb-3 h-14 w-14 rounded-full ${acc.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Award className={`h-7 w-7 ${acc.color}`} />
              </div>
              <div className={`text-lg font-bold ${acc.color}`}>{acc.name}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-tight line-clamp-2">
                {acc.fullName}
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="mt-10 bg-white dark:bg-slate-900 rounded-2xl p-6 lg:p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shrink-0">
              <Globe2 className="h-7 w-7 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">150+ Accredited Hospitals Worldwide</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Every hospital on Lyfboat is verified and accredited by international bodies.</p>
            </div>
          </div>
          <a
            href="#hospitals"
            className="text-sky-600 dark:text-sky-400 font-semibold text-sm hover:underline whitespace-nowrap flex items-center gap-1"
          >
            View All Hospitals →
          </a>
        </div>
      </div>
    </section>
  )
}
