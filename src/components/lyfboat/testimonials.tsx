'use client'

import { useState, useEffect, useCallback } from 'react'
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Testimonial {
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
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/testimonials')
      .then(r => r.json())
      .then(data => {
        setTestimonials(data.testimonials || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + testimonials.length) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  // Auto-advance
  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next, testimonials.length])

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-gradient-to-b from-sky-50/50 dark:from-slate-950 to-white dark:to-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Heart className="h-3.5 w-3.5" />
            VERIFIED LYFBOAT PATIENT TESTIMONIALS
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Stories of Hope & Healing
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Real patients, real journeys. Read how Lyfboat helped patients from around the world get the best treatment.
          </p>
        </div>

        {/* Carousel */}
        {loading ? (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 animate-pulse">
              <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-4" />
              <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded mb-2" />
              <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-800 rounded mb-6" />
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-32 bg-slate-100 dark:bg-slate-800 rounded" />
              </div>
            </Card>
          </div>
        ) : testimonials.length > 0 ? (
          <div className="max-w-4xl mx-auto relative">
            {/* Main card */}
            <div className="relative overflow-hidden">
              <Quote className="absolute top-4 right-4 h-16 w-16 text-sky-100" />
              <Card className="p-6 lg:p-10 border-slate-100 dark:border-slate-800 shadow-lg relative">
                <div className="flex items-start gap-1 mb-4">
                  {Array.from({ length: testimonials[current]?.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-200 text-base lg:text-lg leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current]?.content}&rdquo;
                </p>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={testimonials[current]?.image}
                        alt={testimonials[current]?.patientName}
                        className="h-14 w-14 rounded-full object-cover ring-2 ring-sky-100 dark:ring-slate-800"
                      />
                      <span className="absolute -bottom-1 -right-1 text-lg">{testimonials[current]?.flag}</span>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{testimonials[current]?.patientName}</div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">{testimonials[current]?.country}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide">Treatment</div>
                    <div className="font-semibold text-sky-600 dark:text-sky-400">{testimonials[current]?.treatment}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{testimonials[current]?.hospital}</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prev}
                  className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={next}
                  className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === current ? 'w-8 bg-sky-500' : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Patient origin flags */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium">Patients from over 100 countries trust Lyfboat</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['🇧🇩', '🇪🇹', '🇰🇪', '🇳🇬', '🇸🇩', '🇹🇿', '🇬🇧', '🇺🇬', '🇺🇿', '🇿🇲'].map((flag, i) => (
              <div
                key={i}
                className="h-12 w-12 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center text-2xl hover:scale-110 transition-transform cursor-pointer"
              >
                {flag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
