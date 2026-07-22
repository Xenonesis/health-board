'use client'

import { Star, ThumbsUp, Loader2, CheckCircle2, MessageSquareText } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Review } from '@/lib/types'

interface ReviewCardProps {
  review: Review
  helpfulLoading: string | null
  onHelpful: (id: string) => void
}

export function ReviewCard({ review, helpfulLoading, onHelpful }: ReviewCardProps) {
  return (
    <Card className="p-5 lg:p-6 border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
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
          onClick={() => onHelpful(review.id)}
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
  )
}
