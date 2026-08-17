'use client'

import * as React from 'react'
import { Building2, Check, ChevronsUpDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export const FALLBACK_HOSPITALS = [
  { id: 'h-none', name: 'No preference', location: 'Assisted Recommendation' },
  { id: 'h-apollo', name: 'Apollo Hospitals', location: 'Delhi, Chennai, Hyderabad' },
  { id: 'h-fortis', name: 'Fortis Memorial Research Institute', location: 'Gurugram, Delhi NCR' },
  { id: 'h-max', name: 'Max Super Speciality Hospital', location: 'Saket, New Delhi' },
  { id: 'h-medanta', name: 'Medanta - The Medicity', location: 'Gurugram' },
  { id: 'h-manipal', name: 'Manipal Hospital', location: 'Bengaluru, Delhi' },
  { id: 'h-artemis', name: 'Artemis Hospital', location: 'Gurugram' },
  { id: 'h-narayana', name: 'Narayana Health', location: 'Bengaluru, Kolkata' },
]

interface HospitalSelectProps {
  value: string
  hospitalId?: string
  onChange: (hospitalName: string, hospitalId?: string) => void
  disabled?: boolean
  error?: string
  id?: string
}

export function HospitalSelect({
  value,
  hospitalId,
  onChange,
  disabled = false,
  error,
  id = 'hospital-select',
}: HospitalSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const [hospitals, setHospitals] = React.useState<Array<{ id: string; name: string; location?: string }>>(FALLBACK_HOSPITALS)
  const [loading, setLoading] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    let isMounted = true
    async function fetchHospitals() {
      try {
        setLoading(true)
        const res = await fetch('/api/hospitals?limit=50')
        if (res.ok) {
          const data = await res.json()
          if (data.hospitals && Array.isArray(data.hospitals) && data.hospitals.length > 0) {
            const list = [
              { id: 'h-none', name: 'No preference', location: 'MediserveIndia Curated Selection' },
              ...data.hospitals.map((h: any) => ({
                id: h.id,
                name: h.name,
                location: h.location,
              })),
            ]
            if (isMounted) setHospitals(list)
          }
        }
      } catch (err) {
        console.warn('Hospitals API fallback active:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchHospitals()
    return () => {
      isMounted = false
    }
  }, [])

  const filtered = React.useMemo(() => {
    if (!search.trim()) return hospitals
    const q = search.toLowerCase().trim()
    return hospitals.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        (h.location && h.location.toLowerCase().includes(q))
    )
  }, [hospitals, search])

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      inputRef.current?.focus()
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  const handleSelect = (item: { id: string; name: string }) => {
    onChange(item.name, item.id === 'h-none' ? undefined : item.id)
    setOpen(false)
    setSearch('')
  }

  const displayValue = value || 'No preference'

  return (
    <div ref={dropdownRef} className="relative w-full">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={cn(
          'w-full h-11 px-3.5 rounded-lg border bg-white dark:bg-slate-900 text-left text-sm',
          'flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
          error
            ? 'border-red-500 focus-visible:ring-red-500'
            : 'border-slate-300 dark:border-slate-700 hover:border-slate-400',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <span className="flex items-center gap-2.5 truncate">
          <Building2 className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
          <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
            {displayValue}
          </span>
        </span>
        <ChevronsUpDown className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          className="absolute z-50 mt-1.5 w-full max-h-72 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl"
        >
          <div className="p-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70">
            <div className="relative flex items-center">
              <Search className="absolute left-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hospital or city…"
                className="w-full h-8 pl-8 pr-3 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto p-1 text-sm scrollbar-medical">
            {filtered.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-500">
                No matching hospital found.
              </div>
            ) : (
              filtered.map((item) => {
                const isSelected = displayValue === item.name
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={cn(
                      'w-full px-3 py-2 rounded-md flex items-center justify-between text-xs text-left transition-colors',
                      isSelected
                        ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-medium'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    )}
                  >
                    <div className="flex flex-col truncate">
                      <span className="truncate font-medium">{item.name}</span>
                      {item.location && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {item.location}
                        </span>
                      )}
                    </div>
                    {isSelected && <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />}
                  </button>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
