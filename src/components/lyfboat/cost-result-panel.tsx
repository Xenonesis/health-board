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
      <Card className="p-8 lg:p-12 rounded-3xl border-2 border-dashed border-[#D8D2C7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 text-center h-full flex flex-col items-center justify-center min-h-[420px]">
        <div className="h-20 w-20 rounded-3xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center mb-4 shadow-subtle">
          <Calculator className="h-9 w-9 text-[#E85D42]" />
        </div>
        <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] text-lg mb-2">
          Ready to Calculate Cost
        </h3>
        <p className="text-xs text-[#6E675F] dark:text-[#A69E94] max-w-xs leading-relaxed">
          Select treatment parameters on the left and click <strong>Calculate Estimated Cost</strong> for a complete hospital and stay estimate.
        </p>
        <div className="flex items-center gap-4 mt-6 text-xs text-[#6E675F] dark:text-[#A69E94]">
          <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5 text-[#E85D42]" /> Medical</span>
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5 text-[#E85D42]" /> Stay</span>
          <span className="flex items-center gap-1"><Tag className="h-3.5 w-3.5 text-[#2D5A43]" /> Discount</span>
        </div>
      </Card>
    )
  }

  return (
    <div className="lg:sticky lg:top-24">
      <Card className="overflow-hidden rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card animate-in fade-in slide-in-from-right-4 duration-500">
        {/* Header */}
        <div className="bg-[#1E1A14] dark:bg-black p-6 sm:p-7 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold text-[#A69E94] uppercase tracking-wider">
              ESTIMATED TOTAL EXPENSE
            </span>
            <Badge className="bg-white/10 text-[#F4F0E8] border border-white/20 font-mono text-xs">
              {result.currency}
            </Badge>
          </div>
          <div className="text-4xl lg:text-5xl font-bold font-mono tracking-tight text-[#FAF8F4]">
            {formatPrice(result.total, currency)}
          </div>
          <div className="text-xs text-[#A69E94] mt-1.5 font-medium">
            {result.procedure} in {result.destination}
          </div>
        </div>

        {/* Breakdown */}
        <div className="p-6 sm:p-7 space-y-3.5">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94] mb-3">
            Itemized Cost Breakdown
          </h4>
          {[
            { label: 'Medical Treatment', value: result.breakdown.medical, icon: Heart, color: 'text-[#E85D42]' },
            { label: `Accommodation (${result.days} nights)`, value: result.breakdown.accommodation, icon: BedDouble, color: 'text-[#1E1A14] dark:text-[#F4F0E8]' },
            { label: `Companions (${result.companions})`, value: result.breakdown.companions, icon: Users, color: 'text-[#6E675F]' },
            { label: 'Airport & Local Logistics', value: result.breakdown.logistics, icon: Truck, color: 'text-[#2D5A43]' },
            { label: 'MediserveIndia Advisory Discount (5%)', value: -result.breakdown.discount, icon: TrendingDown, color: 'text-[#2D5A43]', isDiscount: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#EFECE6] dark:border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-xl bg-[#FAF8F4] dark:bg-white/5 flex items-center justify-center">
                  <item.icon className={cn('h-4 w-4', item.color)} />
                </div>
                <span className="text-xs text-[#1E1A14] dark:text-[#F4F0E8] font-medium">{item.label}</span>
              </div>
              <span className={cn(
                'text-xs font-bold font-mono',
                (item as typeof item & { isDiscount?: boolean }).isDiscount ? 'text-[#2D5A43] dark:text-[#366A50]' : 'text-[#1E1A14] dark:text-[#F4F0E8]'
              )}>
                {(item as typeof item & { isDiscount?: boolean }).isDiscount ? '-' : ''}{formatPrice(item.value, currency)}
              </span>
            </div>
          ))}

          {/* Total */}
          <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#EFECE6] dark:border-white/10">
            <span className="font-bold text-sm text-[#1E1A14] dark:text-[#F4F0E8]">Grand Total</span>
            <span className="text-2xl font-bold font-mono text-[#E85D42] dark:text-[#EB5A3C]">
              {formatPrice(result.total, currency)}
            </span>
          </div>

          {/* Note */}
          <div className="flex gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 mt-4">
            <Info className="h-4 w-4 text-[#E85D42] shrink-0 mt-0.5" />
            <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed">{result.note}</p>
          </div>

          {/* CTA */}
          <Button
            onClick={() => onOpenQuote(result.procedure)}
            className="w-full h-12 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-bold text-xs shadow-coral mt-3"
          >
            Request Official Hospital Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
