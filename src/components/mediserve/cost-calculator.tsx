'use client'

import { useState, useEffect, useCallback } from 'react'
import { Calculator } from 'lucide-react'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { CalculatorForm } from '@/components/mediserve/calculator-form'
import { CostResultPanel } from '@/components/mediserve/cost-result-panel'
import { useQuoteStore } from '@/lib/quote-store'
import { useCurrencyStore } from '@/lib/currency-store'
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
  const { currency, setCurrency } = useCurrencyStore()
  const { openModal } = useQuoteStore()

  const calculateWithParams = useCallback(
    async (procId: string, dest: string, room: string, comp: string, d: number, curr: 'INR' | 'USD') => {
      if (!procId) return
      setCalculating(true)
      try {
        const res = await fetch('/api/cost-calculator', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ procedureId: procId, destination: dest, roomType: room, companions: comp, days: d, currency: curr }),
        })
        const data = await res.json()
        setResult(data)
      } catch {
        // ignore
      } finally {
        setCalculating(false)
      }
    },
    []
  )

  useEffect(() => {
    fetch('/api/procedures')
      .then((r) => r.json())
      .then((data) => {
        const procs = (data.procedures || []).map((p: Procedure & { destinations: string }) => ({
          ...p,
          destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse((p.destinations as string) || '[]'),
        }))
        procs.sort((a: Procedure, b: Procedure) => a.name.localeCompare(b.name))
        setProcedures(procs)
        if (procs.length > 0) {
          const firstProc = procs[0].id
          setSelectedProcedure(firstProc)
          calculateWithParams(firstProc, 'India', 'Private Room', 'none', 7, currency)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [calculateWithParams, currency])

  // Recalculate whenever currency changes globally
  useEffect(() => {
    if (selectedProcedure) {
      calculateWithParams(selectedProcedure, destination, roomType, companions, days, currency)
    }
  }, [currency, selectedProcedure, destination, roomType, companions, days, calculateWithParams])

  const handleProcedureChange = (id: string) => {
    setSelectedProcedure(id)
    calculateWithParams(id, destination, roomType, companions, days, currency)
  }

  const handleDestinationChange = (dest: string) => {
    setDestination(dest)
    calculateWithParams(selectedProcedure, dest, roomType, companions, days, currency)
  }

  const handleRoomTypeChange = (room: string) => {
    setRoomType(room)
    calculateWithParams(selectedProcedure, destination, room, companions, days, currency)
  }

  const handleCompanionsChange = (comp: string) => {
    setCompanions(comp)
    calculateWithParams(selectedProcedure, destination, roomType, comp, days, currency)
  }

  const handleDaysChange = (d: number) => {
    setDays(d)
    calculateWithParams(selectedProcedure, destination, roomType, companions, d, currency)
  }

  const handleCurrencyChange = (curr: 'INR' | 'USD') => {
    setCurrency(curr)
    calculateWithParams(selectedProcedure, destination, roomType, companions, days, curr)
  }

  const calculate = () => {
    calculateWithParams(selectedProcedure, destination, roomType, companions, days, currency)
  }

  const reset = () => {
    if (procedures.length > 0) {
      const firstProc = procedures[0].id
      setSelectedProcedure(firstProc)
      setDestination('India')
      setRoomType('Private Room')
      setCompanions('none')
      setDays(7)
      calculateWithParams(firstProc, 'India', 'Private Room', 'none', 7, currency)
    }
  }

  return (
    <SectionWrapper
      id="cost-calculator"
      badge="COST CALCULATOR"
      badgeIcon={<Calculator className="h-3.5 w-3.5" />}
      title="Estimate Your Treatment Cost"
      description={`Get an instant estimate for your medical treatment in India in ${currency === 'USD' ? 'USD ($)' : 'INR (₹)'}. Transparent pricing with zero hidden markups.`}
      variant="white"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
        <CalculatorForm
          procedures={procedures}
          proceduresLoading={loading}
          selectedProcedure={selectedProcedure}
          onProcedureChange={handleProcedureChange}
          destination={destination}
          onDestinationChange={handleDestinationChange}
          roomType={roomType}
          onRoomTypeChange={handleRoomTypeChange}
          companions={companions}
          onCompanionsChange={handleCompanionsChange}
          days={days}
          onDaysChange={handleDaysChange}
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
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
