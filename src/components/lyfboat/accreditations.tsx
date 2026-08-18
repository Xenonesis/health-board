'use client'

import { ShieldCheck, Award, Globe2 } from 'lucide-react'
import Link from 'next/link'

const accreditations = [
  {
    name: 'JCI',
    fullName: 'Joint Commission International',
    description: 'Gold standard global hospital quality benchmark.',
    color: 'text-[#E85D42]',
    bg: 'bg-[#FFF5F2] dark:bg-white/5',
  },
  {
    name: 'NABH',
    fullName: 'National Accreditation Board for Hospitals',
    description: 'India’s rigorous statutory quality accreditation.',
    color: 'text-[#2D5A43]',
    bg: 'bg-[#2D5A43]/10',
  },
  {
    name: 'ISQua',
    fullName: 'International Society for Quality in Healthcare',
    description: 'Global standard authority on clinical safety.',
    color: 'text-[#6366F1]',
    bg: 'bg-indigo-50 dark:bg-indigo-950/30',
  },
  {
    name: 'MSQH',
    fullName: 'The Malaysian Society for Quality in Health',
    description: 'Stringent health and safety accreditation.',
    color: 'text-[#E85D42]',
    bg: 'bg-[#FFF5F2] dark:bg-white/5',
  },
  {
    name: 'NABL',
    fullName: 'National Accreditation Board for Testing & Laboratories',
    description: 'Clinical laboratory and diagnostic accuracy.',
    color: 'text-[#D97706]',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
  },
  {
    name: 'MTQUA',
    fullName: 'Medical Travel Quality Alliance',
    description: 'Certified excellence in medical travel coordination.',
    color: 'text-[#2D5A43]',
    bg: 'bg-[#2D5A43]/10',
  },
]

export function Accreditations() {
  return (
    <section className="py-16 lg:py-20 bg-[#FBF9F5] dark:bg-[#12100E] border-y border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#2D5A43] dark:text-[#366A50] font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle border border-[#EFECE6] dark:border-white/10">
            <ShieldCheck className="h-3.5 w-3.5" />
            STRICT ACCREDITATION
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2 text-balance tracking-tight">
            Accredited Hospital Network
          </h2>
          <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] text-balance leading-relaxed">
            MediserveIndia verifies hospital partners for statutory NABH and JCI accreditations, strict infection control, and modern diagnostic technology.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {accreditations.map((acc) => (
            <div
              key={acc.name}
              className="bg-white dark:bg-[#1F1B16] rounded-3xl p-5 text-center border border-[#EFECE6] dark:border-white/10 shadow-subtle hover:shadow-warm-card transition-all"
            >
              <div className={`mx-auto mb-3.5 h-12 w-12 rounded-2xl ${acc.bg} flex items-center justify-center`}>
                <Award className={`h-6 w-6 ${acc.color}`} />
              </div>
              <div className={`text-base font-mono font-bold ${acc.color}`}>{acc.name}</div>
              <div className="text-[10px] text-[#6E675F] dark:text-[#A69E94] mt-1 leading-tight line-clamp-2">
                {acc.fullName}
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="mt-10 bg-white dark:bg-[#1F1B16] rounded-3xl p-6 lg:p-8 border border-[#EFECE6] dark:border-white/10 shadow-warm-card flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center shrink-0 text-[#E85D42]">
              <Globe2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] text-base">150+ Verified Multi-Speciality Centers</h3>
              <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">Every medical center in our database is certified with transparent physician profiles.</p>
            </div>
          </div>
          <Link
            href="/medical-inquiry"
            className="h-11 px-6 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all whitespace-nowrap flex items-center gap-1.5"
          >
            <span>Submit Case Inquiry</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
