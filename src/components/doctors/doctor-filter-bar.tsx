'use client'

import {
  Stethoscope,
  Search,
  X,
  MapPin,
  Clock,
  ArrowUpDown,
  LayoutGrid,
  List,
  RotateCcw,
  ShieldCheck,
  Building2,
  Headphones,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getSpecialtyIconPath } from '@/lib/specialty-icons'
import type { Doctor } from '@/lib/types'

export interface SpecialtyGroup {
  id: string
  label: string
  shortLabel: string
  keywords: string[]
}

export const SPECIALTY_GROUPS: SpecialtyGroup[] = [
  { id: 'all', label: 'All Specialties', shortLabel: 'All', keywords: [] },
  { id: 'cardio', label: 'Cardiology & Cardiac Sciences', shortLabel: 'Cardiology', keywords: ['cardio', 'cardiac', 'vascular'] },
  { id: 'onco', label: 'Oncology & Cancer Care', shortLabel: 'Oncology', keywords: ['onco', 'cancer', 'radiation'] },
  { id: 'ortho', label: 'Orthopaedics & Joint Surgery', shortLabel: 'Orthopaedics', keywords: ['ortho', 'joint', 'spine'] },
  { id: 'gastro', label: 'Gastroenterology & GI Surgery', shortLabel: 'Gastroenterology', keywords: ['gastro', 'gi '] },
  { id: 'nephro', label: 'Nephrology & Urology', shortLabel: 'Nephro / Urology', keywords: ['nephro', 'uro'] },
  { id: 'transplants', label: 'Organ & Stem Cell Transplants', shortLabel: 'Transplants', keywords: ['transplant', 'hematology', 'bone marrow'] },
  { id: 'neuro', label: 'Neurology & Neurosurgery', shortLabel: 'Neurology', keywords: ['neuro'] },
  { id: 'bariatric', label: 'Bariatric & Metabolic', shortLabel: 'Bariatrics', keywords: ['bariatric', 'metabolic'] },
  { id: 'cosmetic', label: 'Cosmetic & Plastic Surgery', shortLabel: 'Cosmetic', keywords: ['cosmetic', 'plastic', 'aesthetic'] },
]

// Backward compatibility export
export const specialities = SPECIALTY_GROUPS.map((g) => g.shortLabel)

export const CITY_HUBS = [
  { id: 'all', label: 'All Locations' },
  { id: 'delhi-ncr', label: 'Delhi NCR (Gurgaon / Delhi / Noida)' },
  { id: 'gurgaon', label: 'Gurgaon' },
  { id: 'new-delhi', label: 'New Delhi' },
  { id: 'noida', label: 'Noida' },
  { id: 'chennai', label: 'Chennai' },
  { id: 'hyderabad', label: 'Hyderabad' },
  { id: 'mumbai', label: 'Mumbai' },
  { id: 'bengaluru', label: 'Bengaluru' },
  { id: 'istanbul', label: 'Istanbul (Turkey)' },
]

export const EXPERIENCE_TIERS = [
  { id: 'all', label: 'All Experience' },
  { id: '15', label: '15+ Years (Senior Consultants)' },
  { id: '25', label: '25+ Years (Department Leads)' },
  { id: '35', label: '35+ Years (Pioneering Chairs)' },
]

export const SORT_OPTIONS = [
  { id: 'rating', label: 'Highest Rated (⭐ 4.9+)' },
  { id: 'experience', label: 'Most Experienced' },
  { id: 'reviews', label: 'Most Patient Reviews' },
  { id: 'name', label: 'Surgeon Name (A-Z)' },
]

interface DoctorFilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  selectedSpeciality: string
  onSelectSpeciality: (specialityId: string) => void
  selectedCity: string
  onSelectCity: (cityId: string) => void
  selectedExperience: string
  onSelectExperience: (tierId: string) => void
  sortBy: string
  onSortChange: (sortId: string) => void
  viewMode: 'grid' | 'list'
  onViewModeChange: (mode: 'grid' | 'list') => void
  doctors: Doctor[]
  totalFiltered: number
  onResetAll: () => void
}

export function DoctorFilterBar({
  search,
  onSearchChange,
  selectedSpeciality,
  onSelectSpeciality,
  selectedCity,
  onSelectCity,
  selectedExperience,
  onSelectExperience,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  doctors,
  totalFiltered,
  onResetAll,
}: DoctorFilterBarProps) {
  const hasActiveFilters =
    search.trim() !== '' ||
    selectedSpeciality !== 'all' ||
    selectedCity !== 'all' ||
    selectedExperience !== 'all'

  return (
    <>
      {/* 1. Header Hero with Clinical Value Pillars */}
      <section className="py-12 md:py-16 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] transition-colors relative overflow-hidden">
        {/* Subtle Background Accent */}
        <div className="absolute inset-0 bg-radial-gradient from-primary/5 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-6 relative z-10">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border shadow-xs text-xs font-mono font-medium text-foreground">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <Stethoscope className="h-3.5 w-3.5 text-primary" />
            <span>INTERNATIONALLY ACCREDITED CLINICAL FACULTY</span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              Consult with India's Renowned Medical Specialists
            </h1>
            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Connect directly with fellowship-trained surgeons, department chairs, and robotic surgery pioneers across India's foremost JCI & NABH accredited teaching hospitals.
            </p>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-2">
            <div className="p-2.5 rounded-lg border border-border/80 bg-card/60 backdrop-blur-xs flex items-center justify-center gap-2 text-xs">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span className="font-semibold text-foreground">{doctors.length > 0 ? `${doctors.length}+` : '700+'} Specialists</span>
            </div>
            <div className="p-2.5 rounded-lg border border-border/80 bg-card/60 backdrop-blur-xs flex items-center justify-center gap-2 text-xs">
              <Building2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-semibold text-foreground">Top JCI Hospitals</span>
            </div>
            <div className="p-2.5 rounded-lg border border-border/80 bg-card/60 backdrop-blur-xs flex items-center justify-center gap-2 text-xs">
              <Clock className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="font-semibold text-foreground">48h Doctor Opinion</span>
            </div>
            <div className="p-2.5 rounded-lg border border-border/80 bg-card/60 backdrop-blur-xs flex items-center justify-center gap-2 text-xs">
              <Headphones className="h-4 w-4 text-sky-500 shrink-0" />
              <span className="font-semibold text-foreground">Zero Agency Fee</span>
            </div>
          </div>

          {/* Quick Search Input with Clear Button */}
          <div className="pt-2 max-w-2xl mx-auto">
            <div className="relative group">
              <Search className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search surgeon by name, surgical specialty, hospital, or city..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full h-12 pl-11 pr-10 text-xs sm:text-sm rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none placeholder:text-muted-foreground/80 shadow-sm transition-all"
                aria-label="Search doctors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Specialty Filter Pills (Wrapped in Container & Responsive) */}
      <section className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40 transition-colors">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth">
            {SPECIALTY_GROUPS.map((group) => {
              const isSelected = selectedSpeciality === group.id
              const count =
                group.id === 'all'
                  ? doctors.length
                  : doctors.filter((d) => {
                      const spec = (d.speciality || '').toLowerCase()
                      return group.keywords.some((kw) => spec.includes(kw))
                    }).length

              const iconPath = group.id === 'all' ? null : getSpecialtyIconPath(group.label)
              return (
                <button
                  key={group.id}
                  onClick={() => onSelectSpeciality(group.id)}
                  className={cn(
                    'relative min-h-[44px] px-4 py-2 rounded-full text-xs font-medium tracking-normal whitespace-nowrap border transition-all duration-150 active:scale-[0.97] cursor-pointer flex items-center gap-2 shrink-0',
                    isSelected
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-sm'
                      : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80'
                  )}
                  aria-pressed={isSelected}
                >
                  {iconPath && (
                    <img src={iconPath} alt="" className="h-4 w-4 object-contain shrink-0" />
                  )}
                  <span>{group.shortLabel}</span>
                  <span
                    className={cn(
                      'px-1.5 py-0.2 rounded-full text-[10px] font-mono',
                      isSelected ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Secondary Filter & Display Bar (Location, Experience, Sort, View Mode) */}
      <section className="bg-background border-b border-border/80 py-3 transition-colors">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Filter Selectors */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* City/Hub Selector */}
              <div className="relative inline-flex items-center">
                <MapPin className="h-3.5 w-3.5 absolute left-3 pointer-events-none text-muted-foreground" />
                <select
                  value={selectedCity}
                  onChange={(e) => onSelectCity(e.target.value)}
                  className="h-11 sm:h-10 pl-8 pr-8 text-xs font-medium rounded-[6px] bg-card border border-border hover:border-primary/50 focus:border-primary focus:outline-none cursor-pointer appearance-none text-foreground shadow-2xs"
                  aria-label="Filter by City or Medical Hub"
                >
                  {CITY_HUBS.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience Tier Selector */}
              <div className="relative inline-flex items-center">
                <Clock className="h-3.5 w-3.5 absolute left-3 pointer-events-none text-muted-foreground" />
                <select
                  value={selectedExperience}
                  onChange={(e) => onSelectExperience(e.target.value)}
                  className="h-8.5 pl-8 pr-8 text-xs font-medium rounded-lg bg-card border border-border hover:border-primary/50 focus:border-primary focus:outline-none cursor-pointer appearance-none text-foreground shadow-2xs"
                  aria-label="Filter by Experience"
                >
                  {EXPERIENCE_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reset All Filters Button */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetAll}
                  className="h-8.5 px-3 rounded-lg border border-border bg-card hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 text-xs font-medium text-muted-foreground flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Reset all active filters"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Right: Results Count + Sort + View Mode */}
            <div className="flex items-center gap-3">
              {/* Results Count Indicator */}
              <span className="text-xs text-muted-foreground hidden md:inline-block">
                Showing <strong className="text-foreground">{totalFiltered}</strong> specialists
              </span>

              {/* Sort Selector */}
              <div className="relative inline-flex items-center">
                <ArrowUpDown className="h-3.5 w-3.5 absolute left-3 pointer-events-none text-muted-foreground" />
                <select
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value)}
                  className="h-8.5 pl-8 pr-8 text-xs font-medium rounded-lg bg-card border border-border hover:border-primary/50 focus:border-primary focus:outline-none cursor-pointer appearance-none text-foreground shadow-2xs"
                  aria-label="Sort doctors"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grid / List Toggle */}
              <div className="inline-flex p-0.5 rounded-lg border border-border bg-card">
                <button
                  type="button"
                  onClick={() => onViewModeChange('grid')}
                  className={cn(
                    'h-7 w-7 rounded-md flex items-center justify-center transition-colors cursor-pointer',
                    viewMode === 'grid'
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                  title="Grid View"
                  aria-label="Grid View"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange('list')}
                  className={cn(
                    'h-7 w-7 rounded-md flex items-center justify-center transition-colors cursor-pointer',
                    viewMode === 'list'
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                  title="List View"
                  aria-label="List View"
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
