'use client'

import { useState, useEffect, useMemo } from 'react'
import { Calculator, Heart, Plane, BedDouble, Users, Truck, Tag, RefreshCw, ArrowRight, Info, TrendingDown, IndianRupee, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useQuoteStore } from '@/lib/quote-store'
import { cn, formatPrice } from '@/lib/utils'

interface Procedure {
  id: string
  name: string
  category: string
  startingPrice: number
  destinations: string[]
  duration: string
}

interface CostResult {
  breakdown: {
    medical: number
    accommodation: number
    companions: number
    logistics: number
    discount: number
  }
  total: number
  currency: string
  procedure: string
  destination: string
  roomType: string
  days: number
  companions: string
  note: string
}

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

export function CostCalculator() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [calculating, setCalculating] = useState(false)

  const [selectedProcedure, setSelectedProcedure] = useState('')
  const [destination, setDestination] = useState('India')
  const [roomType, setRoomType] = useState('Private Room')
  const [companions, setCompanions] = useState('none')
  const [days, setDays] = useState(7)

  const [result, setResult] = useState<CostResult | null>(null)
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR')
  const { openModal } = useQuoteStore()

  useEffect(() => {
    fetch('/api/procedures')
      .then(r => r.json())
      .then(data => {
        const procs = (data.procedures || []).map((p: Procedure & { destinations: string }) => ({
          ...p,
          destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations as string || '[]'),
        }))
        procs.sort((a: Procedure, b: Procedure) => a.name.localeCompare(b.name))
        setProcedures(procs)
        if (procs.length > 0) setSelectedProcedure(procs[0].id)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Filter destinations based on selected procedure availability
  const availableDestinations = useMemo(() => {
    const proc = procedures.find(p => p.id === selectedProcedure)
    if (!proc) return destinations
    const procDest = Array.isArray(proc.destinations) ? proc.destinations : []
    if (procDest.length === 0) return destinations
    // Show procedure destinations first, then others
    return [...procDest.filter(d => destinations.includes(d)), ...destinations.filter(d => !procDest.includes(d))]
  }, [selectedProcedure, procedures])

  const calculate = async () => {
    if (!selectedProcedure) return
    setCalculating(true)
    try {
      const res = await fetch('/api/cost-calculator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ procedureId: selectedProcedure, destination, roomType, companions, days, currency }),
      })
      const data = await res.json()
      setResult(data)
    } catch {
      // ignore
    } finally {
      setCalculating(false)
    }
  }

  const reset = () => {
    setResult(null)
    if (procedures.length > 0) {
      setSelectedProcedure(procedures[0].id)
      setDestination('India')
      setRoomType('Private Room')
      setCompanions('none')
      setDays(7)
    }
  }

  const selectedProc = procedures.find(p => p.id === selectedProcedure)

  return (
    <section id="cost-calculator" className="py-16 lg:py-24 bg-gradient-to-b from-sky-50/50 to-white dark:from-slate-950 dark:to-slate-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-sky-200/20 dark:bg-sky-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-200/20 dark:bg-cyan-900/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Calculator className="h-3.5 w-3.5" />
            COST CALCULATOR
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Estimate Your Treatment Cost
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Get an instant estimate for your medical treatment abroad. Transparent pricing with no hidden fees.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 items-start">
          {/* Calculator form */}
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
                    onClick={() => { setCurrency('INR'); setResult(null) }}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                      currency === 'INR'
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-sky-600 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <IndianRupee className="h-3 w-3" /> INR
                  </button>
                  <button
                    onClick={() => { setCurrency('USD'); setResult(null) }}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${
                      currency === 'USD'
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-sky-600 border border-slate-200 dark:border-slate-700'
                    }`}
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
                  onChange={(e) => { setSelectedProcedure(e.target.value); setResult(null) }}
                  className="w-full h-11 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all"
                >
                  {loading && <option>Loading procedures...</option>}
                  {!loading && procedures.map((p) => (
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
                        onClick={() => { setDestination(d); setResult(null) }}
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
                      onClick={() => { setRoomType(r.id); setResult(null) }}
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
                      onClick={() => { setCompanions(c.id); setResult(null) }}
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
                  onChange={(e) => { setDays(parseInt(e.target.value)); setResult(null) }}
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
                  onClick={calculate}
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
                    onClick={reset}
                    variant="outline"
                    className="border-slate-200 dark:border-slate-700"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Result panel */}
          <div className="lg:sticky lg:top-24">
            {result ? (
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
                    {formatPrice(result.total, currency as 'INR' | 'USD')}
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
                        item.isDiscount ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                      )}>
                        {item.isDiscount ? '-' : ''}{formatPrice(item.value, currency as 'INR' | 'USD')}
                      </span>
                    </div>
                  ))}

                  {/* Total */}
                  <div className="flex items-center justify-between pt-3 mt-2 border-t-2 border-slate-200 dark:border-slate-700">
                    <span className="font-bold text-slate-900 dark:text-white">Grand Total</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-sky-600 bg-clip-text text-transparent">
                      {formatPrice(result.total, currency as 'INR' | 'USD')}
                    </span>
                  </div>

                  {/* Note */}
                  <div className="flex gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 mt-4">
                    <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">{result.note}</p>
                  </div>

                  {/* CTA */}
                  <Button
                    onClick={() => openModal(result.procedure)}
                    className="w-full h-11 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold mt-2"
                  >
                    Get Exact Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ) : (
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
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
