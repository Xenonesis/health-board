'use client'

import { useState, useEffect } from 'react'
import { Star, ThumbsUp, MessageSquareText, Send, Loader2, CheckCircle2, AlertCircle, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface Review {
  id: string
  patientName: string
  country: string
  treatment: string
  hospital: string
  rating: number
  title: string
  content: string
  helpful: number
  verified: boolean
  createdAt: string
}

interface ReviewSummary {
  total: number
  avgRating: number
  distribution: { stars: number; count: number; pct: number }[]
}

interface ReviewForm {
  patientName: string
  country: string
  treatment: string
  hospital: string
  rating: number
  title: string
  content: string
}

const initialForm: ReviewForm = {
  patientName: '',
  country: '',
  treatment: '',
  hospital: '',
  rating: 5,
  title: '',
  content: '',
}

const TREATMENTS = ['All', 'Knee Replacement', 'Heart Bypass', 'Cancer Treatment', 'Liver Transplant', 'Hair Transplant', 'Dental Implants', 'Bariatric Surgery', 'Spine Surgery', 'IVF Treatment']

export function PatientReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [summary, setSummary] = useState<ReviewSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [filterTreatment, setFilterTreatment] = useState('All')
  const [form, setForm] = useState<ReviewForm>(initialForm)
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.patientName || !form.country || !form.title || !form.content) return
    setFormStatus('loading')
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormStatus('success')
        setForm(initialForm)
        setTimeout(() => { setFormStatus('idle'); setShowForm(false) }, 3000)
        fetchReviews(filterTreatment)
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <section id="patient-reviews" className="py-16 lg:py-24 bg-gradient-to-b from-white to-sky-50/30 dark:from-slate-900 dark:to-slate-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-100/30 dark:bg-sky-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-100/20 dark:bg-cyan-900/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <MessageSquareText className="h-3.5 w-3.5" />
            PATIENT REVIEWS
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Real Stories From Our Patients
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Hear from patients who found quality care and affordable treatment through Lyfboat.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Left sidebar — Summary + Form toggle */}
          <div className="lg:col-span-1 space-y-6">
            {/* Summary card */}
            {summary && (
              <Card className="p-6 border-slate-100 dark:border-slate-800 shadow-sm sticky top-24">
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-slate-900 dark:text-white">{summary.avgRating.toFixed(1)}</div>
                  <div className="flex justify-center gap-0.5 my-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn('h-4 w-4', i < Math.round(summary.avgRating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700')} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{summary.total.toLocaleString()} verified reviews</p>
                </div>

                {/* Distribution bars */}
                <div className="space-y-1.5">
                  {summary.distribution.map((d) => (
                    <div key={d.stars} className="flex items-center gap-2 text-xs">
                      <span className="w-8 text-slate-500 dark:text-slate-400 text-right">{d.stars}★</span>
                      <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${d.pct}%` }} />
                      </div>
                      <span className="w-8 text-slate-400 dark:text-slate-500">{d.pct}%</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Button
                    onClick={() => setShowForm(!showForm)}
                    variant={showForm ? 'outline' : 'default'}
                    className={cn(
                      'w-full',
                      showForm ? '' : 'bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white'
                    )}
                  >
                    {showForm ? 'Close Form' : 'Write a Review'}
                  </Button>
                </div>
              </Card>
            )}

            {/* Filter */}
            <Card className="p-4 border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                FILTER BY TREATMENT
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TREATMENTS.map(t => (
                  <button
                    key={t}
                    onClick={() => setFilterTreatment(t)}
                    className={cn(
                      'text-xs px-2.5 py-1 rounded-full transition-colors',
                      filterTreatment === t
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-950/40'
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Right column — Reviews + Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Submission form */}
            {showForm && (
              <Card className="p-6 border-sky-200 dark:border-sky-900 shadow-md bg-gradient-to-br from-sky-50/50 to-white dark:from-sky-950/20 dark:to-slate-900">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <MessageSquareText className="h-4 w-4 text-sky-500" />
                  Share Your Experience
                </h3>

                {formStatus === 'success' ? (
                  <div className="text-center py-8">
                    <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Review Submitted!</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Thank you! It will appear after verification.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Your Name *</label>
                        <Input
                          value={form.patientName}
                          onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
                          placeholder="John Doe"
                          className="h-10"
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Country *</label>
                        <Input
                          value={form.country}
                          onChange={e => setForm(f => ({ ...f, country: e.target.value }))}
                          placeholder="United States"
                          className="h-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Treatment</label>
                        <Input
                          value={form.treatment}
                          onChange={e => setForm(f => ({ ...f, treatment: e.target.value }))}
                          placeholder="Knee Replacement"
                          className="h-10"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Hospital</label>
                        <Input
                          value={form.hospital}
                          onChange={e => setForm(f => ({ ...f, hospital: e.target.value }))}
                          placeholder="Hospital name"
                          className="h-10"
                        />
                      </div>
                    </div>

                    {/* Star rating */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Rating *</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setForm(f => ({ ...f, rating: star }))}
                            className="transition-transform hover:scale-110"
                          >
                            <Star className={cn('h-7 w-7', star <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600')} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Review Title *</label>
                      <Input
                        value={form.title}
                        onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                        placeholder="Great experience at..."
                        className="h-10"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Your Review *</label>
                      <Textarea
                        value={form.content}
                        onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                        placeholder="Share your experience with the hospital and treatment..."
                        rows={4}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white"
                      disabled={formStatus === 'loading'}
                    >
                      {formStatus === 'loading' ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
                      ) : (
                        <><Send className="mr-2 h-4 w-4" /> Submit Review</>
                      )}
                    </Button>

                    {formStatus === 'error' && (
                      <div className="flex items-center gap-2 text-red-500 text-xs p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        Failed to submit. Please check your input and try again.
                      </div>
                    )}
                  </form>
                )}
              </Card>
            )}

            {/* Reviews list */}
            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="p-6 animate-pulse border-slate-100 dark:border-slate-800">
                    <div className="flex gap-3 mb-3">
                      <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                      <div className="flex-1">
                        <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                        <div className="h-3 w-1/4 bg-slate-100 dark:bg-slate-800 rounded" />
                      </div>
                    </div>
                    <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded mb-2" />
                    <div className="h-3 w-2/3 bg-slate-100 dark:bg-slate-800 rounded" />
                  </Card>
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
                  <Card key={review.id} className="p-5 lg:p-6 border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {review.patientName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-slate-900 dark:text-white">{review.patientName}</span>
                            {review.verified && (
                              <Badge variant="outline" className="text-[10px] border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30">
                                <CheckCircle2 className="h-3 w-3 mr-0.5" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {review.country} · {review.treatment || 'General'}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-0.5 shrink-0">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={cn('h-3.5 w-3.5', i < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700')} />
                        ))}
                      </div>
                    </div>

                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-100 mb-1.5">{review.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{review.content}</p>

                    <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-50 dark:border-slate-800">
                      <span>{new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      <button
                        onClick={() => handleHelpful(review.id)}
                        disabled={helpfulLoading === review.id}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:text-sky-600 dark:hover:text-sky-400 transition-colors disabled:opacity-50"
                      >
                        {helpfulLoading === review.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <ThumbsUp className="h-3.5 w-3.5" />
                        )}
                        <span>Helpful ({review.helpful})</span>
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
