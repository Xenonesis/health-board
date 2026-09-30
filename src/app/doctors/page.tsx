'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Stethoscope, RefreshCw } from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { DoctorFilterBar } from '@/components/doctors/doctor-filter-bar'
import { DoctorDirectoryCard } from '@/components/doctors/doctor-directory-card'
import type { Doctor } from '@/lib/types'

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedSpeciality, setSelectedSpeciality] = useState('All')

  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => r.json())
      .then((data) => {
        setDoctors(data.doctors || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.hospital.toLowerCase().includes(search.toLowerCase()) ||
      d.speciality.toLowerCase().includes(search.toLowerCase())
    const matchesSpec =
      selectedSpeciality === 'All' ||
      d.speciality.toLowerCase().includes(selectedSpeciality.toLowerCase())
    return matchesSearch && matchesSpec
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        <DoctorFilterBar search={search} onSearchChange={setSearch} selectedSpeciality={selectedSpeciality} onSelectSpeciality={setSelectedSpeciality} doctors={doctors} />
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {loading ? (
              <div className="py-20 text-center text-xs text-muted-foreground space-y-3">
                <RefreshCw className="h-7 w-7 animate-spin mx-auto text-primary" />
                <div className="font-mono uppercase tracking-wider text-[11px]">Loading specialist faculty from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border">
                <Stethoscope className="h-10 w-10 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium text-foreground">No doctors match your search criteria.</p>
                <p className="text-xs text-muted-foreground">Try selecting a different specialty or clearing your search keywords.</p>
                <button onClick={() => { setSearch(''); setSelectedSpeciality('All') }} className="h-9 px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer">
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {filtered.map((doc, index) => (
                    <DoctorDirectoryCard key={doc.id} doctor={doc} index={index} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
