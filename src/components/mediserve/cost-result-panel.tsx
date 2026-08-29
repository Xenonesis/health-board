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
      <div className="p-8 lg:p-12 rounded-[8px] border border-dashed border-border bg-card text-center h-full flex flex-col items-center justify-center min-h-[420px]">
        <div className="h-12 w-12 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center mb-4">
          <Calculator className="h-6 w-6" />
        </div>
        <h3 className="font-semibold text-foreground text-base mb-2">
          Ready to Calculate Cost
        </h3>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          Select treatment parameters on the left and click <strong>Calculate Itemized Cost</strong> for a complete hospital and stay estimate.
        </p>
        <div className="flex items-center gap-4 mt-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-foreground" />
            Zero Agent Markup
          </span>
          <span>•</span>
          <span>NABH Benchmarks</span>
        </div>
      </div>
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

  const procDisplayName = result.procedure || 'Medical Treatment'
  return (
    <div className="lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-[8px] border border-border bg-card shadow-layered animate-in fade-in duration-200">
        {/* Header Block (Polarity-flipped near-black) */}
        <div className="bg-[#080808] p-6 sm:p-8 text-white">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="px-2.5 py-1 rounded-[2px] bg-white/10 text-white font-mono text-[11px] border border-white/20">
              {result.destination || 'India'} · Indicative Total
            </div>
            <span className="text-[11px] font-mono text-white/90 font-medium flex items-center gap-1">
              <TrendingDown className="h-3.5 w-3.5" />
              Save up to 80% vs US/UK
            </span>
          </div>

          <div className="text-3xl sm:text-4xl font-semibold font-mono text-white mb-1">
            {formatPrice(result.total, currency)}
          </div>
          <p className="text-xs text-[#a3a3a3]">
            Indicative package for {procDisplayName} ({result.days || 7} days)
          </p>
        </div>

        {/* Itemized Breakdown Table */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="eyebrow-uppercase-sm text-muted-foreground mb-1">
            Itemized Clinical Breakdown
          </div>

          <div className="flex items-center justify-between text-xs py-2.5 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <Heart className="h-4 w-4 text-foreground shrink-0" />
              Surgery, Surgeon &amp; OT Fees
            </span>
            <span className="font-mono font-semibold text-foreground">
              {formatPrice(procedureCost, currency)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs py-2.5 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-foreground shrink-0" />
              Hospital Stay ({result.roomType || 'Private Room'})
            </span>
            <span className="font-mono font-semibold text-foreground">
              {formatPrice(roomCost, currency)}
            </span>
          </div>

          {companionCost > 0 && (
            <div className="flex items-center justify-between text-xs py-2.5 border-b border-border">
              <span className="text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-foreground shrink-0" />
                Attendant / Companion Stay
              </span>
              <span className="font-mono font-semibold text-foreground">
                {formatPrice(companionCost, currency)}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs py-2.5 border-b border-border">
            <span className="text-muted-foreground flex items-center gap-2">
              <Truck className="h-4 w-4 text-foreground shrink-0" />
              Airport Transfer &amp; Care Coordination
            </span>
            <span className="font-mono font-medium text-foreground">
              FREE (Included)
            </span>
          </div>

          {/* Action CTAs (4px geometry) */}
          <div className="pt-4 space-y-2.5">
            <Link
              href="/medical-inquiry"
              className="group w-full h-11 rounded-[4px] bg-primary hover:bg-[#222222] dark:hover:bg-[#f0f0f0] text-primary-foreground font-medium text-xs flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 cursor-pointer shadow-xs hover:shadow-md"
            >
              <FileText className="h-4 w-4" />
              <span>Lock In Quote with Medical Records</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <button
              onClick={() => onOpenQuote(procDisplayName)}
              className="w-full h-10 rounded-[4px] bg-background hover:bg-accent hover:border-foreground/40 text-foreground border border-border font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs hover:shadow-xs"
            >
              <span>Quick WhatsApp Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
