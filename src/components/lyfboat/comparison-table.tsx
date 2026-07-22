'use client'

import { X, GitCompareArrows, MapPin, Plus, BadgeCheck, ArrowRight, Star, Building2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCompareStore } from '@/lib/compare-store'
import { useQuoteStore } from '@/lib/quote-store'
import { cn } from '@/lib/utils'

function getScore(h: { rating: number; reviews: number; accredited: boolean }): number {
  return Math.round(h.rating * 20 + Math.min(h.reviews / 100, 20) + (h.accredited ? 10 : 0))
}

export function ComparisonTable() {
  const { selected, remove, closePanel } = useCompareStore()
  const { openModal } = useQuoteStore()

  if (selected.length < 2) {
    return (
      <div className="text-center py-16">
        <div className="h-16 w-16 rounded-2xl bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center mx-auto mb-4">
          <GitCompareArrows className="h-8 w-8 text-sky-500" />
        </div>
        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Add at least 2 hospitals to compare</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Select hospitals using the Compare button.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <tbody>
          {/* Hospital header row */}
          <tr>
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3 w-32 align-top">
              <span className="text-xs font-bold uppercase text-slate-400">Hospital</span>
            </td>
            {selected.map((h) => (
              <td key={h.id} className="p-3 align-top min-w-[220px]">
                <div className="relative">
                  <button
                    onClick={() => remove(h.id)}
                    className="absolute -top-1 -right-1 z-10 h-6 w-6 rounded-full bg-red-500 text-white hover:bg-red-600 flex items-center justify-center shadow-md"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                    <div className="relative h-28 bg-slate-100 dark:bg-slate-800">
                      <img src={h.image} alt={h.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 text-white">
                        <div className="font-bold text-sm leading-tight">{h.name}</div>
                        <div className="text-xs text-sky-200 flex items-center gap-1 mt-0.5">
                          <MapPin className="h-3 w-3" />
                          {h.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </td>
            ))}
          </tr>

          {/* Rating */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-amber-500" /> Rating
              </span>
            </td>
            {selected.map((h) => {
              const maxRating = Math.max(...selected.map(s => s.rating))
              return (
                <td key={h.id} className="p-3">
                  <div className="flex items-center gap-1.5">
                    <span className={cn('text-lg font-bold', h.rating === maxRating ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white')}>
                      {h.rating}
                    </span>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={cn('h-3 w-3', i < Math.floor(h.rating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700')} />
                      ))}
                    </div>
                    {h.rating === maxRating && <Badge className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-0 text-[10px]">BEST</Badge>}
                  </div>
                </td>
              )
            })}
          </tr>

          {/* Reviews */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-sky-500" /> Reviews
              </span>
            </td>
            {selected.map((h) => {
              const maxReviews = Math.max(...selected.map(s => s.reviews))
              return (
                <td key={h.id} className="p-3">
                  <span className={cn('text-sm font-semibold', h.reviews === maxReviews ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200')}>
                    {h.reviews.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-400 ml-1">patient reviews</span>
                </td>
              )
            })}
          </tr>

          {/* Accreditation */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" /> Accredited
              </span>
            </td>
            {selected.map((h) => (
              <td key={h.id} className="p-3">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{h.accredited ? 'JCI / NABH' : '—'}</span>
              </td>
            ))}
          </tr>

          {/* Country */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-rose-500" /> Country
              </span>
            </td>
            {selected.map((h) => (
              <td key={h.id} className="p-3">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{h.country}</span>
              </td>
            ))}
          </tr>

          {/* Specialities */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Plus className="h-3.5 w-3.5 text-violet-500" /> Specialities
              </span>
            </td>
            {selected.map((h) => (
              <td key={h.id} className="p-3">
                <div className="flex flex-wrap gap-1">
                  {h.specialities.slice(0, 5).map((s) => (
                    <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 font-medium">
                      {s}
                    </span>
                  ))}
                  {h.specialities.length > 5 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                      +{h.specialities.length - 5}
                    </span>
                  )}
                </div>
              </td>
            ))}
          </tr>

          {/* Quality score */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-amber-500" /> Quality Score
              </span>
            </td>
            {selected.map((h) => {
              const score = getScore(h)
              const maxScore = Math.max(...selected.map(s => getScore(s)))
              const pct = Math.min(score, 100)
              return (
                <td key={h.id} className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={cn('h-full rounded-full transition-all', score === maxScore ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-sky-400 to-sky-500')}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={cn('text-sm font-bold', score === maxScore ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200')}>
                      {score}
                    </span>
                  </div>
                </td>
              )
            })}
          </tr>

          {/* Description */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">About</span>
            </td>
            {selected.map((h) => (
              <td key={h.id} className="p-3">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">{h.description}</p>
              </td>
            ))}
          </tr>

          {/* CTA row */}
          <tr className="border-t border-slate-100 dark:border-slate-800">
            <td className="sticky left-0 bg-white dark:bg-slate-950 z-10 p-3"></td>
            {selected.map((h) => (
              <td key={h.id} className="p-3">
                <Button
                  onClick={() => { openModal(); closePanel() }}
                  size="sm"
                  className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white"
                >
                  Get Quote
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
