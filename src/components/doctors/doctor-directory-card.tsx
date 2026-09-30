'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Building2,
  Star,
  Award,
  ArrowRight,
  Scale,
} from 'lucide-react'
import { useComparisonStore } from '@/lib/comparison-store'
import { cn } from '@/lib/utils'
import type { Doctor } from '@/lib/types'

interface DoctorDirectoryCardProps {
  doctor: Doctor
  index: number
}

export function DoctorDirectoryCard({ doctor: doc, index }: DoctorDirectoryCardProps) {
  const { doctors: comparedDoctors, toggleDoctor } = useComparisonStore()
  const isCompared = comparedDoctors.some((d) => d.id === doc.id)

  return (
    <motion.div
      key={doc.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
      className="group p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-center relative overflow-hidden"
    >
      {/* Compare Button Badge (Top Right) */}
      <button
        type="button"
        onClick={(e) => {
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
        }}
        className={cn(
          'absolute top-3 right-3 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold flex items-center gap-1 transition-all shadow-xs cursor-pointer z-10',
          isCompared
            ? 'bg-primary text-primary-foreground border border-primary'
            : 'bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
        )}
      >
        <Scale className="h-3 w-3" />
        <span>{isCompared ? 'Comparing' : '+ Compare'}</span>
      </button>

      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Photo & Verified Surgeon Badge */}
        <Link href={`/doctors/${doc.id}`} className="block relative w-24 h-24 mx-auto mb-4 group/img">
          <div className="w-full h-full rounded-full p-1 border-2 border-border group-hover:border-primary transition-all duration-300 overflow-hidden bg-muted">
            <img
              src={doc.image}
              alt={doc.name}
              className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md border-2 border-card group-hover:scale-110 transition-transform">
            <Award className="h-3.5 w-3.5" />
          </div>
        </Link>
        <Link href={`/doctors/${doc.id}`} className="block hover:text-primary transition-colors">
          <h3 className="font-bold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">
            {doc.name}
          </h3>
        </Link>
        <div className="text-xs text-primary font-semibold mt-1">
          {doc.speciality}
        </div>
        <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
          {doc.qualifications}
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-3 pt-3 border-t border-border/80">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate max-w-[190px] font-medium">{doc.hospital}</span>
        </div>

        {/* Experience & Rating Pill */}
        <div className="flex items-center justify-center gap-2 mt-3 text-[11px] font-mono bg-accent/50 py-1 px-2.5 rounded-full border border-border/60">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-bold text-foreground">{doc.rating}</span>
          </div>
          <div className="text-muted-foreground">·</div>
          <div className="text-foreground/80 font-medium">{doc.experience}+ yrs exp</div>
          <div className="text-muted-foreground">·</div>
          <div className="text-muted-foreground">({doc.reviews})</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-4 border-t border-border/80 flex flex-col gap-2">
        <Link
          href={`/doctors/${doc.id}`}
          className="w-full h-8.5 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-1.5 border border-border transition-colors cursor-pointer"
        >
          <span>View Doctor Profile</span>
          <ArrowRight className="h-3 w-3" />
        </Link>

        <Link
          href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
          className="group/btn w-full h-9 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer"
        >
          <span>Request Medical Review</span>
          <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}
