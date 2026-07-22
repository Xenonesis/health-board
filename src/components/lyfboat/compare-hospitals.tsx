'use client'

import { useState, useEffect } from 'react'
import { X, GitCompareArrows, Check, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { ComparisonTable } from '@/components/lyfboat/comparison-table'
import { useCompareStore } from '@/lib/compare-store'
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
            <div className="flex items-center gap-2 shrink-0">
              <Button variant="ghost" size="sm" onClick={clear} className="text-slate-500 hover:text-red-500">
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
            <ComparisonTable />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
