import { create } from 'zustand'

interface HospitalForCompare {
  id: string
  name: string
  location: string
  country: string
  image: string
  rating: number
  reviews: number
  specialities: string[]
  description: string
}

interface CompareState {
  selected: HospitalForCompare[]
  isPanelOpen: boolean
  toggle: (hospital: HospitalForCompare) => void
  remove: (id: string) => void
  clear: () => void
  openPanel: () => void
  closePanel: () => void
  isSelected: (id: string) => boolean
}

export const useCompareStore = create<CompareState>((set, get) => ({
  selected: [],
  isPanelOpen: false,
  toggle: (hospital) => {
    const { selected } = get()
    if (selected.find(h => h.id === hospital.id)) {
      set({ selected: selected.filter(h => h.id !== hospital.id) })
    } else if (selected.length < 3) {
      set({ selected: [...selected, hospital], isPanelOpen: true })
    }
  },
  remove: (id) => set((s) => ({ selected: s.selected.filter(h => h.id !== id) })),
  clear: () => set({ selected: [], isPanelOpen: false }),
  openPanel: () => set({ isPanelOpen: true }),
  closePanel: () => set({ isPanelOpen: false }),
  isSelected: (id) => get().selected.some(h => h.id === id),
}))
