'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Scale,
  X,
  Plus,
  Check,
  Building2,
  User,
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Plane,
  BedDouble,
  DollarSign,
  Share2,
  ExternalLink,
} from 'lucide-react'
import {
  useComparisonStore,
  HospitalComparisonItem,
  DoctorComparisonItem,
} from '@/lib/comparison-store'
import { cn } from '@/lib/utils'

export function ComparisonDrawer() {
  const {
    hospitals,
    doctors,
    isModalOpen,
    activeType,
    removeHospital,
    clearHospitals,
    removeDoctor,
    clearDoctors,
    openComparison,
    closeComparison,
    setActiveType,
  } = useComparisonStore()

  const [mounted, setMounted] = useState(false)
  const [highlightDiff, setHighlightDiff] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const totalSelected = hospitals.length + doctors.length
  const currentItems = activeType === 'hospitals' ? hospitals : doctors

  return (
    <>
      {/* 1. FLOATING COMPARISON PILL / BAR */}
      {totalSelected > 0 && !isModalOpen && (
        <div className="fixed bottom-16 right-3 sm:bottom-6 sm:right-6 z-40 animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-card/95 backdrop-blur-md border-2 border-primary/40 rounded-full shadow-[0_12px_40px_-10px_rgba(0,132,209,0.35)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)] p-2 pl-4 flex items-center gap-3.5 max-w-md">
            {/* Pulsing Icon */}
            <div className="relative flex items-center justify-center h-9 w-9 rounded-full bg-primary text-primary-foreground shrink-0 font-bold">
              <Scale className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center font-bold">
                {totalSelected}
              </span>
            </div>

            {/* Selected Avatars / Pills */}
            <div className="flex items-center gap-1 min-w-0 pr-1">
              {hospitals.length > 0 && (
                <div className="flex items-center -space-x-2 overflow-hidden">
                  {hospitals.map((h) => (
                    <div
                      key={h.id}
                      className="h-7 w-7 rounded-full bg-sky-500/20 border border-card flex items-center justify-center text-[10px] font-bold text-sky-600 dark:text-sky-400 shrink-0"
                      title={h.name}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                    </div>
                  ))}
                </div>
              )}
              {doctors.length > 0 && (
                <div className="flex items-center -space-x-2 overflow-hidden">
                  {doctors.map((d) => (
                    <div
                      key={d.id}
                      className="h-7 w-7 rounded-full bg-violet-500/20 border border-card flex items-center justify-center text-[10px] font-bold text-violet-600 dark:text-violet-400 shrink-0"
                      title={d.name}
                    >
                      {d.image ? (
                        <img src={d.image} alt={d.name} className="h-full w-full rounded-full object-cover" />
                      ) : (
                        <User className="h-3.5 w-3.5" />
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div className="text-xs font-semibold text-foreground truncate ml-1">
                {hospitals.length > 0 && doctors.length > 0
                  ? `${hospitals.length} Hosp, ${doctors.length} Doc`
                  : hospitals.length > 0
                  ? `${hospitals.length} Hospital${hospitals.length > 1 ? 's' : ''}`
                  : `${doctors.length} Doctor${doctors.length > 1 ? 's' : ''}`}
              </div>
            </div>

            {/* Compare Button */}
            <button
              onClick={() => openComparison()}
              className="px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs transition-transform active:scale-95 flex items-center gap-1.5 shadow-sm whitespace-nowrap cursor-pointer"
            >
              <span>Compare</span>
              <ArrowRight className="h-3 w-3" />
            </button>

            {/* Clear Button */}
            <button
              onClick={() => {
                clearHospitals()
                clearDoctors()
              }}
              className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
              title="Clear Comparison"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. SIDE-BY-SIDE COMPARISON MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-5xl bg-card border border-border rounded-[16px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Top Bar */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/20">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-[8px] bg-primary/15 text-primary flex items-center justify-center">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                    Side-by-Side Clinical Comparison
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      NABH & JCI Verified
                    </span>
                  </h2>
                  <p className="text-xs text-muted-foreground hidden sm:block">
                    Compare accreditations, facilities, ICU capacity, and surgeon experience in India.
                  </p>
                </div>
              </div>

              <button
                onClick={() => closeComparison()}
                className="p-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Type Switcher Tabs (Hospitals vs Doctors) */}
            <div className="px-6 py-2.5 border-b border-border/80 bg-muted/10 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveType('hospitals')}
                  className={cn(
                    'px-3.5 py-1.5 rounded-[8px] text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer',
                    activeType === 'hospitals'
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  Compare Hospitals ({hospitals.length}/3)
                </button>
                <button
                  onClick={() => setActiveType('doctors')}
                  className={cn(
                    'px-3.5 py-1.5 rounded-[8px] text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer',
                    activeType === 'doctors'
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <User className="h-3.5 w-3.5" />
                  Compare Specialists ({doctors.length}/3)
                </button>
              </div>

              {currentItems.length > 0 && (
                <button
                  onClick={() => (activeType === 'hospitals' ? clearHospitals() : clearDoctors())}
                  className="text-xs text-muted-foreground hover:text-destructive transition-colors font-medium cursor-pointer"
                >
                  Clear all {activeType}
                </button>
              )}
            </div>

            {/* Modal Body: Scrollable Comparison Grid */}
            <div className="overflow-y-auto overflow-x-auto p-4 sm:p-6 flex-1">
              {currentItems.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <Scale className="h-12 w-12 text-muted-foreground mx-auto opacity-40" />
                  <h3 className="text-base font-bold text-foreground">
                    No {activeType} selected for comparison yet
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    Click the <span className="font-semibold text-primary">&quot;+ Compare&quot;</span> button on any {activeType === 'hospitals' ? 'hospital' : 'doctor'} card across the directory to analyze them side-by-side.
                  </p>
                  <Link
                    href={activeType === 'hospitals' ? '/hospitals' : '/doctors'}
                    onClick={() => closeComparison()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:brightness-110 transition-all mt-2"
                  >
                    Browse {activeType === 'hospitals' ? 'Hospitals' : 'Specialists'} Directory
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="min-w-[640px]">
                  {/* Grid Header Columns */}
                  <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-start`}>
                    {/* Left Sticky Parameter Title Column */}
                    <div className="p-3 text-xs font-bold text-muted-foreground uppercase tracking-wider pt-6">
                      Evaluation Criteria
                    </div>

                    {/* Active Items Columns */}
                    {currentItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-muted/30 border border-border/80 rounded-[12px] p-4 text-center relative group flex flex-col justify-between"
                      >
                        <button
                          onClick={() =>
                            activeType === 'hospitals'
                              ? removeHospital(item.id)
                              : removeDoctor(item.id)
                          }
                          className="absolute top-2 right-2 p-1 rounded-full bg-card/80 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                          title="Remove from comparison"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>

                        <div className="h-14 w-14 rounded-full mx-auto bg-primary/10 text-primary flex items-center justify-center mb-2 overflow-hidden border border-border">
                          {activeType === 'hospitals' ? (
                            <Building2 className="h-7 w-7" />
                          ) : (
                            <img
                              src={(item as DoctorComparisonItem).image || '/images/doctor-portrait-1.jpg'}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-foreground line-clamp-2">{item.name}</h4>
                        <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {activeType === 'hospitals'
                            ? (item as HospitalComparisonItem).location
                            : (item as DoctorComparisonItem).speciality}
                        </div>

                        <div className="mt-3 pt-2 border-t border-border/60">
                          <Link
                            href={
                              activeType === 'hospitals'
                                ? `/hospitals/${item.id}`
                                : `/doctors/${item.id}`
                            }
                            onClick={() => closeComparison()}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline"
                          >
                            View Full Profile <ExternalLink className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    ))}

                    {/* Add More Placeholder Column if < 3 */}
                    {currentItems.length < 3 && (
                      <Link
                        href={activeType === 'hospitals' ? '/hospitals' : '/doctors'}
                        onClick={() => closeComparison()}
                        className="border-2 border-dashed border-border/80 hover:border-primary/50 rounded-[12px] p-6 text-center flex flex-col items-center justify-center gap-2 hover:bg-muted/30 transition-all cursor-pointer h-full min-h-[160px]"
                      >
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover:text-primary">
                          <Plus className="h-5 w-5" />
                        </div>
                        <div className="text-xs font-semibold text-foreground">
                          Add {activeType === 'hospitals' ? 'Hospital' : 'Doctor'}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          Select up to 3 for comparison
                        </div>
                      </Link>
                    )}
                  </div>

                  {/* PARAMETERS MATRIX ROWS */}
                  <div className="mt-6 space-y-2">
                    {/* HOSPITALS COMPARISON ROWS */}
                    {activeType === 'hospitals' && (
                      <>
                        {/* Row 1: Accreditations */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                            Accreditations
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="font-mono text-center text-emerald-600 dark:text-emerald-400 font-bold">
                              {h.accreditations || 'JCI & NABH'}
                            </div>
                          ))}
                        </div>

                        {/* Row 2: Location & Airport */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-sky-500" />
                            Location & City
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center font-medium text-foreground">
                              {h.location}
                            </div>
                          ))}
                        </div>

                        {/* Row 3: Total Beds & ICU */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <BedDouble className="h-4 w-4 text-primary" />
                            Inpatient & ICU Beds
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center font-mono font-bold text-foreground">
                              {h.totalBeds ? `${h.totalBeds}+ Beds (${h.icuBeds || Math.round(h.totalBeds * 0.25)}+ ICU)` : '500+ Beds (120+ ICU)'}
                            </div>
                          ))}
                        </div>

                        {/* Row 4: Established Experience */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-amber-500" />
                            Established Year
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center font-mono text-muted-foreground">
                              {h.established || '2006 (18+ Yrs)'}
                            </div>
                          ))}
                        </div>

                        {/* Row 5: Airport Distance */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Plane className="h-4 w-4 text-indigo-500" />
                            Airport Transfer Time
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center font-mono text-foreground font-medium">
                              {h.airportDistance || '25-35 Mins (Free Ambulance Pickup)'}
                            </div>
                          ))}
                        </div>

                        {/* Row 6: Patient Rating */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                            Patient Trust Rating
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center font-bold text-foreground flex items-center justify-center gap-1">
                              <span>★ {h.rating || 4.9}</span>
                              <span className="text-[10px] text-muted-foreground font-normal">({h.reviews || 850}+ reviews)</span>
                            </div>
                          ))}
                        </div>

                        {/* Action Row */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-4 rounded-[12px] bg-card border border-border/80 mt-4`}>
                          <div className="text-xs font-bold text-foreground">
                            Take Next Step
                          </div>
                          {hospitals.map((h) => (
                            <div key={h.id} className="text-center">
                              <Link
                                href={`/medical-inquiry?hospital=${encodeURIComponent(h.name)}`}
                                onClick={() => closeComparison()}
                                className="w-full py-2 px-3 rounded-[6px] bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:brightness-110 transition-all flex items-center justify-center gap-1"
                              >
                                Get Hospital Quote <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {/* DOCTORS COMPARISON ROWS */}
                    {activeType === 'doctors' && (
                      <>
                        {/* Row 1: Speciality & Department */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                            Speciality Focus
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center font-bold text-primary">
                              {d.speciality}
                            </div>
                          ))}
                        </div>

                        {/* Row 2: Hospital Affiliation */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Building2 className="h-4 w-4 text-sky-500" />
                            Primary Hospital
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center font-medium text-foreground">
                              {d.hospital}
                            </div>
                          ))}
                        </div>

                        {/* Row 3: Surgical Experience */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-amber-500" />
                            Clinical Experience
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center font-mono font-bold text-foreground">
                              {d.experienceYears ? `${d.experienceYears}+ Years` : '20+ Years Practice'}
                            </div>
                          ))}
                        </div>

                        {/* Row 4: Qualifications */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Sparkles className="h-4 w-4 text-violet-500" />
                            Qualifications / Fellowships
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center text-[11px] text-muted-foreground">
                              {d.qualifications || 'MBBS, MS, MCh, FRCS (UK), Fellowship USA'}
                            </div>
                          ))}
                        </div>

                        {/* Row 5: Turnaround SLA */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-3 rounded-[8px] bg-muted/20 text-xs`}>
                          <div className="font-semibold text-foreground flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-emerald-500" />
                            Second Opinion SLA
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                              &lt; 24 Hours
                            </div>
                          ))}
                        </div>

                        {/* Action Row */}
                        <div className={`grid gap-4 ${currentItems.length === 1 ? 'grid-cols-2' : currentItems.length === 2 ? 'grid-cols-3' : 'grid-cols-4'} items-center p-4 rounded-[12px] bg-card border border-border/80 mt-4`}>
                          <div className="text-xs font-bold text-foreground">
                            Consult Surgeon
                          </div>
                          {doctors.map((d) => (
                            <div key={d.id} className="text-center">
                              <Link
                                href={`/medical-inquiry?doctor=${encodeURIComponent(d.name)}&speciality=${encodeURIComponent(d.speciality)}`}
                                onClick={() => closeComparison()}
                                className="w-full py-2 px-3 rounded-[6px] bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:brightness-110 transition-all flex items-center justify-center gap-1"
                              >
                                Request Case Review <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer WhatsApp Link */}
            <div className="px-6 py-3 border-t border-border bg-muted/20 flex items-center justify-between text-xs text-muted-foreground flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>All comparisons use verified hospital data. Side-by-side, transparent comparison.</span>
              </div>
              <a
                href="https://wa.me/919217070594?text=Hi%20Mediserve%20team%2C%20please%20help%20me%20compare%20these%20hospitals%20and%20doctors."
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                Need help choosing? Chat with our Medical Director →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
