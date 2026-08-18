import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type CurrencyCode = 'INR' | 'USD'

export const CURRENCIES: Record<CurrencyCode, { symbol: string; locale: string; rate: number }> = {
  INR: { symbol: '₹', locale: 'en-IN', rate: 83 },
  USD: { symbol: '$', locale: 'en-US', rate: 1 },
}

/** Format price safely: ₹1,50,000 or $150,000 */
export function formatPrice(amount?: number | null, currency: CurrencyCode = 'INR'): string {
  const cfg = CURRENCIES[currency] || CURRENCIES.INR
  const num = typeof amount === 'number' && !isNaN(amount) ? amount : (Number(amount) || 0)
  return cfg.symbol + num.toLocaleString(cfg.locale || 'en-IN')
}

/** Compact format: ₹1.5L or $150k */
export function formatPriceShort(amount?: number | null, currency: CurrencyCode = 'INR'): string {
  const num = typeof amount === 'number' && !isNaN(amount) ? amount : (Number(amount) || 0)
  if (currency === 'INR') {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`
    if (num >= 1000) return `₹${(num / 1000).toFixed(0)}k`
    return `₹${num}`
  }
  if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `$${(num / 1000).toFixed(0)}k`
  return `$${num}`
}
