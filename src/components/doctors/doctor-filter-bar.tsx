'use client'

import React from 'react'
import { Stethoscope, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Doctor } from '@/lib/types'

export const specialities = [
  'All',
  'Cardiology',
  'Oncology',
  'Orthopedics',
  'Neurology',
  'Transplants',
  'Bariatric Surgery',
]

interface DoctorFilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  selectedSpeciality: string
  onSelectSpeciality: (speciality: string) => void
  doctors: Doctor[]
}

export function DoctorFilterBar({
  search,
  onSearchChange,
  selectedSpeciality,
  onSelectSpeciality,
  doctors,
}: DoctorFilterBarProps) {
  return (
    <>
      {/* Header Hero */}
      <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
            <Stethoscope className="h-3.5 w-3.5 text-foreground" />
            <span>INTERNATIONALLY TRAINED SURGICAL FACULTY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Consult with India's Renowned Medical Specialists
          </h1>

          <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Connect directly with fellowship-trained surgeons, department chairs, and robotic surgery pioneers across India's foremost teaching institutions.
          </p>

          {/* Quick Search */}
          <div className="pt-4 max-w-xl mx-auto">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search doctor by name, specialty, hospital..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Filters with Active Glow & Count Badges */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
        {specialities.map((spec) => {
          const isSelected = selectedSpeciality === spec
          const count =
            spec === 'All'
              ? doctors.length
              : doctors.filter((d) => d.speciality.toLowerCase().includes(spec.toLowerCase())).length

          return (
            <button
              key={spec}
              onClick={() => onSelectSpeciality(spec)}
              className={cn(
                'relative px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2',
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md scale-[1.02]'
                  : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
              )}
            >
              <span>{spec}</span>
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded-full text-[10px] font-mono',
                  isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
