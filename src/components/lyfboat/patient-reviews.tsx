'use client'

import { useState, useEffect } from 'react'
import { MessageSquareText, Loader2 } from 'lucide-react'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { ReviewSidebar } from '@/components/lyfboat/review-sidebar'
import { ReviewForm } from '@/components/lyfboat/review-form'
import { ReviewCard } from '@/components/lyfboat/review-card'
import type { Review, ReviewSummary } from '@/lib/types'

export function PatientReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [summary, setSummary] = useState<ReviewSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [filterTreatment, setFilterTreatment] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [helpfulLoading, setHelpfulLoading] = useState<string | null>(null)

  const fetchReviews = async (treatment = 'All') => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (treatment !== 'All') params.set('treatment', treatment)
      const res = await fetch(`/api/reviews?${params}`)
      const data = await res.json()
      setReviews(data.reviews || [])
      setSummary(data.summary || null)
    } catch {
      setReviews([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews(filterTreatment)
  }, [filterTreatment])

  const handleHelpful = async (id: string) => {
    setHelpfulLoading(id)
    try {
      const res = await fetch(`/api/reviews?id=${id}`, { method: 'PATCH' })
      if (res.ok) {
        setReviews(prev => prev.map(r => r.id === id ? { ...r, helpful: r.helpful + 1 } : r))
      }
    } catch { /* ignore */ }
    setHelpfulLoading(null)
  }

  return (
    <SectionWrapper
      id="patient-reviews"
      badge="PATIENT REVIEWS"
      badgeIcon={<MessageSquareText className="h-3.5 w-3.5" />}
      title="Real Stories From Our Patients"
      description="Hear from patients who found quality care and affordable treatment through Lyfboat."
      variant="sky"
      decorated
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        <ReviewSidebar
          summary={summary}
          filterTreatment={filterTreatment}
          onFilterChange={setFilterTreatment}
          showForm={showForm}
          onToggleForm={() => setShowForm(!showForm)}
        />

        <div className="lg:col-span-2 space-y-6">
          {showForm && (
            <ReviewForm onSuccess={() => { setShowForm(false); fetchReviews(filterTreatment) }} />
          )}

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-6 animate-pulse rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="flex gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                    <div className="flex-1">
                      <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                      <div className="h-3 w-1/4 bg-slate-100 dark:bg-slate-800 rounded" />
                    </div>
                  </div>
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded mb-2" />
                  <div className="h-3 w-2/3 bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-16">
              <div className="h-16 w-16 rounded-2xl bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center mx-auto mb-4">
                <MessageSquareText className="h-8 w-8 text-sky-500" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">No reviews yet</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  helpfulLoading={helpfulLoading}
                  onHelpful={handleHelpful}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
