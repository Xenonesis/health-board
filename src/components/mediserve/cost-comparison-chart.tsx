'use client'

import { useState, useEffect, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'
import { TrendingDown, BarChart3, Info } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatPrice, formatPriceShort, convertToCurrency } from '@/lib/utils'

interface CustomTooltipProps {
  active?: boolean
  payload?: { name: string; value: number; color: string; fill: string }[]
  label?: string
  currency: 'USD' | 'INR'
}

interface Procedure {
  id: string
  name: string
  startingPrice: number
  destinations: string[]
}

const DESTINATIONS = ['India', 'Turkey', 'Thailand', 'UAE', 'Spain']

const destinationColors: Record<string, string> = {
  India: '#080808', // Primary Ink / Best Value
  Turkey: '#3b89ff', // Accent Blue
  Thailand: '#ff6b00', // Accent Orange
  UAE: '#7a3dff', // Accent Purple
  Spain: '#ed52cb', // Accent Pink
}

const destinationMultipliers: Record<string, number> = {
  India: 1.0,
  Turkey: 1.25,
  Thailand: 1.35,
  UAE: 1.6,
  Spain: 1.9,
}

const CustomTooltip = ({ active, payload, label, currency }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const rawVal = payload[0]?.value || 0
    return (
      <div className="bg-card border border-border rounded-[4px] shadow-layered p-3 font-mono text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((entry, idx: number) => (
          <p key={idx} className="text-xs" style={{ color: entry.color }}>
            <span className="font-medium">{entry.name}:</span>{' '}
            {currency === 'USD' ? `$${rawVal.toLocaleString('en-US')}` : `₹${rawVal.toLocaleString('en-IN')}`}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function CostComparisonChart() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [selectedProcedure, setSelectedProcedure] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const { currency } = useCurrencyStore()

  useEffect(() => {
    fetch('/api/procedures')
      .then(r => r.json())
      .then(data => {
        const procs = (data.procedures || []).map((p: Procedure & { destinations: string }) => ({
          ...p,
          destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations || '[]'),
        }))
        procs.sort((a: Procedure, b: Procedure) => a.name.localeCompare(b.name))
        setProcedures(procs)
        if (procs.length > 0) setSelectedProcedure(procs[0].id)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const chartData = useMemo(() => {
    const proc = procedures.find(p => p.id === selectedProcedure)
    if (!proc) return []

    // Convert base price to active currency
    const basePrice = currency === 'USD' ? convertToCurrency(proc.startingPrice, 'USD') : proc.startingPrice

    return DESTINATIONS.map(country => {
      const mult = destinationMultipliers[country] ?? 1.5
      const cost = Math.round(basePrice * mult)
      return {
        country,
        cost,
        fill: destinationColors[country] || '#64748b',
        savings: country === 'India' ? 'Best Price' : `+${Math.round((mult - 1) * 100)}%`,
      }
    })
  }, [selectedProcedure, procedures, currency])

  const selectedProc = procedures.find(p => p.id === selectedProcedure)
  const indiaCost = chartData.find(d => d.country === 'India')?.cost || 0
  const maxCost = chartData.find(d => d.country === 'Spain')?.cost || 0
  const savingsPct = maxCost > 0 ? Math.round(((maxCost - indiaCost) / maxCost) * 100) : 0

  return (
    <section className="py-16 md:py-24 bg-[#fafafa] dark:bg-[#0c0c0c] border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground mb-4">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>GLOBAL HEALTHCARE BENCHMARK</span>
          </div>
          <h2 className="font-display-lg text-foreground mb-3">
            Cross-Border Price Transparency
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Compare verified surgical packages in {currency === 'USD' ? 'USD ($)' : 'INR (₹)'} across accredited medical destinations. India offers world-class clinical outcomes at 40–80% lower cost.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Controls & Procedure Selector */}
          <div className="p-6 rounded-[8px] border border-border bg-card shadow-layered space-y-5">
            <div>
              <label className="text-xs font-semibold text-foreground uppercase tracking-wider block mb-2 font-mono">
                Select Treatment Category
              </label>
              {loading ? (
                <div className="h-10 rounded-[4px] bg-muted animate-pulse" />
              ) : (
                <select
                  value={selectedProcedure}
                  onChange={e => setSelectedProcedure(e.target.value)}
                  className="w-full h-11 px-3.5 text-xs font-medium rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none text-foreground transition-colors cursor-pointer"
                >
                  {procedures.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Savings Callout Stat */}
            <div className="p-4 rounded-[4px] bg-[#00d722]/10 border border-[#00d722]/30 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#008f17] dark:text-[#00d722]">
                <TrendingDown className="h-4 w-4" />
                <span>Up to {savingsPct}% Cost Savings</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Treatment in India for {selectedProc?.name || 'this procedure'} saves you up to{' '}
                <strong className="text-foreground">
                  {currency === 'USD'
                    ? `$${(maxCost - indiaCost).toLocaleString('en-US')}`
                    : `₹${(maxCost - indiaCost).toLocaleString('en-IN')}`}
                </strong>{' '}
                compared to European private hospitals.
              </p>
            </div>

            {/* Price Legend */}
            <div className="space-y-2 pt-2 border-t border-border">
              <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase">
                Est. Price Index ({currency})
              </span>
              <div className="space-y-1.5 font-mono text-xs">
                {chartData.map(item => (
                  <div key={item.country} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                      <span className="text-foreground">{item.country}</span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {currency === 'USD' ? `$${item.cost.toLocaleString('en-US')}` : `₹${item.cost.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recharts Bar Chart View */}
          <div className="lg:col-span-2 p-6 rounded-[8px] border border-border bg-card shadow-layered">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-border">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {selectedProc?.name || 'Procedure'} — Comparative Price Band
                </h3>
                <span className="text-[11px] text-muted-foreground">
                  Normalized hospital pricing including surgeon fees, operating room &amp; 5-day inpatient stay
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded-[2px] bg-muted border border-border">
                <Info className="h-3 w-3" />
                <span>{currency}</span>
              </div>
            </div>

            <div className="h-72 sm:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" className="dark:stroke-[#262626]" vertical={false} />
                  <XAxis
                    dataKey="country"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: 'currentColor' }}
                    className="text-foreground font-mono"
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={v => (currency === 'USD' ? `$${(v / 1000).toFixed(0)}k` : `₹${(v / 100000).toFixed(1)}L`)}
                    className="text-muted-foreground font-mono"
                  />
                  <Tooltip content={<CustomTooltip currency={currency} />} />
                  <Bar dataKey="cost" name="Estimated Package" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="savings"
                      position="top"
                      className="text-[10px] font-mono font-semibold fill-foreground"
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
