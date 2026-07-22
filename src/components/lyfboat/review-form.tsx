'use client'

import { useState } from 'react'
import {
  Star, MessageSquareText, Send, Loader2, CheckCircle2, AlertCircle,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import type { ReviewFormData } from '@/lib/types'

const initialForm: ReviewFormData = {
  patientName: '',
  country: '',
  treatment: '',
  hospital: '',
  rating: 5,
  title: '',
  content: '',
}

interface ReviewFormProps {
  onSuccess: () => void
}

export function ReviewForm({ onSuccess }: ReviewFormProps) {
  const [form, setForm] = useState<ReviewFormData>(initialForm)
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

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
        setTimeout(() => { setFormStatus('idle'); onSuccess() }, 3000)
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  if (formStatus === 'success') {
    return (
      <Card className="p-6 border-sky-200 dark:border-sky-900 shadow-md bg-gradient-to-br from-sky-50/50 to-white dark:from-sky-950/20 dark:to-slate-900">
        <div className="text-center py-8">
          <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="h-7 w-7 text-emerald-600" />
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white mb-1">Review Submitted!</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">Thank you! It will appear after verification.</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 border-sky-200 dark:border-sky-900 shadow-md bg-gradient-to-br from-sky-50/50 to-white dark:from-sky-950/20 dark:to-slate-900">
      <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        <MessageSquareText className="h-4 w-4 text-sky-500" />
        Share Your Experience
      </h3>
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
    </Card>
  )
}
