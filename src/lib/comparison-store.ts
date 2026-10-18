import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface HospitalComparisonItem {
  id: string
  name: string
  location: string
  country: string
  accreditations?: string
  rating?: number
  reviews?: number
  totalBeds?: number
  icuBeds?: number
  established?: number
  specialities?: string[]
  airportDistance?: string
  image?: string
  estCostMin?: number
  description?: string
}

export interface DoctorComparisonItem {
  id: string
  name: string
  speciality: string
  hospital: string
  experienceYears?: number
  rating?: number
  reviews?: number
  surgeriesCount?: string
  qualifications?: string
  image?: string
  turnaroundHours?: string
}

interface ComparisonState {
  hospitals: HospitalComparisonItem[]
  doctors: DoctorComparisonItem[]
  isModalOpen: boolean
  activeType: 'hospitals' | 'doctors'
  
  // Hospital actions
  addHospital: (hospital: HospitalComparisonItem) => boolean
  removeHospital: (id: string) => void
  toggleHospital: (hospital: HospitalComparisonItem) => boolean
  clearHospitals: () => void
  
  // Doctor actions
  addDoctor: (doctor: DoctorComparisonItem) => boolean
  removeDoctor: (id: string) => void
  toggleDoctor: (doctor: DoctorComparisonItem) => boolean
  clearDoctors: () => void
  
  // Modal control
  openComparison: (type?: 'hospitals' | 'doctors') => void
  closeComparison: () => void
  setActiveType: (type: 'hospitals' | 'doctors') => void
}

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      hospitals: [],
      doctors: [],
      isModalOpen: false,
      activeType: 'hospitals',

      addHospital: (hospital) => {
        const { hospitals } = get()
        if (hospitals.some((h) => h.id === hospital.id)) return false
        if (hospitals.length >= 3) return false
        set({ hospitals: [...hospitals, hospital], activeType: 'hospitals' })
        return true
      },

      removeHospital: (id) => {
        set((state) => ({
          hospitals: state.hospitals.filter((h) => h.id !== id),
        }))
      },

      toggleHospital: (hospital) => {
        const { hospitals } = get()
        if (hospitals.some((h) => h.id === hospital.id)) {
          set({ hospitals: hospitals.filter((h) => h.id !== hospital.id) })
          return false
        }
        if (hospitals.length >= 3) return false
        set({ hospitals: [...hospitals, hospital], activeType: 'hospitals' })
        return true
      },

      clearHospitals: () => set({ hospitals: [] }),

      addDoctor: (doctor) => {
        const { doctors } = get()
        if (doctors.some((d) => d.id === doctor.id)) return false
        if (doctors.length >= 3) return false
        set({ doctors: [...doctors, doctor], activeType: 'doctors' })
        return true
      },

      removeDoctor: (id) => {
        set((state) => ({
          doctors: state.doctors.filter((d) => d.id !== id),
        }))
      },

      toggleDoctor: (doctor) => {
        const { doctors } = get()
        if (doctors.some((d) => d.id === doctor.id)) {
          set({ doctors: doctors.filter((d) => d.id !== doctor.id) })
          return false
        }
        if (doctors.length >= 3) return false
        set({ doctors: [...doctors, doctor], activeType: 'doctors' })
        return true
      },

      clearDoctors: () => set({ doctors: [] }),

      openComparison: (type) => {
        set((state) => ({
          isModalOpen: true,
          activeType: type || (state.hospitals.length > 0 ? 'hospitals' : state.doctors.length > 0 ? 'doctors' : 'hospitals'),
        }))
      },

      closeComparison: () => set({ isModalOpen: false }),

      setActiveType: (activeType) => set({ activeType }),
    }),
    {
      name: 'mediserve-comparison-store-v1',
      partialize: (state) => ({
        hospitals: state.hospitals,
        doctors: state.doctors,
      }),
    }
  )
)
