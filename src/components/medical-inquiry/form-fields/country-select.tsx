'use client'

import * as React from 'react'
import { Check, ChevronsUpDown, Globe, Search } from 'lucide-react'
import { COUNTRIES, CountryInfo, DEFAULT_COUNTRY } from '@/lib/country-data'
import { cn } from '@/lib/utils'

interface CountrySelectProps {
  value: string
  onChange: (countryName: string, country: CountryInfo) => void
  disabled?: boolean
  error?: string
  id?: string
}

export function CountrySelect({
  value,
  onChange,
  disabled = false,
  error,
  id = 'country-select',
}: CountrySelectProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const selectedCountry = React.useMemo(() => {
    return COUNTRIES.find((c) => c.name.toLowerCase() === (value || '').toLowerCase()) || null
  }, [value])

  const filteredCountries = React.useMemo(() => {
    if (!search.trim()) return COUNTRIES
    const q = search.toLowerCase().trim()
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    )
  }, [search])

  const popularCountries = React.useMemo(() => {
    return filteredCountries.filter((c) => c.popular)
  }, [filteredCountries])

  const otherCountries = React.useMemo(() => {
    return filteredCountries.filter((c) => !c.popular)
  }, [filteredCountries])

  // Close dropdown on outside click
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

  const handleSelect = (country: CountryInfo) => {
    onChange(country.name, country)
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
        aria-haspopup="listbox"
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
          {selectedCountry ? (
            <>
              <span className="text-base leading-none" aria-hidden="true">
                {selectedCountry.flag}
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                {selectedCountry.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                ({selectedCountry.dialCode})
              </span>
            </>
          ) : (
            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Select Country of Residence…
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
          {/* Search Header */}
          <div className="p-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70">
            <div className="relative flex items-center">
              <Search className="absolute left-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or dial code…"
                className="w-full h-8 pl-8 pr-3 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>

          {/* List items */}
          <div className="max-h-56 overflow-y-auto p-1 text-sm scrollbar-medical">
            {filteredCountries.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500">
                No matching country found.
              </div>
            ) : (
              <>
                {popularCountries.length > 0 && !search && (
                  <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Frequent Destinations
                  </div>
                )}
                {popularCountries.map((country) => {
                  const isSelected = selectedCountry?.code === country.code
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => handleSelect(country)}
                      className={cn(
                        'w-full px-2.5 py-2 rounded-md flex items-center justify-between text-xs text-left transition-colors',
                        isSelected
                          ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-medium'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                      )}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span className="text-base leading-none" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                        {country.dialCode}
                        {isSelected && <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />}
                      </span>
                    </button>
                  )
                })}

                {otherCountries.length > 0 && !search && (
                  <div className="mt-2 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                    All Countries
                  </div>
                )}

                {otherCountries.map((country) => {
                  const isSelected = selectedCountry?.code === country.code
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => handleSelect(country)}
                      className={cn(
                        'w-full px-2.5 py-2 rounded-md flex items-center justify-between text-xs text-left transition-colors',
                        isSelected
                          ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-medium'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                      )}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span className="text-base leading-none" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                        {country.dialCode}
                        {isSelected && <Check className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />}
                      </span>
                    </button>
                  )
                })}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
