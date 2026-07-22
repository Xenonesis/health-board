'use client'

import { useState, useEffect, useMemo } from 'react'
import { Calculator } from 'lucide-react'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { CalculatorForm } from '@/components/lyfboat/calculator-form'
import { CostResultPanel } from '@/components/lyfboat/cost-result-panel'
import { useQuoteStore } from '@/lib/quote-store'
import type { Procedure, CostResult } from '@/lib/types'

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

  return (
    <SectionWrapper
      id="cost-calculator"
      badge="COST CALCULATOR"
      badgeIcon={<Calculator className="h-3.5 w-3.5" />}
      title="Estimate Your Treatment Cost"
      description="Get an instant estimate for your medical treatment abroad. Transparent pricing with no hidden fees."
      variant="sky"
      decorated
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6 items-start">
        <CalculatorForm
          procedures={procedures}
          proceduresLoading={loading}
          selectedProcedure={selectedProcedure}
          onProcedureChange={(v) => { setSelectedProcedure(v); setResult(null) }}
          destination={destination}
          onDestinationChange={(v) => { setDestination(v); setResult(null) }}
          roomType={roomType}
          onRoomTypeChange={(v) => { setRoomType(v); setResult(null) }}
          companions={companions}
          onCompanionsChange={(v) => { setCompanions(v); setResult(null) }}
          days={days}
          onDaysChange={(v) => { setDays(v); setResult(null) }}
          currency={currency}
          onCurrencyChange={(v) => { setCurrency(v); setResult(null) }}
          calculating={calculating}
          result={result}
          onCalculate={calculate}
          onReset={reset}
        />
        <CostResultPanel
          result={result}
          currency={currency}
          onOpenQuote={(proc) => openModal(proc)}
        />
      </div>
    </SectionWrapper>
  )
}
