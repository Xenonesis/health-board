'use client'

import { ShieldCheck, Award, Globe2 } from 'lucide-react'
import Link from 'next/link'

const accreditations = [
  {
    name: 'JCI',
    fullName: 'Joint Commission International',
    description: 'Gold standard global hospital quality benchmark.',
  },
  {
    name: 'NABH',
    fullName: 'National Accreditation Board for Hospitals',
    description: 'India’s rigorous statutory quality accreditation.',
  },
  {
    name: 'ISQua',
    fullName: 'International Society for Quality in Healthcare',
    description: 'Global standard authority on clinical safety.',
  },
  {
    name: 'MSQH',
    fullName: 'The Malaysian Society for Quality in Health',
    description: 'Stringent health and safety accreditation.',
  },
  {
    name: 'NABL',
    fullName: 'National Accreditation Board for Testing & Laboratories',
    description: 'Clinical laboratory and diagnostic accuracy.',
  },
  {
    name: 'MTQUA',
    fullName: 'Medical Travel Quality Alliance',
    description: 'Certified excellence in medical travel coordination.',
  },
]

export function Accreditations() {
  return (
    <section className="py-20 lg:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 mb-3.5">
            <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
            <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
              STRICT ACCREDITATION
            </span>
          </div>
          <h2 className="font-display-lg text-foreground mb-3 text-balance">
            Accredited Hospital Network
          </h2>
          <p className="text-base text-muted-foreground text-balance leading-relaxed">
            MediserveIndia verifies hospital partners for statutory NABH and JCI accreditations, strict infection control, and modern diagnostic technology.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {accreditations.map((acc) => (
            <div
              key={acc.name}
              className="bg-card rounded-[8px] p-6 text-center border border-border hover:shadow-layered transition-all flex flex-col justify-between"
            >
              <div>
                <div className="mx-auto mb-4 h-10 w-10 rounded-[4px] bg-background border border-border flex items-center justify-center text-foreground">
                  <Award className="h-5 w-5" />
                </div>
                <div className="text-base font-mono font-semibold text-foreground">{acc.name}</div>
                <div className="text-[11px] text-muted-foreground mt-1.5 leading-snug">
                  {acc.fullName}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner (8px geometry, 4px button) */}
        <div className="mt-12 bg-card rounded-[8px] p-6 lg:p-8 border border-border flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0 text-foreground">
              <Globe2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-base">150+ Verified Multi-Speciality Centers</h3>
              <p className="text-xs text-muted-foreground">Every medical center in our database is certified with transparent physician profiles.</p>
            </div>
          </div>
          <Link
            href="/medical-inquiry"
            className="h-11 px-6 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
          >
            <span>Submit Case Inquiry</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
