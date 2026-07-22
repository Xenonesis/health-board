'use client'

import {
  Heart, BedDouble, Users, Truck, TrendingDown,
  Info, Calculator, ArrowRight, Tag,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import type { CostResult } from '@/lib/types'

interface CostResultPanelProps {
  result: CostResult | null
  currency: 'INR' | 'USD'
  onOpenQuote: (procedure: string) => void
}

export function CostResultPanel({ result, currency, onOpenQuote }: CostResultPanelProps) {
  if (!result) {
    return (
      <Card className="p-8 lg:p-12 border-dashed border-2 border-slate-200 dark:border-slate-800 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-sky-100 to-sky-50 dark:from-sky-950/40 dark:to-slate-800 flex items-center justify-center mb-4">
          <Calculator className="h-10 w-10 text-sky-500" />
        </div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
          Ready to Calculate
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
          Select your procedure details on the left and click <strong>Calculate Cost</strong> to see a detailed breakdown of your estimated treatment expenses.
        </p>
        <div className="flex items-center gap-4 mt-6 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> Medical</span>
          <span className="flex items-center gap-1"><BedDouble className="h-3 w-3" /> Stay</span>
          <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> Discount</span>
        </div>
      </Card>
    )
  }

  return (
    <div className="lg:sticky lg:top-24">
      <Card className="overflow-hidden border-slate-100 dark:border-slate-800 shadow-xl animate-in fade-in slide-in-from-right-4 duration-500">
        {/* Header */}
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-sky-100">ESTIMATED TOTAL COST</span>
            <Badge className="bg-white/20 text-white border-0 hover:bg-white/20">
              {result.currency}
            </Badge>
          </div>
          <div className="text-4xl lg:text-5xl font-bold tracking-tight">
            {formatPrice(result.total, currency)}
          </div>
          <div className="text-sm text-sky-100 mt-1">
            {result.procedure} in {result.destination}
          </div>
        </div>

        {/* Breakdown */}
        <div className="p-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
            Cost Breakdown
          </h4>
          {[
            { label: 'Medical Treatment', value: result.breakdown.medical, icon: Heart, color: 'text-rose-500' },
            { label: `Accommodation (${result.days} nights)`, value: result.breakdown.accommodation, icon: BedDouble, color: 'text-amber-500' },
            { label: `Companions (${result.companions})`, value: result.breakdown.companions, icon: Users, color: 'text-violet-500' },
            { label: 'Logistics & Support', value: result.breakdown.logistics, icon: Truck, color: 'text-cyan-500' },
            { label: 'Lyfboat Discount (5%)', value: -result.breakdown.discount, icon: TrendingDown, color: 'text-emerald-500', isDiscount: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <item.icon className={cn('h-4 w-4', item.color)} />
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-200">{item.label}</span>
              </div>
              <span className={cn(
                'text-sm font-bold',
                (item as typeof item & { isDiscount?: boolean }).isDiscount ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
              )}>
                {(item as typeof item & { isDiscount?: boolean }).isDiscount ? '-' : ''}{formatPrice(item.value, currency)}
              </span>
            </div>
          ))}

          {/* Total */}
          <div className="flex items-center justify-between pt-3 mt-2 border-t-2 border-slate-200 dark:border-slate-700">
            <span className="font-bold text-slate-900 dark:text-white">Grand Total</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-sky-600 bg-clip-text text-transparent">
              {formatPrice(result.total, currency)}
            </span>
          </div>

          {/* Note */}
          <div className="flex gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 mt-4">
            <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">{result.note}</p>
          </div>

          {/* CTA */}
          <Button
            onClick={() => onOpenQuote(result.procedure)}
            className="w-full h-11 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold mt-2"
          >
            Get Exact Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
