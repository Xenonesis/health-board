import { describe, it, expect } from 'vitest'
import { formatPrice, formatPriceShort, cn } from '@/lib/utils'

describe('formatPrice', () => {
  it('formats INR correctly with Indian locale', () => {
    expect(formatPrice(150000, 'INR')).toBe('₹1,50,000')
  })

  it('formats USD correctly with INR to USD conversion', () => {
    expect(formatPrice(150000, 'USD')).toBe('$1,807')
  })

  it('formats small values correctly', () => {
    expect(formatPrice(500, 'INR')).toBe('₹500')
    expect(formatPrice(500, 'USD')).toBe('$6')
  })
  it('defaults to INR', () => {
    expect(formatPrice(1000)).toBe('₹1,000')
  })
})

describe('formatPriceShort', () => {
  it('formats INR in lakhs', () => {
    expect(formatPriceShort(150000, 'INR')).toBe('₹1.5L')
  })

  it('formats INR in crores', () => {
    expect(formatPriceShort(10000000, 'INR')).toBe('₹1.0Cr')
  })

  it('formats USD in thousands', () => {
    expect(formatPriceShort(35000 * 83, 'USD')).toBe('$35.0k')
  })

  it('formats USD in millions', () => {
    expect(formatPriceShort(2000000 * 83, 'USD')).toBe('$2.0M')
  })
})

describe('cn', () => {
  it('merges class names correctly', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2')
  })

  it('handles conditional classes', () => {
    expect(cn('base', false && 'hidden', 'visible')).toBe('base visible')
  })

  it('resolves Tailwind conflicts', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6')
  })
})
