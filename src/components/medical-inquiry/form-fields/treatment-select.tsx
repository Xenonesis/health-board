'use client'

import * as React from 'react'
import { Activity, Check, ChevronsUpDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export const FALLBACK_TREATMENTS = [
  { id: 't-cancer', name: 'Cancer Treatment (Oncology)' },
  { id: 't-heart', name: 'Heart Surgery / Bypass / Angioplasty (Cardiology)' },
  { id: 't-liver', name: 'Liver Transplant' },
  { id: 't-kidney', name: 'Kidney Transplant' },
  { id: 't-bmt', name: 'Bone Marrow Transplant' },
  { id: 't-knee', name: 'Knee Replacement (Orthopedics)' },
  { id: 't-hip', name: 'Hip Replacement (Orthopedics)' },
  { id: 't-neuro', name: 'Brain & Spine Surgery (Neurosurgery)' },
  { id: 't-ivf', name: 'IVF & Fertility Treatment' },
  { id: 't-cosmetic', name: 'Cosmetic & Plastic Surgery' },
  { id: 't-dental', name: 'Dental Treatment & Implants' },
  { id: 't-bariatric', name: 'Bariatric / Weight Loss Surgery' },
  { id: 't-other', name: 'Other / Not Sure' },
]

interface TreatmentSelectProps {
  value: string
  treatmentId?: string
  onChange: (treatmentName: string, treatmentId?: string) => void
  disabled?: boolean
  error?: string
  id?: string
}

export function TreatmentSelect({
  value,
  treatmentId,
  onChange,
  disabled = false,
  error,
  id = 'treatment-select',
}: TreatmentSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const [treatments, setTreatments] = React.useState<Array<{ id: string; name: string }>>(FALLBACK_TREATMENTS)
  const [loading, setLoading] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  // Fetch dynamic procedures on mount
  React.useEffect(() => {
    let isMounted = true
    async function fetchTreatments() {
      try {
        setLoading(true)
        const res = await fetch('/api/procedures?limit=50')
        if (res.ok) {
          const data = await res.json()
          if (data.procedures && Array.isArray(data.procedures) && data.procedures.length > 0) {
            const mapped = data.procedures.map((p: any) => ({
              id: p.id,
              name: p.name,
            }))
            // Append "Other / Not Sure" at the end if not present
            if (!mapped.some((item: any) => item.name === 'Other / Not Sure')) {
              mapped.push({ id: 't-other', name: 'Other / Not Sure' })
            }
            if (isMounted) setTreatments(mapped)
          }
        }
      } catch (err) {
        console.warn('Treatments API fallback active:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchTreatments()
    return () => {
      isMounted = false
    }
  }, [])

  const filtered = React.useMemo(() => {
    if (!search.trim()) return treatments
    const q = search.toLowerCase().trim()
    return treatments.filter((t) => t.name.toLowerCase().includes(q))
  }, [treatments, search])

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
    onChange(item.name, item.id)
    setOpen(false)
    setSearch('')
  }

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
          <Activity className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
          {value ? (
            <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
              {value}
            </span>
          ) : (
            <span className="text-slate-500 dark:text-slate-400">
              Select Required Treatment or Speciality…
            </span>
          )}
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
                placeholder="Search medical treatments, surgeries…"
                className="w-full h-8 pl-8 pr-3 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto p-1 text-sm scrollbar-medical">
            {filtered.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-500">
                <p>No matching treatment found.</p>
                <button
                  type="button"
                  onClick={() => handleSelect({ id: 't-other', name: 'Other / Not Sure' })}
                  className="mt-2 text-sky-600 dark:text-sky-400 font-semibold underline"
                >
                  Select &quot;Other / Not Sure&quot;
                </button>
              </div>
            ) : (
              filtered.map((item) => {
                const isSelected = value === item.name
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
                    <span className="truncate">{item.name}</span>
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
