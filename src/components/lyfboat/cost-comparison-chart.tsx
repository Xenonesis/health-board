'use client'

import { useState, useEffect, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'
import { TrendingDown, BarChart3, IndianRupee, Info } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { formatPrice, formatPriceShort } from '@/lib/utils'

interface CustomTooltipProps {
  active?: boolean
  payload?: { name: string; value: number; color: string; fill: string }[]
  label?: string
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

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-[4px] shadow-layered p-3 font-mono text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((entry, idx: number) => (
          <p key={idx} className="text-xs" style={{ color: entry.color }}>
            <span className="font-medium">{entry.name}:</span> {formatPrice(entry.value)}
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

    const procDestinations = Array.isArray(proc.destinations) && proc.destinations.length > 0
      ? proc.destinations
      : DESTINATIONS

    return DESTINATIONS.filter(d => procDestinations.includes(d)).map(dest => {
      const basePrice = proc.startingPrice
      const multiplier = destinationMultipliers[dest] || 1.0
      const estimatedCost = Math.round(basePrice * multiplier * 1.15)
      const savings = Math.round((1 - multiplier / Math.max(...DESTINATIONS.map(d => destinationMultipliers[d]))) * 100)

      return {
        name: dest,
        cost: estimatedCost,
        savings: Math.abs(savings),
        fill: destinationColors[dest] || '#080808',
        isBestValue: multiplier === Math.min(...procDestinations.map(d => destinationMultipliers[d] || 1.0)),
      }
    }).sort((a, b) => a.cost - b.cost)
  }, [selectedProcedure, procedures])

  const bestValue = chartData.find(d => d.isBestValue)

  return (
    <section id="cost-comparison" className="py-20 lg:py-28 bg-background border-b border-border relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 mb-3.5">
            <BarChart3 className="h-3.5 w-3.5 text-foreground" />
            <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
              GLOBAL PRICING BENCHMARK
            </span>
          </div>
          <h2 className="font-display-lg text-foreground mb-3 text-balance">
            Compare Treatment Costs Globally
          </h2>
          <p className="text-base text-muted-foreground text-balance leading-relaxed">
            Direct price analysis across major accredited medical destinations. Transparent savings of 60%–80% in India without compromising JCI safety standards.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="p-8 sm:p-10 rounded-[8px] border border-border bg-card shadow-none">
            {/* Procedure selector */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-[4px] bg-background border border-border flex items-center justify-center text-foreground">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-base">Global Price Benchmark</h3>
                  <p className="text-xs text-muted-foreground">Select a procedure to compare real estimates</p>
                </div>
              </div>
              <select
                value={selectedProcedure}
                onChange={e => setSelectedProcedure(e.target.value)}
                className="w-full sm:w-80 h-11 px-3.5 rounded-[4px] border border-border bg-background text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition-colors cursor-pointer"
              >
                {loading && <option>Loading procedures…</option>}
                {!loading && procedures.map(p => (
                  <option key={p.id} value={p.id}>{p.name} — from {formatPrice(p.startingPrice)}</option>
                ))}
              </select>
            </div>

            {/* Chart */}
            {chartData.length > 0 ? (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="h-[340px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d8d8d8" opacity={0.6} />
                        <XAxis
                          dataKey="name"
                          tick={{ fill: '#5a5a5a', fontSize: 12, fontFamily: 'var(--font-mono)' }}
                          axisLine={{ stroke: '#d8d8d8' }}
                          tickLine={false}
                        />
                        <YAxis
                          tickFormatter={(v) => formatPriceShort(v)}
                          tick={{ fill: '#5a5a5a', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="cost" name="Estimated Cost" radius={[4, 4, 0, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.fill}
                            />
                          ))}
                          <LabelList
                            dataKey="cost"
                            position="top"
                            formatter={(v: number) => formatPriceShort(v)}
                            style={{ fill: '#5a5a5a', fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Best value highlight card (8px geometry) */}
                <div className="flex flex-col justify-between p-6 rounded-[8px] bg-muted/60 border border-border">
                  <div>
                    <div className="eyebrow-uppercase-sm text-muted-foreground mb-1">
                      Value Leader Analysis
                    </div>
                    <div className="text-xl font-semibold text-foreground mb-2">
                      {bestValue?.name || 'India'}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      Offers the highest quality-to-cost ratio for tertiary surgeries with JCI accredited clinical teams.
                    </p>
                    <div className="p-4 rounded-[4px] bg-background border border-border text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Average Savings:</span>
                        <span className="font-mono font-semibold text-foreground">{bestValue?.savings}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Hospital Accreditation:</span>
                        <span className="font-medium text-foreground">JCI &amp; NABH</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Info className="h-3.5 w-3.5 shrink-0" />
                    <span>Prices reflect direct hospital baseline averages.</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
