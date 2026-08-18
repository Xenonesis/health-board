'use client'

import { useState, useCallback, useEffect } from 'react'
import { Quote, Star, ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react'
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
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next, testimonials.length])

  return (
    <SectionWrapper
      id="testimonials"
      badge="PATIENT STORIES"
      badgeIcon={<Heart className="h-3.5 w-3.5" />}
      title="Stories of Healing & Trust"
      description="Real patients from over 100 countries who found clarity, expert care, and swift recovery in India."
      variant="white"
    >
      {loading ? (
        <div className="max-w-2xl mx-auto">
          <SkeletonCard count={1} variant="card" gridCols="grid-cols-1" />
        </div>
      ) : testimonials.length > 0 ? (
        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden">
            <Card className="p-8 lg:p-12 bg-[#FFFFFF] dark:bg-[#1F1B16] rounded-3xl border border-[#EFECE6] dark:border-white/10 shadow-warm-card relative">
              <Quote className="absolute top-6 right-8 h-14 w-14 text-[#F2EFE9] dark:text-white/5 pointer-events-none" />

              <div className="flex items-start gap-1 mb-5">
                {Array.from({ length: testimonials[current]?.rating || 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-[#1E1A14] dark:text-[#F4F0E8] text-base lg:text-xl leading-relaxed mb-8 font-serif italic">
                &ldquo;{testimonials[current]?.content}&rdquo;
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-[#EFECE6] dark:border-white/10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonials[current]?.image}
                      alt={testimonials[current]?.patientName}
                      className="h-14 w-14 rounded-2xl object-cover ring-2 ring-[#EFECE6] dark:ring-white/10"
                    />
                    <span className="absolute -bottom-1 -right-1 text-base">{testimonials[current]?.flag}</span>
                  </div>
                  <div>
                    <div className="font-bold text-sm text-[#1E1A14] dark:text-[#F4F0E8]">
                      {testimonials[current]?.patientName}
                    </div>
                    <div className="text-xs text-[#6E675F] dark:text-[#A69E94]">{testimonials[current]?.country}</div>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#E85D42]">
                    Procedure &amp; Center
                  </div>
                  <div className="font-semibold text-xs text-[#1E1A14] dark:text-[#F4F0E8]">
                    {testimonials[current]?.treatment}
                  </div>
                  <div className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">{testimonials[current]?.hospital}</div>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={prev}
                className="rounded-full bg-white dark:bg-white/5 border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] shadow-subtle"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={next}
                className="rounded-full bg-white dark:bg-white/5 border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] shadow-subtle"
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
                    i === current ? 'w-8 bg-[#E85D42]' : 'w-2 bg-[#D8D2C7] dark:bg-white/20 hover:bg-[#A69E94]'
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
