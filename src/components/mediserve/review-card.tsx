'use client'

import { Star, ThumbsUp, Loader2, CheckCircle2 } from 'lucide-react'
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
    <Card className="p-6 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card hover:shadow-coral/10 transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] font-bold text-sm shrink-0 flex items-center justify-center shadow-subtle font-mono">
            {review.patientName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-[#1E1A14] dark:text-[#F4F0E8]">{review.patientName}</span>
              {review.verified && (
                <Badge variant="outline" className="text-[10px] font-mono border-[#2D5A43]/30 text-[#2D5A43] dark:text-[#366A50] bg-[#2D5A43]/10">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Verified Patient
                </Badge>
              )}
            </div>
            <div className="text-xs text-[#6E675F] dark:text-[#A69E94] font-mono mt-0.5">
              {review.country} · {review.treatment || 'General Inquiry'}
            </div>
          </div>
        </div>
        <div className="flex gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn('h-4 w-4', i < review.rating ? 'fill-[#E85D42] text-[#E85D42]' : 'fill-[#EFECE6] text-[#EFECE6] dark:fill-white/10 dark:text-white/10')} />
          ))}
        </div>
      </div>

      <h4 className="font-bold text-sm text-[#1E1A14] dark:text-[#F4F0E8] mb-1.5">{review.title}</h4>
      <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] leading-relaxed mb-4">{review.content}</p>

      <div className="flex items-center justify-between text-xs text-[#6E675F] dark:text-[#A69E94] pt-3 border-t border-[#EFECE6] dark:border-white/5 font-mono">
        <span>{new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
        <button
          onClick={() => onHelpful(review.id)}
          disabled={helpfulLoading === review.id}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F4] dark:bg-white/5 hover:bg-[#FFF5F2] hover:text-[#E85D42] border border-[#EFECE6] dark:border-white/10 transition-colors disabled:opacity-50 text-xs font-semibold"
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
