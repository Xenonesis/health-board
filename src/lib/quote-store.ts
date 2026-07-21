import { create } from 'zustand'

interface QuoteState {
  isOpen: boolean
  prefillProcedure: string
  openModal: (procedure?: string) => void
  closeModal: () => void
}

export const useQuoteStore = create<QuoteState>((set) => ({
  isOpen: false,
  prefillProcedure: '',
  openModal: (procedure = '') => set({ isOpen: true, prefillProcedure: procedure }),
  closeModal: () => set({ isOpen: false, prefillProcedure: '' }),
}))
