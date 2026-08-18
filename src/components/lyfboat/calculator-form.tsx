'use client'

import { useMemo } from 'react'
import {
  Calculator, Heart, Plane, BedDouble, Users,
  RefreshCw, IndianRupee, DollarSign, ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import { destinations, roomTypes, companionOptions } from '@/components/lyfboat/data/calculator-form'
import type { Procedure, CostResult } from '@/lib/types'

interface CalculatorFormProps {
  procedures: Procedure[]
  proceduresLoading: boolean
  selectedProcedure: string
  onProcedureChange: (v: string) => void
  destination: string
  onDestinationChange: (v: string) => void
  roomType: string
  onRoomTypeChange: (v: string) => void
  companions: string
  onCompanionsChange: (v: string) => void
  days: number
  onDaysChange: (v: number) => void
  currency: 'INR' | 'USD'
  onCurrencyChange: (v: 'INR' | 'USD') => void
  calculating: boolean
  result: CostResult | null
  onCalculate: () => void
  onReset: () => void
}

export function CalculatorForm({
  procedures,
  proceduresLoading,
  selectedProcedure,
  onProcedureChange,
  destination,
  onDestinationChange,
  roomType,
  onRoomTypeChange,
  companions,
  onCompanionsChange,
  days,
  onDaysChange,
  currency,
  onCurrencyChange,
  calculating,
  result,
  onCalculate,
  onReset,
}: CalculatorFormProps) {
  const availableDestinations = useMemo(() => {
    const proc = procedures.find(p => p.id === selectedProcedure)
    if (!proc) return destinations
    const procDest = Array.isArray(proc.destinations) ? proc.destinations : []
    if (procDest.length === 0) return destinations
    return [...procDest.filter(d => destinations.includes(d)), ...destinations.filter(d => !procDest.includes(d))]
  }, [selectedProcedure, procedures])

  const selectedProc = procedures.find(p => p.id === selectedProcedure)

  return (
    <Card className="p-6 lg:p-8 rounded-3xl border border-border bg-card shadow-warm-card">
      <div className="flex items-center gap-3.5 mb-6">
        <div className="h-11 w-11 rounded-2xl bg-accent text-primary flex items-center justify-center shadow-subtle">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-bold text-foreground font-display">Treatment &amp; Travel Inputs</h3>
          <p className="text-xs text-muted-foreground">Select medical parameters for instant hospital estimates</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Currency Switcher */}
        <div className="flex items-center justify-between p-2 rounded-2xl bg-secondary border border-border">
          <span className="text-xs font-semibold text-foreground flex items-center gap-1.5 font-mono">
            <IndianRupee className="h-3.5 w-3.5 text-primary" /> Display Currency
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={() => onCurrencyChange('INR')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-bold font-mono transition-colors flex items-center gap-1',
                currency === 'INR'
                  ? 'bg-primary text-primary-foreground shadow-coral'
                  : 'bg-card text-muted-foreground hover:text-foreground border border-border'
              )}
            >
              <IndianRupee className="h-3 w-3" /> INR (₹)
            </button>
            <button
              onClick={() => onCurrencyChange('USD')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-bold font-mono transition-colors flex items-center gap-1',
                currency === 'USD'
                  ? 'bg-primary text-primary-foreground shadow-coral'
                  : 'bg-card text-muted-foreground hover:text-foreground border border-border'
              )}
            >
              <DollarSign className="h-3 w-3" /> USD ($)
            </button>
          </div>
        </div>

        {/* Procedure Selector */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-primary" />
            Medical Procedure / Surgery
          </Label>
          <select
            value={selectedProcedure}
            onChange={(e) => onProcedureChange(e.target.value)}
            className="w-full h-12 px-3.5 rounded-2xl border border-input bg-secondary/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
          >
            {proceduresLoading ? (
              <option>Loading procedures from database...</option>
            ) : (
              procedures.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.category}
                </option>
              ))
            )}
          </select>
          {selectedProc && (
            <p className="text-[11px] text-muted-foreground">
              Starting hospital base cost: <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{formatPrice(selectedProc.startingPrice, currency)}</span>
            </p>
          )}
        </div>

        {/* Target Country Selector */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-primary" />
            Destination
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {availableDestinations.map((d) => (
              <button
                key={d}
                onClick={() => onDestinationChange(d)}
                className={cn(
                  'px-3 py-2.5 rounded-2xl text-xs font-semibold transition-colors border text-center',
                  destination === d
                    ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                    : 'bg-secondary/40 border-border text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Hospital Room Category */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-primary" />
            Room Preference
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {roomTypes.map((r) => (
              <button
                key={r.id}
                onClick={() => onRoomTypeChange(r.id)}
                className={cn(
                  'p-2.5 rounded-2xl text-center transition-colors border',
                  roomType === r.id
                    ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                    : 'bg-secondary/40 border-border text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                <div className="text-xs font-bold">{r.label}</div>
                <div className="text-[10px] text-muted-foreground mt-0.5">{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Companions */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-primary" />
            Accompanying Attendants / Family
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {companionOptions.map((c) => (
              <button
                key={c.id}
                onClick={() => onCompanionsChange(c.id)}
                className={cn(
                  'p-2 rounded-2xl text-xs font-semibold transition-colors border text-center',
                  companions === c.id
                    ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                    : 'bg-secondary/40 border-border text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stay Days Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground">
            <span>Expected Total Stay</span>
            <span className="font-mono font-bold text-primary">{days} Days</span>
          </div>
          <input
            type="range"
            min="3"
            max="30"
            value={days}
            onChange={(e) => onDaysChange(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
            <span>3 days (Minimal)</span>
            <span>14 days (Average)</span>
            <span>30 days (Complex)</span>
          </div>
        </div>

        {/* Calculation Actions */}
        <div className="flex gap-2.5 pt-3">
          <Button
            onClick={onCalculate}
            disabled={calculating || !selectedProcedure}
            className="flex-1 h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-coral transition-colors active:translate-y-[1px]"
          >
            {calculating ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                <span>Computing Estimate...</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Calculator className="h-4 w-4" />
                <span>Calculate Itemized Cost</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            )}
          </Button>

          {result && (
            <Button
              onClick={onReset}
              variant="outline"
              className="h-12 px-4 rounded-full border-border text-foreground hover:bg-secondary transition-colors"
              title="Reset Calculation"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
