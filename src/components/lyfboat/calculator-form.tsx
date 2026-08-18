'use client'

import { useMemo } from 'react'
import {
  Calculator, Heart, Plane, BedDouble, Users, Truck,
  RefreshCw, IndianRupee, DollarSign,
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
    <Card className="p-6 lg:p-8 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card">
      <div className="flex items-center gap-3.5 mb-6">
        <div className="h-11 w-11 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] flex items-center justify-center shadow-subtle">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8]">Treatment Details</h3>
          <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">Select options for live cost estimate</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Currency toggle */}
        <div className="flex items-center justify-between p-2 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10">
          <span className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5 font-mono">
            <IndianRupee className="h-3.5 w-3.5 text-[#E85D42]" /> Currency
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={() => onCurrencyChange('INR')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-bold font-mono transition-all flex items-center gap-1',
                currency === 'INR'
                  ? 'bg-[#E85D42] text-white shadow-coral'
                  : 'bg-white dark:bg-slate-800 text-[#6E675F] hover:text-[#1E1A14] border border-[#EFECE6]'
              )}
            >
              <IndianRupee className="h-3 w-3" /> INR
            </button>
            <button
              onClick={() => onCurrencyChange('USD')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-bold font-mono transition-all flex items-center gap-1',
                currency === 'USD'
                  ? 'bg-[#E85D42] text-white shadow-coral'
                  : 'bg-white dark:bg-slate-800 text-[#6E675F] hover:text-[#1E1A14] border border-[#EFECE6]'
              )}
            >
              <DollarSign className="h-3 w-3" /> USD
            </button>
          </div>
        </div>

        {/* Procedure select */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-[#E85D42]" />
            Select Medical Procedure
          </Label>
          <select
            value={selectedProcedure}
            onChange={(e) => onProcedureChange(e.target.value)}
            className="w-full h-12 px-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 text-sm text-[#1E1A14] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#E85D42] transition-all"
          >
            {proceduresLoading ? (
              <option>Loading medical procedures…</option>
            ) : (
              procedures.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.category})
                </option>
              ))
            )}
          </select>
          {selectedProc && (
            <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
              Starting base cost: <span className="font-mono font-bold text-[#2D5A43] dark:text-[#366A50]">{formatPrice(selectedProc.startingPrice, currency)}</span> (India)
            </p>
          )}
        </div>

        {/* Destination selector */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-[#E85D42]" />
            Target Country
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {availableDestinations.map((d) => (
              <button
                key={d}
                onClick={() => onDestinationChange(d)}
                className={cn(
                  'px-3 py-2 rounded-2xl text-xs font-semibold transition-all border text-center',
                  destination === d
                    ? 'bg-[#FFF5F2] dark:bg-white/10 border-[#E85D42] text-[#E85D42] dark:text-[#F87154] ring-1 ring-[#E85D42]'
                    : 'bg-[#FAF8F4] dark:bg-white/5 border-[#EFECE6] dark:border-white/10 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#F2EFE9]'
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Room type */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-[#E85D42]" />
            Hospital Room Type
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {roomTypes.map((r) => (
              <button
                key={r.id}
                onClick={() => onRoomTypeChange(r.id)}
                className={cn(
                  'p-2.5 rounded-2xl text-center transition-all border',
                  roomType === r.id
                    ? 'bg-[#FFF5F2] dark:bg-white/10 border-[#E85D42] text-[#E85D42] dark:text-[#F87154] ring-1 ring-[#E85D42]'
                    : 'bg-[#FAF8F4] dark:bg-white/5 border-[#EFECE6] dark:border-white/10 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#F2EFE9]'
                )}
              >
                <div className="text-xs font-bold">{r.label}</div>
                <div className="text-[10px] text-[#A69E94] mt-0.5">{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Companions */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#E85D42]" />
            Travel Companions
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {companionOptions.map((c) => (
              <button
                key={c.id}
                onClick={() => onCompanionsChange(c.id)}
                className={cn(
                  'px-2 py-2.5 rounded-2xl text-xs font-semibold transition-all border text-center',
                  companions === c.id
                    ? 'bg-[#FFF5F2] dark:bg-white/10 border-[#E85D42] text-[#E85D42] dark:text-[#F87154] ring-1 ring-[#E85D42]'
                    : 'bg-[#FAF8F4] dark:bg-white/5 border-[#EFECE6] dark:border-white/10 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#F2EFE9]'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Days */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#E85D42]" />
              Duration of Stay
            </Label>
            <span className="text-sm font-bold font-mono text-[#E85D42] dark:text-[#EB5A3C]">{days} days</span>
          </div>
          <input
            type="range"
            min={3}
            max={45}
            value={days}
            onChange={(e) => onDaysChange(parseInt(e.target.value))}
            className="w-full h-2 bg-[#FAF8F4] dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#E85D42]"
          />
          <div className="flex justify-between text-[10px] text-[#A69E94] font-mono">
            <span>3 days</span>
            <span>15 days</span>
            <span>30 days</span>
            <span>45 days</span>
          </div>
        </div>

        {/* Calculate button */}
        <div className="flex gap-2.5 pt-2">
          <Button
            onClick={onCalculate}
            disabled={calculating || !selectedProcedure}
            className="flex-1 h-12 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-bold text-xs shadow-coral transition-all"
          >
            {calculating ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Calculating Estimate…
              </>
            ) : (
              <>
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Estimated Cost
              </>
            )}
          </Button>
          {result && (
            <Button
              onClick={onReset}
              variant="outline"
              className="h-12 w-12 rounded-full border-[#EFECE6] hover:bg-[#F2EFE9] text-[#1E1A14]"
            >
              <RefreshCw className="h-4 w-4 text-[#E85D42]" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}