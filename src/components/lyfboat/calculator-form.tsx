'use client'

import { useState, useEffect, useMemo } from 'react'
import {
  Calculator, Heart, Plane, BedDouble, Users, Truck,
  RefreshCw, Info, IndianRupee, DollarSign,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn, formatPrice } from '@/lib/utils'
import type { Procedure, CostResult } from '@/lib/types'

const destinations = ['India', 'Turkey', 'Thailand', 'UAE', 'Spain']

const roomTypes = [
  { id: 'Shared Ward', label: 'Shared Ward', desc: 'Economical', icon: '🏥' },
  { id: 'Private Room', label: 'Private Room', desc: 'Recommended', icon: '🛏️' },
  { id: 'Deluxe Room', label: 'Deluxe Room', desc: 'Comfortable', icon: '⭐' },
  { id: 'VIP Suite', label: 'VIP Suite', desc: 'Premium', icon: '👑' },
]

const companionOptions = [
  { id: 'none', label: 'Traveling Alone' },
  { id: '1', label: '1 Companion' },
  { id: '2', label: '2 Companions' },
  { id: '3', label: '3 Companions' },
]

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
    <Card className="p-6 lg:p-8 border-slate-100 dark:border-slate-800 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center">
          <Calculator className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Treatment Details</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Adjust to see live estimates</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Currency toggle */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <IndianRupee className="h-3.5 w-3.5" /> Currency
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => { onCurrencyChange('INR') }}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1',
                currency === 'INR'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-sky-600 border border-slate-200 dark:border-slate-700'
              )}
            >
              <IndianRupee className="h-3 w-3" /> INR
            </button>
            <button
              onClick={() => { onCurrencyChange('USD') }}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1',
                currency === 'USD'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-sky-600 border border-slate-200 dark:border-slate-700'
              )}
            >
              <DollarSign className="h-3 w-3" /> USD
            </button>
          </div>
        </div>

        {/* Procedure select */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-sky-500" />
            Select Procedure
          </Label>
          <select
            value={selectedProcedure}
            onChange={(e) => { onProcedureChange(e.target.value) }}
            className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all"
          >
            {proceduresLoading && <option>Loading procedures...</option>}
            {!proceduresLoading && procedures.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — from {formatPrice(p.startingPrice)}
              </option>
            ))}
          </select>
          {selectedProc && (
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Info className="h-3 w-3" />
              Base price: {formatPrice(selectedProc.startingPrice)} · Typical stay: {selectedProc.duration}
            </div>
          )}
        </div>

        {/* Destination */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-sky-500" />
            Destination Country
          </Label>
          <div className="grid grid-cols-5 gap-2">
            {availableDestinations.map((d) => {
              const proc = procedures.find(p => p.id === selectedProcedure)
              const isAvailable = !proc || (Array.isArray(proc.destinations) && (proc.destinations.length === 0 || proc.destinations.includes(d)))
              return (
                <button
                  key={d}
                  onClick={() => { onDestinationChange(d) }}
                  disabled={!isAvailable}
                  className={cn(
                    'px-2 py-2.5 rounded-lg text-xs font-semibold transition-all border',
                    destination === d
                      ? 'bg-gradient-to-br from-sky-500 to-sky-600 text-white border-transparent shadow-md'
                      : isAvailable
                        ? 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-600 border-slate-100 dark:border-slate-800 cursor-not-allowed line-through'
                  )}
                >
                  {d}
                </button>
              )
            })}
          </div>
        </div>

        {/* Room type */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-sky-500" />
            Room Type
          </Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {roomTypes.map((r) => (
              <button
                key={r.id}
                onClick={() => { onRoomTypeChange(r.id) }}
                className={cn(
                  'p-2.5 rounded-lg text-center transition-all border',
                  roomType === r.id
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-400 dark:border-sky-600'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700'
                )}
              >
                <div className="text-lg mb-0.5">{r.icon}</div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{r.label}</div>
                <div className="text-[10px] text-slate-400">{r.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Companions */}
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-sky-500" />
            Traveling With
          </Label>
          <div className="grid grid-cols-4 gap-2">
            {companionOptions.map((c) => (
              <button
                key={c.id}
                onClick={() => { onCompanionsChange(c.id) }}
                className={cn(
                  'px-2 py-2 rounded-lg text-xs font-medium transition-all border',
                  companions === c.id
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-400 dark:border-sky-600 text-sky-700 dark:text-sky-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-sky-300 dark:hover:border-sky-700'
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
            <Label className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-sky-500" />
              Duration of Stay
            </Label>
            <span className="text-sm font-bold text-sky-600 dark:text-sky-400">{days} days</span>
          </div>
          <input
            type="range"
            min={3}
            max={45}
            value={days}
            onChange={(e) => { onDaysChange(parseInt(e.target.value)) }}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>3 days</span>
            <span>15 days</span>
            <span>30 days</span>
            <span>45 days</span>
          </div>
        </div>

        {/* Calculate button */}
        <div className="flex gap-2 pt-2">
          <Button
            onClick={onCalculate}
            disabled={calculating || !selectedProcedure}
            className="flex-1 h-11 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold shadow-medical"
          >
            {calculating ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Calculating...
              </>
            ) : (
              <>
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Cost
              </>
            )}
          </Button>
          {result && (
            <Button
              onClick={onReset}
              variant="outline"
              className="border-slate-200 dark:border-slate-700"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
