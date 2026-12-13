import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type CurrencyCode = 'INR' | 'USD'

export const USD_TO_INR_RATE = 83

export const CURRENCIES: Record<CurrencyCode, { symbol: string; locale: string; rate: number }> = {
  USD: { symbol: '$', locale: 'en-US', rate: 1 },
  INR: { symbol: '₹', locale: 'en-IN', rate: 83 },
}

/** Convert INR base amount to target currency amount */
export function convertToCurrency(amountInInr: number | null | undefined, targetCurrency: CurrencyCode = 'USD'): number {
  const num = typeof amountInInr === 'number' && !isNaN(amountInInr) ? amountInInr : (Number(amountInInr) || 0)
  if (targetCurrency === 'USD') {
    return Math.round(num / USD_TO_INR_RATE)
  }
  return num
}

/** Format an amount that is already expressed in the target currency (no conversion). */
export function formatAmount(amount: number | null | undefined, currency: CurrencyCode = 'INR'): string {
  const num = typeof amount === 'number' && !isNaN(amount) ? amount : Number(amount) || 0
  if (currency === 'USD') return `$${Math.round(num).toLocaleString('en-US')}`
  return `₹${Math.round(num).toLocaleString('en-IN')}`
}

/** Format price safely with proper currency conversion: ₹3,50,000 or $4,216 */
export function formatPrice(amountInInr?: number | null, currency: CurrencyCode = 'INR'): string {
  const num = typeof amountInInr === 'number' && !isNaN(amountInInr) ? amountInInr : (Number(amountInInr) || 0)
  if (currency === 'USD') {
    const usdAmount = Math.round(num / USD_TO_INR_RATE)
    return `$${usdAmount.toLocaleString('en-US')}`
  }
  return `₹${num.toLocaleString('en-IN')}`
}

/** Compact format: ₹3.5L or $4.2k */
export function formatPriceShort(amountInInr?: number | null, currency: CurrencyCode = 'INR'): string {
  const num = typeof amountInInr === 'number' && !isNaN(amountInInr) ? amountInInr : (Number(amountInInr) || 0)
  if (currency === 'USD') {
    const usd = Math.round(num / USD_TO_INR_RATE)
    if (usd >= 1000000) return `$${(usd / 1000000).toFixed(1)}M`
    if (usd >= 1000) return `$${(usd / 1000).toFixed(1)}k`
    return `$${usd}`
  }
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`
  if (num >= 1000) return `₹${(num / 1000).toFixed(0)}k`
  return `₹${num}`
}
