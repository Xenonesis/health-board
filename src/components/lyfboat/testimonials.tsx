'use client'

import React, { useState, useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'
import { Testimonial2, type Testimonial } from '@/components/ui/testimonial-section-2'

interface DbTestimonial {
  id: string
  patientName: string
  country: string
  flag: string
  treatment: string
  hospital: string
  image: string
  rating: number
  content: string
}

export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch('/api/testimonials')
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.testimonials && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          const mapped: Testimonial[] = data.testimonials.map((t: DbTestimonial) => ({
            id: t.id,
            name: t.patientName,
            role: t.country,
            country: t.country,
            flag: t.flag,
            treatment: t.treatment,
            hospital: t.hospital,
            rating: t.rating,
            image: t.image,
            quote: t.content,
          }))
          setItems(mapped)
        }
        setLoading(false)
      })
      .catch((err) => {
        console.warn('Failed to load testimonials from database:', err)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (items.length === 0 && !loading) {
    return null
  }

  return (
    <div id="testimonials" className="border-t border-border/40">
      <Testimonial2
        items={items}
        badge={
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>VERIFIED PATIENT STORIES</span>
          </div>
        }
        title="Real Stories From Our Patients"
        description="Hear from patients who found quality care and affordable treatment through MediserveIndia."
      />
    </div>
  )
}

export default Testimonials
