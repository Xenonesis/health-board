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

/** Format price: ₹1,50,000 or $150,000 */
export function formatPrice(amount: number, currency: CurrencyCode = 'INR'): string {
  const cfg = CURRENCIES[currency]
  return cfg.symbol + amount.toLocaleString(cfg.locale)
}

/** Compact format: ₹1.5L or $150k */
export function formatPriceShort(amount: number, currency: CurrencyCode = 'INR'): string {
  if (currency === 'INR') {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}k`
    return `₹${amount}`
  }
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`
  if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}k`
  return `$${amount}`
}
