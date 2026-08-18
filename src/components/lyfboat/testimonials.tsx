'use client'

import { useState, useCallback, useEffect } from 'react'
import { Quote, Star, ChevronLeft, ChevronRight, ShieldCheck, Heart } from 'lucide-react'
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
    setCurrent((c) => (c + 1) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % Math.max(1, testimonials.length))
  }, [testimonials.length])

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(next, 8000)
    return () => clearInterval(timer)
  }, [next, testimonials.length])

  return (
    <SectionWrapper
      id="testimonials"
      badge="VERIFIED PATIENT JOURNEYS"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />}
      title="Authentic Stories of Healing &amp; Trust"
      description="Read firsthand experiences from international patients who received life-changing clinical treatment in India through MediserveIndia."
      variant="white"
    >
      {loading ? (
        <div className="max-w-2xl mx-auto">
          <SkeletonCard count={1} variant="card" gridCols="grid-cols-1" />
        </div>
      ) : testimonials.length > 0 ? (
        <div className="max-w-3xl mx-auto relative">
          <div className="relative overflow-hidden">
            <Card className="p-8 sm:p-10 bg-card rounded-3xl border border-border shadow-warm-card relative">
              <Quote className="absolute top-6 right-8 h-12 w-12 text-secondary pointer-events-none" />

              {/* Rating + Verification */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonials[current]?.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800/40">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                  <span>Verified Medical Treatment</span>
                </div>
              </div>

              {/* Roman Pull Quote (No italic) */}
              <p className="text-foreground text-base sm:text-lg leading-relaxed mb-8">
                &ldquo;{testimonials[current]?.content}&rdquo;
              </p>

              {/* Patient and Hospital Provenance */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-border">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <img
                      src={testimonials[current]?.image}
                      alt={testimonials[current]?.patientName}
                      className="h-12 w-12 rounded-2xl object-cover ring-1 ring-border"
                    />
                    <span className="absolute -bottom-1 -right-1 text-sm">{testimonials[current]?.flag}</span>
                  </div>
                  <div>
                    <div className="font-bold text-sm text-foreground">
                      {testimonials[current]?.patientName}
                    </div>
                    <div className="text-xs text-muted-foreground">{testimonials[current]?.country}</div>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                    Procedure &amp; Hospital
                  </div>
                  <div className="font-semibold text-xs text-foreground">
                    {testimonials[current]?.treatment}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{testimonials[current]?.hospital}</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="rounded-full bg-card border-border hover:bg-secondary text-foreground shadow-subtle h-9 w-9"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="rounded-full bg-card border-border hover:bg-secondary text-foreground shadow-subtle h-9 w-9"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? 'w-6 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </SectionWrapper>
  )
}
