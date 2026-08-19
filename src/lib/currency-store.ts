import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CurrencyCode = 'USD' | 'INR'

interface CurrencyState {
  currency: CurrencyCode
  setCurrency: (currency: CurrencyCode) => void
  toggleCurrency: () => void
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: 'USD',
      setCurrency: (currency: CurrencyCode) => set({ currency }),
      toggleCurrency: () =>
        set((state) => ({ currency: state.currency === 'USD' ? 'INR' : 'USD' })),
    }),
    {
      name: 'mediserve-currency-store',
    }
  )
)
