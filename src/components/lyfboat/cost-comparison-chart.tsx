'use client'

import { useState, useEffect, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'
import { TrendingDown, BarChart3, IndianRupee, Info } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn, formatPrice, formatPriceShort } from '@/lib/utils'

interface ChartPayload {
  name: string
  value: number
  color: string
  fill: string
}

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
  India: '#1a9fde',
  Turkey: '#10b981',
  Thailand: '#8b5cf6',
  UAE: '#f59e0b',
  Spain: '#ef4444',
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
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3">
        <p className="font-bold text-sm text-slate-900 dark:text-white mb-1">{label}</p>
        {payload.map((entry, idx: number) => (
          <p key={idx} className="text-sm" style={{ color: entry.color }}>
            <span className="font-semibold">{entry.name}:</span> {formatPrice(entry.value)}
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
  const [activeBar, setActiveBar] = useState<string | null>(null)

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
      const estimatedCost = Math.round(basePrice * multiplier * 1.15) // private room multiplier
      const savings = Math.round((1 - multiplier / Math.max(...DESTINATIONS.map(d => destinationMultipliers[d]))) * 100)

      return {
        name: dest,
        cost: estimatedCost,
        savings: Math.abs(savings),
        fill: destinationColors[dest] || '#1a9fde',
        isBestValue: multiplier === Math.min(...procDestinations.map(d => destinationMultipliers[d] || 1.0)),
      }
    }).sort((a, b) => a.cost - b.cost)
  }, [selectedProcedure, procedures])

  const bestValue = chartData.find(d => d.isBestValue)

  return (
    <section id="cost-comparison" className="py-16 lg:py-24 bg-gradient-to-b from-sky-50/50 to-white dark:from-slate-950 dark:to-slate-900 relative overflow-hidden">
      <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-100/20 dark:bg-emerald-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-sky-100/20 dark:bg-sky-900/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-3">
            <BarChart3 className="h-3.5 w-3.5" />
            COST COMPARISON
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Compare Treatment Costs Across Destinations
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            See how prices vary across countries. Save up to 70% compared to US prices with no compromise on quality.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="p-6 lg:p-8 border-slate-100 dark:border-slate-800 shadow-lg">
            {/* Procedure selector */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                  <TrendingDown className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">Cost Comparison</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Select a procedure to compare prices</p>
                </div>
              </div>
              <select
                value={selectedProcedure}
                onChange={e => setSelectedProcedure(e.target.value)}
                className="w-full sm:w-72 h-11 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
              >
                {loading && <option>Loading procedures...</option>}
                {!loading && procedures.map(p => (
                  <option key={p.id} value={p.id}>{p.name} — from {formatPrice(p.startingPrice)}</option>
                ))}
              </select>
            </div>

            {/* Chart */}
            {chartData.length > 0 ? (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                        barCategoryGap="25%"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12, fontWeight: 600 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tickFormatter={(v) => formatPriceShort(v, 'INR')}
                          tick={{ fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                        <Bar
                          dataKey="cost"
                          radius={[8, 8, 0, 0]}
                          onMouseEnter={(data) => setActiveBar(data.name ?? null)}
                          onMouseLeave={() => setActiveBar(null)}
                        >
                          {chartData.map((entry, idx) => (
                            <Cell
                              key={idx}
                              fill={entry.fill}
                              opacity={activeBar && activeBar !== entry.name ? 0.6 : 1}
                            />
                          ))}
                          <LabelList
                            dataKey="cost"
                            position="top"
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            formatter={(v: any) => v != null ? formatPrice(Number(v)) : ''}
                            style={{ fontSize: '11px', fontWeight: 600, fill: '#64748b' }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Side panel - savings info */}
                <div className="space-y-4">
                  {bestValue && (
                    <Card className="p-4 border-emerald-100 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center">
                          <IndianRupee className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Best Value</div>
                          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{bestValue.name}</div>
                        </div>
                      </div>
                      <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80">
                        Estimated cost: <strong>{formatPrice(bestValue.cost)}</strong>
                      </p>
                    </Card>
                  )}

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">All Destinations</h4>
                    {chartData.map((d) => (
                      <div
                        key={d.name}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-default"
                        onMouseEnter={() => setActiveBar(d.name)}
                        onMouseLeave={() => setActiveBar(null)}
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: d.fill }} />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{d.name}</span>
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{formatPrice(d.cost)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/50">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-700 dark:text-amber-400">
                        Prices are estimates including treatment, accommodation, and logistics. Final costs may vary based on individual case complexity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <BarChart3 className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500 dark:text-slate-400">Select a procedure to view cost comparison</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
