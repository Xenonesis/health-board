'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Building2,
  Star,
  ArrowRight,
  Scale,
  MapPin,
  Clock,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react'
import { useComparisonStore } from '@/lib/comparison-store'
import { cn } from '@/lib/utils'
import type { Doctor } from '@/lib/types'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'

interface DoctorDirectoryCardProps {
  doctor: Doctor
  index: number
  viewMode?: 'grid' | 'list'
}

export function DoctorDirectoryCard({
  doctor: doc,
  index,
  viewMode = 'grid',
}: DoctorDirectoryCardProps) {
  const { doctors: comparedDoctors, toggleDoctor } = useComparisonStore()
  const isCompared = comparedDoctors.some((d) => d.id === doc.id)

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleDoctor({
      id: doc.id,
      name: doc.name,
      speciality: doc.speciality,
      hospital: doc.hospital,
      experienceYears: doc.experience,
      rating: doc.rating,
      reviews: doc.reviews,
      qualifications: doc.qualifications,
      image: doc.image,
    })
  }

  // ─────────────────────────────────────────────────────────────
  // 1. LIST VIEW MODE
  // ─────────────────────────────────────────────────────────────
  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.25) }}
        className="group p-5 sm:p-6 rounded-xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative"
      >
        {/* Left: Avatar + Status */}
        <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
          <Link href={`/doctors/${doc.id}`} className="relative shrink-0 block group/img">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-border group-hover:border-primary transition-colors bg-muted">
              <img
                src={doc.image}
                alt={doc.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
              />
            </div>
            <span
              className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-card ring-1 ring-emerald-500/30"
              title="Online Case Review Available"
            />
          </Link>

          {/* Details */}
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/doctors/${doc.id}`} className="hover:text-primary transition-colors">
                <h3 className="font-bold text-base sm:text-lg text-foreground tracking-tight hover:text-primary transition-colors truncate">
                  {doc.name}
                </h3>
              </Link>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20 shrink-0">
                {doc.speciality}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                <ShieldCheck className="h-3 w-3" />
                <span>Verified Lead</span>
              </span>
              {typeof doc.mssmScore === 'number' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20 shrink-0">
                  mSSM {doc.mssmScore}
                </span>
              )}
            </div>

            {/* Qualifications */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-muted-foreground/80" />
              <span className="truncate" title={doc.qualifications}>
                {doc.qualifications}
              </span>
            </div>

            {/* Hospital & Location */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground pt-0.5">
              <div className="flex items-center gap-1 font-medium text-foreground/90">
                <Building2 className="h-3.5 w-3.5 text-primary/70 shrink-0" />
                <span className="truncate max-w-xs">{doc.hospital}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{doc.location}</span>
              </div>
            </div>

            {/* Performance Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold bg-accent/60 px-2.5 py-1 rounded-md border border-border/60">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-foreground">{doc.rating}</span>
                <span className="text-muted-foreground text-[11px]">({doc.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-accent/60 px-2.5 py-1 rounded-md border border-border/60">
                <Clock className="h-3.5 w-3.5 text-primary/70" />
                <span className="text-foreground font-semibold">{doc.experience}+</span>
                <span>years experience</span>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground pt-1">{PATIENT_FEEDBACK_NOTE}</p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2.5 w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-border/80">
          <button
            type="button"
            onClick={handleToggleCompare}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer',
              isCompared
                ? 'bg-primary text-primary-foreground border border-primary'
                : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
            )}
            aria-pressed={isCompared}
          >
            <Scale className="h-3 w-3" />
            <span>{isCompared ? '✓ Comparing' : '+ Compare'}</span>
          </button>

          <div className="flex items-center gap-2">
            <Link
              href={`/doctors/${doc.id}`}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline px-2 py-1 transition-colors"
            >
              Profile
            </Link>

            <Link
              href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
              className="h-9 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm hover:shadow cursor-pointer"
            >
              <span>Get Opinion</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </motion.div>
    )
  }

  // ─────────────────────────────────────────────────────────────
  // 2. GRID VIEW MODE (Default)
  // ─────────────────────────────────────────────────────────────
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.25) }}
      className="group p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_12px_32px_-8px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
    >
      {/* Top Bar: Verified Badge + mSSM Score + Compare Button */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-1.5 min-w-0">
          {typeof doc.mssmScore === 'number' ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 shrink-0">
              mSSM {doc.mssmScore}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 shrink-0">
              <ShieldCheck className="h-3 w-3" />
              <span>Verified Faculty</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleToggleCompare}
          className={cn(
            'px-2 py-0.5 rounded-md text-[10px] font-semibold flex items-center gap-1 transition-all shadow-2xs cursor-pointer',
            isCompared
              ? 'bg-primary text-primary-foreground border border-primary'
              : 'bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
          )}
          aria-pressed={isCompared}
        >
          <Scale className="h-3 w-3" />
          <span>{isCompared ? '✓ Comparing' : '+ Compare'}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="text-center">
        {/* Doctor Portrait */}
        <Link href={`/doctors/${doc.id}`} className="block relative w-24 h-24 mx-auto mb-3.5 group/img">
          <div className="w-full h-full rounded-full p-1 border-2 border-border group-hover:border-primary transition-all duration-300 overflow-hidden bg-muted">
            <img
              src={doc.image}
              alt={doc.name}
              loading="lazy"
              className="w-full h-full rounded-full object-cover group-hover/img:scale-110 transition-transform duration-500"
            />
          </div>
          <span
            className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-card ring-1 ring-emerald-500/30"
            title="Available for Case Review"
          />
        </Link>

        {/* Name & Speciality */}
        <Link href={`/doctors/${doc.id}`} className="block hover:text-primary transition-colors">
          <h3 className="font-bold text-base text-foreground group-hover:text-primary transition-colors line-clamp-1 tracking-tight">
            {doc.name}
          </h3>
        </Link>

        <div className="mt-1">
          <span className="inline-flex items-center text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
            {doc.speciality}
          </span>
        </div>

        {/* Qualifications */}
        <div className="text-[11px] text-muted-foreground mt-1 line-clamp-1" title={doc.qualifications}>
          {doc.qualifications}
        </div>

        {/* Hospital & Location */}
        <div className="mt-3 pt-3 border-t border-border/80 space-y-1">
          <div className="flex items-center justify-center gap-1 text-xs text-foreground/90 font-medium">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-primary/70" />
            <span className="truncate max-w-[210px]" title={doc.hospital}>
              {doc.hospital}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate max-w-[200px]">{doc.location}</span>
          </div>
        </div>

        {/* Performance Strip */}
        <div className="flex items-center justify-center gap-2 mt-3 text-[11px] font-mono bg-accent/50 py-1.5 px-3 rounded-xl border border-border/60">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-bold text-foreground">{doc.rating}</span>
          </div>
          <div className="text-muted-foreground">·</div>
          <div className="text-foreground/80 font-medium">{doc.experience}+ yrs exp</div>
          <div className="text-muted-foreground">·</div>
          <div className="text-muted-foreground">({doc.reviews})</div>
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-1">{PATIENT_FEEDBACK_NOTE}</p>
      </div>

      {/* Action Footer */}
      <div className="pt-4 mt-4 border-t border-border/80 space-y-2">
        <Link
          href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
          className="group/btn w-full h-9 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm hover:shadow cursor-pointer"
        >
          <span>Request Medical Review</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>

        <Link
          href={`/doctors/${doc.id}`}
          className="w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors block py-1"
        >
          View Full Clinical Profile →
        </Link>
      </div>
    </motion.div>
  )
}
