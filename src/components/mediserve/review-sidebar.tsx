'use client'

import { Star, Filter } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ReviewSummary } from '@/lib/types'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'

const TREATMENTS = ['All', 'Knee Replacement', 'Heart Bypass', 'Cancer Treatment', 'Liver Transplant', 'Hair Transplant', 'Dental Implants', 'Bariatric Surgery', 'Spine Surgery', 'IVF Treatment']

interface ReviewSidebarProps {
  summary: ReviewSummary | null
  filterTreatment: string
  onFilterChange: (treatment: string) => void
  showForm: boolean
  onToggleForm: () => void
}

export function ReviewSidebar({ summary, filterTreatment, onFilterChange, showForm, onToggleForm }: ReviewSidebarProps) {
  return (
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
            <p className="text-xs text-slate-500 dark:text-slate-400">{summary.total.toLocaleString()} reviews</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{PATIENT_FEEDBACK_NOTE}</p>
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
              onClick={onToggleForm}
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
              onClick={() => onFilterChange(t)}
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
  )
}
