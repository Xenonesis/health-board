'use client'

import * as React from 'react'
import { ChevronsUpDown, Phone, Search } from 'lucide-react'
import { COUNTRIES, CountryInfo, DEFAULT_COUNTRY } from '@/lib/country-data'
import { cn } from '@/lib/utils'

interface PhoneInputProps {
  id: string
  label?: string
  dialCode: string
  phoneNumber: string
  onDialCodeChange: (code: string) => void
  onPhoneNumberChange: (phone: string) => void
  placeholder?: string
  disabled?: boolean
  error?: string
  required?: boolean
}

export function PhoneInput({
  id,
  dialCode,
  phoneNumber,
  onDialCodeChange,
  onPhoneNumberChange,
  placeholder = '1234 5678',
  disabled = false,
  error,
}: PhoneInputProps) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState('')
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  const activeCountry = React.useMemo(() => {
    return COUNTRIES.find((c) => c.dialCode === dialCode) || DEFAULT_COUNTRY
  }, [dialCode])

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

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      searchInputRef.current?.focus()
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  const handleSelectCountry = (country: CountryInfo) => {
    onDialCodeChange(country.dialCode)
    setOpen(false)
    setSearch('')
  }

  return (
    <div className="relative w-full">
      <div
        className={cn(
          'flex h-11 w-full rounded-lg border bg-white dark:bg-slate-900 transition-colors',
          'focus-within:ring-2 focus-within:ring-sky-600 focus-within:ring-offset-2',
          error
            ? 'border-red-500 focus-within:ring-red-500'
            : 'border-slate-300 dark:border-slate-700 focus-within:border-sky-600',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        {/* Dial Code Selector Button */}
        <div ref={dropdownRef} className="relative flex items-center">
          <button
            type="button"
            disabled={disabled}
            onClick={() => setOpen(!open)}
            aria-label="Select Country Dial Code"
            className="flex h-full items-center gap-1 px-3 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 rounded-l-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-mono font-medium text-slate-800 dark:text-slate-200 focus-visible:outline-none"
          >
            <span className="text-sm leading-none" aria-hidden="true">
              {activeCountry.flag}
            </span>
            <span>{activeCountry.dialCode}</span>
            <ChevronsUpDown className="h-3 w-3 text-slate-400" aria-hidden="true" />
          </button>

          {/* Dial Code Dropdown */}
          {open && (
            <div className="absolute top-12 left-0 z-50 w-64 max-h-64 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
              <div className="p-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70">
                <div className="relative flex items-center">
                  <Search className="absolute left-2 h-3 w-3 text-slate-400 pointer-events-none" aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search code or country…"
                    className="w-full h-7 pl-6 pr-2 text-xs rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600"
                    spellCheck={false}
                  />
                </div>
              </div>
              <div className="max-h-48 overflow-y-auto p-1 scrollbar-medical">
                {filteredCountries.map((country) => (
                  <button
                    key={`${country.code}-${country.dialCode}`}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={cn(
                      'w-full px-2 py-1.5 rounded flex items-center justify-between text-xs text-left transition-colors',
                      country.dialCode === dialCode
                        ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-medium'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    )}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>{country.flag}</span>
                      <span className="truncate">{country.name}</span>
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                      {country.dialCode}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input field */}
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          spellCheck={false}
          disabled={disabled}
          value={phoneNumber}
          onChange={(e) => onPhoneNumberChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 h-full px-3.5 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none rounded-r-lg"
        />
      </div>
    </div>
  )
}
