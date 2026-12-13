import { USD_TO_INR_RATE, type CurrencyCode } from './utils'

/**
 * A Procedure row carries `startingPrice` with `priceCurrency` plus an optional
 * `inrPrice`. In the seeded data `startingPrice` is the USD figure and
 * `inrPrice` the rupee figure, so every display must go through these helpers
 * instead of treating `startingPrice` as rupees.
 */
export interface ProcedurePriceRecord {
  startingPrice: number
  inrPrice?: number | null
  priceCurrency?: string | null
}

function toNumber(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(num) && num > 0 ? num : 0
}

export function procedurePriceInr(procedure: ProcedurePriceRecord): number {
  const inr = toNumber(procedure.inrPrice)
  if (inr > 0) return inr
  const starting = toNumber(procedure.startingPrice)
  const code = (procedure.priceCurrency || 'USD').toUpperCase()
  return code === 'INR' ? starting : Math.round(starting * USD_TO_INR_RATE)
}

export function procedurePriceUsd(procedure: ProcedurePriceRecord): number {
  const code = (procedure.priceCurrency || 'USD').toUpperCase()
  const starting = toNumber(procedure.startingPrice)
  if (code === 'USD' && starting > 0) return Math.round(starting)
  return Math.round(procedurePriceInr(procedure) / USD_TO_INR_RATE)
}

/** Display a procedure price in the requested currency. */
export function formatProcedurePrice(
  procedure: ProcedurePriceRecord,
  currency: CurrencyCode = 'INR'
): string {
  if (currency === 'USD') {
    const usd = procedurePriceUsd(procedure)
    return `$${Math.round(usd).toLocaleString('en-US')}`
  }
  return `₹${Math.round(procedurePriceInr(procedure)).toLocaleString('en-IN')}`
}
