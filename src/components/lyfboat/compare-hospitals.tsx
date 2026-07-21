'use client'

import { useState, useEffect } from 'react'
import { X, GitCompareArrows, Check, Star, MapPin, BadgeCheck, Building2, ArrowRight, Trash2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { useCompareStore } from '@/lib/compare-store'
import { useQuoteStore } from '@/lib/quote-store'
import { cn } from '@/lib/utils'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  description: string
  rating: number
  reviews: number
  accredited: boolean
  specialities: string[]
}

// Helper to get a numeric "score" for comparison display
function getScore(h: { rating: number; reviews: number; accredited: boolean }): number {
  return Math.round(h.rating * 20 + Math.min(h.reviews / 100, 20) + (h.accredited ? 10 : 0))
}

export function CompareButton({ hospital }: { hospital: Hospital }) {
  const { toggle, isSelected } = useCompareStore()
  const selected = isSelected(hospital.id)

  return (
    <Button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle({
          id: hospital.id,
          name: hospital.name,
          location: hospital.location,
          country: hospital.country,
          image: hospital.image,
          rating: hospital.rating,
          reviews: hospital.reviews,
          specialities: hospital.specialities,
          description: hospital.description,
        })
      }}
      variant={selected ? 'default' : 'outline'}
      size="sm"
      className={cn(
        'transition-all',
        selected
          ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600'
      )}
    >
      {selected ? (
        <>
          <Check className="mr-1 h-3.5 w-3.5" />
          Added
        </>
      ) : (
        <>
          <GitCompareArrows className="mr-1 h-3.5 w-3.5" />
          Compare
        </>
      )}
    </Button>
  )
}

export function CompareBar() {
  const { selected, isPanelOpen, remove, clear, openPanel, closePanel } = useCompareStore()
  const { openModal } = useQuoteStore()
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    setSheetOpen(isPanelOpen)
  }, [isPanelOpen])

  if (selected.length === 0) return null

  return (
    <>
      {/* Floating bottom bar */}
      <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-3xl animate-in slide-in-from-bottom-4 duration-300">
        <Card className="border-sky-200 dark:border-sky-900 shadow-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
          <div className="p-3 lg:p-4 flex items-center gap-3">
            {/* Selected previews */}
            <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-medical">
              {selected.map((h) => (
                <div key={h.id} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-lg pl-1 pr-2 py-1 shrink-0">
                  <img src={h.image} alt={h.name} className="h-7 w-7 rounded object-cover" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[100px] truncate">{h.name}</span>
                  <button
                    onClick={() => remove(h.id)}
                    className="h-5 w-5 rounded-full bg-slate-200 dark:bg-slate-700 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {Array.from({ length: 3 - selected.length }).map((_, i) => (
                <div key={i} className="flex items-center gap-1 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 shrink-0 text-xs text-slate-400">
                  <Plus className="h-3 w-3" />
                  Add
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={clear}
                className="text-slate-500 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button
                onClick={openPanel}
                size="sm"
                className="bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold"
                disabled={selected.length < 2}
              >
                <GitCompareArrows className="mr-1.5 h-4 w-4" />
                Compare ({selected.length})
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Comparison Sheet */}
      <Sheet open={sheetOpen} onOpenChange={(open) => { if (!open) closePanel() }}>
        <SheetContent side="bottom" className="h-[90vh] max-w-full overflow-y-auto p-0">
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-950 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center">
                  <GitCompareArrows className="h-5 w-5 text-white" />
                </div>
                <div>
                  <SheetTitle className="text-lg font-bold text-slate-900 dark:text-white">
                    Hospital Comparison
                  </SheetTitle>
                  <SheetDescription className="text-xs">
                    Compare {selected.length} hospital{selected.length !== 1 ? 's' : ''} side by side
                  </SheetDescription>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={clear} className="text-slate-500">
                Clear All
              </Button>
            </div>
          </SheetHeader>

          <div className="p-6">
            {selected.length < 2 ? (
              <div className="text-center py-16">
                <div className="h-16 w-16 rounded-2xl bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center mx-auto mb-4">
                  <GitCompareArrows className="h-8 w-8 text-sky-500" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Add at least 2 hospitals to compare</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Select hospitals using the Compare button.</p>
              </div>
            ) : (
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
                          <Badge className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-0">
                            <BadgeCheck className="h-3 w-3 mr-1" />
                            JCI / NABH
                          </Badge>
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
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
                            {h.description}
                          </p>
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
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
