'use client'

import {
  Heart, BedDouble, Users, Truck, TrendingDown,
  Calculator, ArrowRight, ShieldCheck, FileText
} from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'
import type { CostResult } from '@/lib/types'

interface CostResultPanelProps {
  result: CostResult | null
  currency: 'INR' | 'USD'
  onOpenQuote: (procedure: string) => void
}

export function CostResultPanel({ result, currency, onOpenQuote }: CostResultPanelProps) {
  if (!result) {
    return (
      <Card className="p-8 lg:p-12 rounded-3xl border-2 border-dashed border-border bg-card text-center h-full flex flex-col items-center justify-center min-h-[420px]">
        <div className="h-16 w-16 rounded-2xl bg-accent text-primary flex items-center justify-center mb-4 shadow-subtle">
          <Calculator className="h-8 w-8" />
        </div>
        <h3 className="font-bold text-foreground text-lg mb-2 font-display">
          Ready to Calculate Cost
        </h3>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          Select treatment parameters on the left and click <strong>Calculate Itemized Cost</strong> for a complete hospital and stay estimate.
        </p>
        <div className="flex items-center gap-4 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            Zero Agent Markup
          </span>
          <span>•</span>
          <span>NABH Benchmarks</span>
        </div>
      </Card>
    )
  }

  const procedureCost =
    (result.breakdown as any)?.procedure ??
    (result.breakdown as any)?.medical ??
    0

  const roomCost =
    (result.breakdown as any)?.room ??
    (result.breakdown as any)?.accommodation ??
    0

  const companionCost =
    (result.breakdown as any)?.companions ??
    0

  const procDisplayName =
    result.procedureName ||
    (result as any).procedure ||
    'Medical Treatment'

  return (
    <div className="lg:sticky lg:top-24">
      <Card className="overflow-hidden rounded-3xl border border-border bg-card shadow-warm-card animate-in fade-in duration-200">
        {/* Header Block */}
        <div className="bg-[#1E1A14] p-6 sm:p-7 text-white">
          <div className="flex items-center justify-between gap-2 mb-3">
            <Badge className="bg-white/10 text-white font-mono text-[11px] border border-white/20">
              {result.destination || 'India'} · Estimated Total
            </Badge>
            <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingDown className="h-3.5 w-3.5" />
              Save up to 80% vs US/UK
            </span>
          </div>

          <div className="text-3xl sm:text-4xl font-bold font-mono text-white mb-1">
            {formatPrice(result.total, currency)}
          </div>
          <p className="text-xs text-[#A8A095]">
            Indicative package for {procDisplayName} ({result.days || 7} days)
          </p>
        </div>

        {/* Itemized Breakdown Table */}
        <div className="p-6 sm:p-7 space-y-3.5">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Itemized Clinical Breakdown
          </h4>

          <div className="flex items-center justify-between text-xs py-2 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <Heart className="h-4 w-4 text-primary shrink-0" />
              Surgery, Surgeon &amp; OT Fees
            </span>
            <span className="font-mono font-bold text-foreground">
              {formatPrice(procedureCost, currency)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs py-2 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-primary shrink-0" />
              Hospital Stay ({result.roomType || 'Private Room'})
            </span>
            <span className="font-mono font-bold text-foreground">
              {formatPrice(roomCost, currency)}
            </span>
          </div>

          {companionCost > 0 && (
            <div className="flex items-center justify-between text-xs py-2 border-b border-border">
              <span className="text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary shrink-0" />
                Attendant / Companion Stay
              </span>
              <span className="font-mono font-bold text-foreground">
                {formatPrice(companionCost, currency)}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs py-2 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <Truck className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              Airport Transfer &amp; Coordination
            </span>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
              FREE (Included)
            </span>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 space-y-2.5">
            <Link
              href="/medical-inquiry"
              className="w-full h-11 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-2 shadow-coral transition-colors active:translate-y-[1px]"
            >
              <FileText className="h-4 w-4" />
              <span>Lock In Quote with Medical Records</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              onClick={() => onOpenQuote(procDisplayName)}
              className="w-full h-10 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Quick WhatsApp Quote</span>
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
