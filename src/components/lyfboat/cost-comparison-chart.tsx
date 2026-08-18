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
  India: '#E85D42', // Terracotta Coral (Hero)
  Turkey: '#2D5A43', // Botanical Sage
  Thailand: '#D97706', // Warm Amber
  UAE: '#6366F1', // Indigo Slate
  Spain: '#8B5CF6', // Heather Purple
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
      <div className="bg-white dark:bg-[#1F1B16] border border-[#EFECE6] dark:border-white/10 rounded-2xl shadow-warm-card p-3 font-mono">
        <p className="font-bold text-xs text-[#1E1A14] dark:text-[#F4F0E8] mb-1">{label}</p>
        {payload.map((entry, idx: number) => (
          <p key={idx} className="text-xs" style={{ color: entry.color }}>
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
      const estimatedCost = Math.round(basePrice * multiplier * 1.15)
      const savings = Math.round((1 - multiplier / Math.max(...DESTINATIONS.map(d => destinationMultipliers[d]))) * 100)

      return {
        name: dest,
        cost: estimatedCost,
        savings: Math.abs(savings),
        fill: destinationColors[dest] || '#E85D42',
        isBestValue: multiplier === Math.min(...procDestinations.map(d => destinationMultipliers[d] || 1.0)),
      }
    }).sort((a, b) => a.cost - b.cost)
  }, [selectedProcedure, procedures])

  const bestValue = chartData.find(d => d.isBestValue)

  return (
    <section id="cost-comparison" className="py-20 lg:py-28 bg-[#FBF9F5] dark:bg-[#12100E] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#2D5A43] dark:text-[#366A50] font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle border border-[#EFECE6] dark:border-white/10">
            <BarChart3 className="h-3.5 w-3.5" />
            GLOBAL PRICING BENCHMARK
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-3 text-balance tracking-tight">
            Compare Treatment Costs Globally
          </h2>
          <p className="text-sm sm:text-base text-[#6E675F] dark:text-[#A69E94] text-balance leading-relaxed">
            Direct price analysis across major accredited medical destinations. Transparent savings of 60%–80% in India without compromising JCI safety standards.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="p-6 sm:p-10 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card">
            {/* Procedure selector */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42] shadow-subtle">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8]">Global Price Benchmark</h3>
                  <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">Select a procedure to compare real estimates</p>
                </div>
              </div>
              <select
                value={selectedProcedure}
                onChange={e => setSelectedProcedure(e.target.value)}
                className="w-full sm:w-80 h-12 px-4 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#E85D42] transition-all"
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
                  <div className="h-[360px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
                        barCategoryGap="25%"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#EFECE6" className="dark:opacity-10" vertical={false} />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12, fontWeight: 600, fill: '#1E1A14' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tickFormatter={(v) => formatPriceShort(v, 'INR')}
                          tick={{ fontSize: 11, fill: '#6E675F' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(232, 93, 66, 0.05)' }} />
                        <Bar
                          dataKey="cost"
                          radius={[12, 12, 0, 0]}
                          onMouseEnter={(data) => setActiveBar(data.name ?? null)}
                          onMouseLeave={() => setActiveBar(null)}
                        >
                          {chartData.map((entry, idx) => (
                            <Cell
                              key={idx}
                              fill={entry.fill}
                              opacity={activeBar && activeBar !== entry.name ? 0.5 : 1}
                            />
                          ))}
                          <LabelList
                            dataKey="cost"
                            position="top"
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            formatter={(v: any) => v != null ? formatPrice(Number(v)) : ''}
                            style={{ fontSize: '11px', fontWeight: 700, fill: '#1E1A14', fontFamily: 'monospace' }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Side panel - savings info */}
                <div className="space-y-4">
                  {bestValue && (
                    <Card className="p-5 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-[#2D5A43] text-white shadow-sage">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-2xl bg-white/10 flex items-center justify-center">
                          <IndianRupee className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/80">Best Global Value</div>
                          <div className="text-xl font-bold">{bestValue.name}</div>
                        </div>
                      </div>
                      <p className="text-xs text-white/90 font-mono mt-2">
                        Starting estimate: <strong className="text-white text-sm">{formatPrice(bestValue.cost)}</strong>
                      </p>
                    </Card>
                  )}

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold uppercase text-[#6E675F] dark:text-[#A69E94] tracking-wider px-1">
                      Destinations Overview
                    </h4>
                    {chartData.map((d) => (
                      <div
                        key={d.name}
                        className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] transition-colors cursor-default"
                        onMouseEnter={() => setActiveBar(d.name)}
                        onMouseLeave={() => setActiveBar(null)}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: d.fill }} />
                          <span className="text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">{d.name}</span>
                        </div>
                        <span className="text-xs font-bold font-mono text-[#1E1A14] dark:text-[#F4F0E8]">{formatPrice(d.cost)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10">
                    <div className="flex items-start gap-2.5">
                      <Info className="h-4 w-4 text-[#E85D42] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
                        Prices encompass hospital stay, surgery, surgeon fees, and standard diagnostics.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <BarChart3 className="h-12 w-12 text-[#A69E94] mx-auto mb-3" />
                <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">Select a procedure to view cost comparison</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  )
}
