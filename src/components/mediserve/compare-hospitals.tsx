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
import { ComparisonTable } from '@/components/mediserve/comparison-table'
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
        'h-10 px-3.5 rounded-[4px] text-xs font-medium transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs hover:shadow-xs',
        selected
          ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-xs'
          : 'border-border bg-background hover:bg-accent hover:border-foreground/40 text-foreground'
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
      {/* Floating bottom bar (8px container, hairline border, Level 3 shadow) */}
      <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-3xl animate-in slide-in-from-bottom-4 duration-200">
        <div className="rounded-[8px] border border-border shadow-modal bg-card/95 backdrop-blur-md p-3 lg:p-4 flex items-center gap-3">
          <div className="flex items-center gap-2 flex-1 overflow-x-auto scrollbar-medical">
            {selected.map((h) => (
              <div key={h.id} className="flex items-center gap-2 bg-muted rounded-[4px] border border-border pl-1.5 pr-2 py-1 shrink-0">
                <img src={h.image} alt={h.name} className="h-6 w-6 rounded-[2px] object-cover" />
                <span className="text-xs font-medium text-foreground max-w-[110px] truncate">{h.name}</span>
                <button
                  onClick={() => remove(h.id)}
                  className="h-4 w-4 rounded-[2px] bg-background hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={`Remove ${h.name}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {Array.from({ length: 3 - selected.length }).map((_, i) => (
              <div key={i} className="flex items-center gap-1 border border-dashed border-border rounded-[4px] px-3 py-1.5 shrink-0 text-xs text-muted-foreground">
                <Plus className="h-3 w-3" />
                Add to compare
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button variant="ghost" size="sm" onClick={clear} className="text-muted-foreground hover:text-foreground h-9 px-2 rounded-[4px] cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              onClick={openPanel}
              size="sm"
              className="h-9 px-4 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs cursor-pointer"
              disabled={selected.length < 2}
            >
              <GitCompareArrows className="mr-1.5 h-3.5 w-3.5" />
              Compare ({selected.length})
            </Button>
          </div>
        </div>
      </div>

      {/* Comparison Sheet */}
      <Sheet open={sheetOpen} onOpenChange={(open) => { if (!open) closePanel() }}>
        <SheetContent side="bottom" className="h-[90vh] max-w-full overflow-y-auto p-0 rounded-t-[8px] bg-card border-t border-border">
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-border sticky top-0 bg-card z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-[4px] bg-primary text-primary-foreground flex items-center justify-center">
                  <GitCompareArrows className="h-5 w-5" />
                </div>
                <div>
                  <SheetTitle className="text-base font-semibold text-foreground">
                    Hospital Comparison Matrix
                  </SheetTitle>
                  <SheetDescription className="text-xs text-muted-foreground">
                    Side-by-side clinical evaluation for {selected.length} hospital{selected.length !== 1 ? 's' : ''}
                  </SheetDescription>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={clear} className="rounded-[4px] border-border text-xs cursor-pointer">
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
