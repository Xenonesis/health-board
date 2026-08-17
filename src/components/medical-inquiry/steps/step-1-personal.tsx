'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { CountrySelect } from '../form-fields/country-select'
import { PhoneInput } from '../form-fields/phone-input'
import { CountryInfo } from '@/lib/country-data'
import { cn } from '@/lib/utils'
import { User, Mail, MapPin, Calendar, Users, Check } from 'lucide-react'

const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say']

interface Step1PersonalProps {
  formData: InquiryFormData
  errors: Record<string, string>
  onUpdate: (fields: Partial<InquiryFormData>) => void
  onNext: () => void
}

export function Step1Personal({ formData, errors, onUpdate, onNext }: Step1PersonalProps) {
  const handleCountryChange = (countryName: string, country: CountryInfo) => {
    const updates: Partial<InquiryFormData> = {
      country: countryName,
    }
    // If dial code hasn't been explicitly customized, sync with selected country
    if (!formData.phone) {
      updates.countryDialCode = country.dialCode
    }
    if (!formData.whatsapp || formData.sameAsPhone) {
      updates.whatsappDialCode = country.dialCode
    }
    onUpdate(updates)
  }

  const handleSameAsPhoneToggle = (checked: boolean) => {
    if (checked) {
      onUpdate({
        sameAsPhone: true,
        whatsappDialCode: formData.countryDialCode,
        whatsapp: formData.phone,
      })
    } else {
      onUpdate({ sameAsPhone: false })
    }
  }

  const handlePhoneChange = (phone: string) => {
    if (formData.sameAsPhone) {
      onUpdate({ phone, whatsapp: phone })
    } else {
      onUpdate({ phone })
    }
  }

  const handleCountryDialCodeChange = (code: string) => {
    if (formData.sameAsPhone) {
      onUpdate({ countryDialCode: code, whatsappDialCode: code })
    } else {
      onUpdate({ countryDialCode: code })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          Tell Us About Yourself
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          We need a few basic details so our patient assistance team can contact you.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="patientName"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="patientName"
              name="patientName"
              type="text"
              required
              autoComplete="name"
              value={formData.patientName}
              onChange={(e) => onUpdate({ patientName: e.target.value })}
              placeholder="Enter patient's full name…"
              className={cn(
                'w-full h-11 px-3.5 pl-10 rounded-lg border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
                errors.patientName
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-slate-300 dark:border-slate-700 hover:border-slate-400'
              )}
            />
            <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" aria-hidden="true" />
          </div>
          {errors.patientName && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
              {errors.patientName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              value={formData.email}
              onChange={(e) => onUpdate({ email: e.target.value })}
              placeholder="patient@example.com"
              className={cn(
                'w-full h-11 px-3.5 pl-10 rounded-lg border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
                errors.email
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-slate-300 dark:border-slate-700 hover:border-slate-400'
              )}
            />
            <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" aria-hidden="true" />
          </div>
          {errors.email && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone & WhatsApp Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Phone Number */}
          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <PhoneInput
              id="phone"
              dialCode={formData.countryDialCode}
              phoneNumber={formData.phone}
              onDialCodeChange={handleCountryDialCodeChange}
              onPhoneNumberChange={handlePhoneChange}
              placeholder="1234 5678"
              error={errors.phone}
            />
            {errors.phone && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          {/* WhatsApp Number */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="whatsapp"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                WhatsApp Number <span className="text-red-500">*</span>
              </label>
            </div>
            <PhoneInput
              id="whatsapp"
              dialCode={formData.whatsappDialCode}
              phoneNumber={formData.whatsapp}
              onDialCodeChange={(code) => onUpdate({ whatsappDialCode: code })}
              onPhoneNumberChange={(phone) => onUpdate({ whatsapp: phone })}
              placeholder="1234 5678"
              disabled={formData.sameAsPhone}
              error={errors.whatsapp}
            />
            {errors.whatsapp && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
                {errors.whatsapp}
              </p>
            )}
          </div>
        </div>

        {/* "Same as phone" checkbox */}
        <div className="flex items-center gap-2 pt-1 pb-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300 select-none">
            <input
              type="checkbox"
              id="sameAsPhone"
              checked={formData.sameAsPhone}
              onChange={(e) => handleSameAsPhoneToggle(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 cursor-pointer"
            />
            <span className="font-medium">
              My WhatsApp number is the same as my phone number
            </span>
          </label>
        </div>

        {/* Country & City Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Country */}
          <div className="space-y-1.5">
            <label
              htmlFor="country"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Country of Residence <span className="text-red-500">*</span>
            </label>
            <CountrySelect
              id="country"
              value={formData.country}
              onChange={handleCountryChange}
              error={errors.country}
            />
            {errors.country && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
                {errors.country}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <label
              htmlFor="city"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              City <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={formData.city}
                onChange={(e) => onUpdate({ city: e.target.value })}
                placeholder="e.g. Dhaka, Nairobi, Dubai…"
                className="w-full h-11 px-3.5 pl-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              />
              <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Age & Gender Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Age */}
          <div className="space-y-1.5">
            <label
              htmlFor="age"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Patient Age <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="age"
                name="age"
                type="number"
                min={0}
                max={120}
                required
                inputMode="numeric"
                value={formData.age === '' ? '' : formData.age}
                onChange={(e) =>
                  onUpdate({
                    age: e.target.value === '' ? '' : parseInt(e.target.value, 10),
                  })
                }
                placeholder="e.g. 45"
                className={cn(
                  'w-full h-11 px-3.5 pl-10 rounded-lg border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 font-mono transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
                  errors.age
                    ? 'border-red-500 focus-visible:ring-red-500'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400'
                )}
              />
              <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" aria-hidden="true" />
            </div>
            {errors.age && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
                {errors.age}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="space-y-1.5">
            <label
              id="gender-label"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Gender <span className="text-red-500">*</span>
            </label>
            <div
              role="radiogroup"
              aria-labelledby="gender-label"
              className="grid grid-cols-2 gap-2"
            >
              {GENDER_OPTIONS.map((g) => {
                const isSelected = formData.gender === g
                return (
                  <button
                    key={g}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onUpdate({ gender: g })}
                    className={cn(
                      'h-11 px-2.5 rounded-lg border text-xs font-medium flex items-center justify-between transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600',
                      isSelected
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/40 text-sky-950 dark:text-sky-100 ring-1 ring-sky-600'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    )}
                  >
                    <span>{g}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-sky-600 shrink-0" />}
                  </button>
                )
              })}
            </div>
            {errors.gender && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
                {errors.gender}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Button */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[160px] h-12 px-6 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-sm shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
        >
          <span>Continue to Medical Info</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
