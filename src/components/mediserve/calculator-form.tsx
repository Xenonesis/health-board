'use client'

import { useMemo } from 'react'
import {
  Calculator, Heart, Plane, BedDouble, Users,
  RefreshCw, IndianRupee, DollarSign, ArrowRight
} from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import { destinations, roomTypes, companionOptions } from '@/components/mediserve/data/calculator-form'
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
    <div className="p-8 rounded-[8px] border border-border bg-card shadow-none">
      <div className="flex items-center gap-3.5 mb-6">
        <div className="h-10 w-10 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-base">Treatment &amp; Travel Inputs</h3>
          <p className="text-xs text-muted-foreground">Select medical parameters for instant hospital estimates</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Currency Switcher (4px geometry) */}
        <div className="flex items-center justify-between p-2 rounded-[4px] bg-muted border border-border">
          <span className="text-xs font-medium text-foreground flex items-center gap-1.5 font-mono">
            <IndianRupee className="h-3.5 w-3.5" /> Display Currency
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={() => onCurrencyChange('INR')}
              className={cn(
                'px-3.5 py-1.5 rounded-[4px] text-xs font-medium font-mono transition-colors flex items-center gap-1 cursor-pointer',
                currency === 'INR'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background text-muted-foreground hover:text-foreground border border-border'
              )}
            >
              <IndianRupee className="h-3 w-3" /> INR (₹)
            </button>
            <button
              onClick={() => onCurrencyChange('USD')}
              className={cn(
                'px-3.5 py-1.5 rounded-[4px] text-xs font-medium font-mono transition-colors flex items-center gap-1 cursor-pointer',
                currency === 'USD'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background text-muted-foreground hover:text-foreground border border-border'
              )}
            >
              <DollarSign className="h-3 w-3" /> USD ($)
            </button>
          </div>
        </div>

        {/* Procedure Selector */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-foreground flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-muted-foreground" />
            Medical Procedure / Surgery
          </Label>
          <select
            value={selectedProcedure}
            onChange={(e) => onProcedureChange(e.target.value)}
            className="w-full h-11 px-3.5 rounded-[4px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition-colors cursor-pointer"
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
              Starting hospital base cost: <span className="font-mono font-medium text-foreground">{formatPrice(selectedProc.startingPrice, currency)}</span>
            </p>
          )}
        </div>

        {/* Target Country Selector */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-foreground flex items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-muted-foreground" />
            Destination
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {availableDestinations.map((d) => (
              <button
                key={d}
                onClick={() => onDestinationChange(d)}
                className={cn(
                  'px-3 py-2 rounded-[4px] text-xs font-medium transition-colors border text-center cursor-pointer',
                  destination === d
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Hospital Room Category */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-foreground flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-muted-foreground" />
            Room Preference
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {roomTypes.map((r) => (
              <button
                key={r.id}
                onClick={() => onRoomTypeChange(r.id)}
                className={cn(
                  'p-2.5 rounded-[4px] text-center transition-colors border cursor-pointer',
                  roomType === r.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                <div className="text-xs font-medium">{r.label}</div>
                <div className={cn("text-[10px] mt-0.5", roomType === r.id ? "text-white/80" : "text-muted-foreground")}>{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Companions */}
        <div className="space-y-2">
          <Label className="text-xs font-medium text-foreground flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-muted-foreground" />
            Accompanying Attendants / Family
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {companionOptions.map((c) => (
              <button
                key={c.id}
                onClick={() => onCompanionsChange(c.id)}
                className={cn(
                  'p-2 rounded-[4px] text-xs font-medium transition-colors border text-center cursor-pointer',
                  companions === c.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-accent'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stay Days Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-foreground">
            <span>Expected Total Stay</span>
            <span className="font-mono font-semibold text-foreground">{days} Days</span>
          </div>
          <input
            type="range"
            min="3"
            max="30"
            value={days}
            onChange={(e) => onDaysChange(Number(e.target.value))}
            className="w-full accent-primary h-2 bg-muted rounded-[2px] appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
            <span>3 days (Minimal)</span>
            <span>14 days (Average)</span>
            <span>30 days (Complex)</span>
          </div>
        </div>

        {/* Calculation Actions (4px buttons) */}
        <div className="flex gap-2.5 pt-3">
          <Button
            onClick={onCalculate}
            disabled={calculating || !selectedProcedure}
            className="flex-1 h-11 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors cursor-pointer"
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
              className="h-11 px-4 rounded-[4px] border-border text-foreground hover:bg-accent transition-colors cursor-pointer"
              title="Reset Calculation"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
