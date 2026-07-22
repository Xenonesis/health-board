'use client'

import { useState, useCallback, useEffect } from 'react'
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { SkeletonCard } from '@/components/lyfboat/skeleton-card'
import { useApi } from '@/lib/hooks/use-api'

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
  const { data, loading } = useApi<{ testimonials: Testimonial[] }>('/api/testimonials')
  const testimonials = data?.testimonials ?? []
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + testimonials.length) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next, testimonials.length])

  return (
    <SectionWrapper
      id="testimonials"
      badge="VERIFIED LYFBOAT PATIENT TESTIMONIALS"
      badgeIcon={<Heart className="h-3.5 w-3.5" />}
      title="Stories of Hope & Healing"
      description="Real patients, real journeys. Read how Lyfboat helped patients from around the world get the best treatment."
      variant="sky"
    >
      {loading ? (
        <div className="max-w-2xl mx-auto">
          <SkeletonCard count={1} variant="card" gridCols="grid-cols-1" />
        </div>
      ) : testimonials.length > 0 ? (
        <div className="max-w-4xl mx-auto relative">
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

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={prev} className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" onClick={next} className="rounded-full border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700">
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

      <div className="mt-12 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium">Patients from over 100 countries trust Lyfboat</p>
        <div className="flex flex-wrap justify-center gap-3">
          {['🇧🇩', '🇪🇹', '🇰🇪', '🇳🇬', '🇸🇩', '🇹🇿', '🇬🇧', '🇺🇬', '🇺🇿', '🇿🇲'].map((flag, i) => (
            <div key={i} className="h-12 w-12 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center text-2xl hover:scale-110 transition-transform cursor-pointer">
              {flag}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
