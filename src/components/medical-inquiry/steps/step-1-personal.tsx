'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { CountrySelect } from '../form-fields/country-select'
import { PhoneInput } from '../form-fields/phone-input'
import { CountryInfo } from '@/lib/country-data'
import { cn } from '@/lib/utils'
import { User, Mail, MapPin, Calendar, Check } from 'lucide-react'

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
      <div className="border-b border-[#EFECE6] dark:border-white/10 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight">
          Tell Us About Yourself
        </h2>
        <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] mt-1 leading-relaxed">
          Provide your basic contact information so our medical team can coordinate your case directly.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="patientName"
            className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
          >
            Full Name <span className="text-[#E85D42]">*</span>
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
                'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-[#FFFFFF] dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42] focus-visible:ring-offset-2',
                errors.patientName
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-[#E4DFD7] dark:border-white/10 hover:border-[#D8D2C7]'
              )}
            />
            <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#A69E94] pointer-events-none" aria-hidden="true" />
          </div>
          {errors.patientName && (
            <p role="alert" className="text-xs text-red-600 font-medium">
              {errors.patientName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
          >
            Email Address <span className="text-[#E85D42]">*</span>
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
                'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-[#FFFFFF] dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42] focus-visible:ring-offset-2',
                errors.email
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-[#E4DFD7] dark:border-white/10 hover:border-[#D8D2C7]'
              )}
            />
            <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#A69E94] pointer-events-none" aria-hidden="true" />
          </div>
          {errors.email && (
            <p role="alert" className="text-xs text-red-600 font-medium">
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
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Phone Number <span className="text-[#E85D42]">*</span>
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
              <p role="alert" className="text-xs text-red-600 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          {/* WhatsApp Number */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="whatsapp"
                className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
              >
                WhatsApp Number <span className="text-[#E85D42]">*</span>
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
              <p role="alert" className="text-xs text-red-600 font-medium">
                {errors.whatsapp}
              </p>
            )}
          </div>
        </div>

        {/* "Same as phone" checkbox */}
        <div className="flex items-center gap-2 pt-1 pb-1">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#1E1A14] dark:text-[#F4F0E8] select-none">
            <input
              type="checkbox"
              id="sameAsPhone"
              checked={formData.sameAsPhone}
              onChange={(e) => handleSameAsPhoneToggle(e.target.checked)}
              className="h-4 w-4 rounded border-[#E4DFD7] text-[#E85D42] focus:ring-[#E85D42] cursor-pointer"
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
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Country of Residence <span className="text-[#E85D42]">*</span>
            </label>
            <CountrySelect
              id="country"
              value={formData.country}
              onChange={handleCountryChange}
              error={errors.country}
            />
            {errors.country && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {errors.country}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <label
              htmlFor="city"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              City <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={formData.city}
                onChange={(e) => onUpdate({ city: e.target.value })}
                placeholder="e.g. Dubai, Dhaka, Nairobi…"
                className="w-full h-12 px-3.5 pl-11 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]"
              />
              <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-[#A69E94] pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Age & Gender Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Age */}
          <div className="space-y-1.5">
            <label
              htmlFor="age"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Patient Age <span className="text-[#E85D42]">*</span>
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
                  'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-[#FFFFFF] dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] font-mono transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42] focus-visible:ring-offset-2',
                  errors.age
                    ? 'border-red-500 focus-visible:ring-red-500'
                    : 'border-[#E4DFD7] dark:border-white/10 hover:border-[#D8D2C7]'
                )}
              />
              <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-[#A69E94] pointer-events-none" aria-hidden="true" />
            </div>
            {errors.age && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {errors.age}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="space-y-1.5">
            <label
              id="gender-label"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Gender <span className="text-[#E85D42]">*</span>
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
                      'h-12 px-3 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]',
                      isSelected
                        ? 'border-[#E85D42] bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] dark:text-[#F87154] ring-1 ring-[#E85D42]'
                        : 'border-[#E4DFD7] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-[#F2EFE9]'
                    )}
                  >
                    <span>{g}</span>
                    {isSelected && <Check className="h-4 w-4 text-[#E85D42] shrink-0" />}
                  </button>
                )
              })}
            </div>
            {errors.gender && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {errors.gender}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Button */}
      <div className="pt-4 border-t border-[#EFECE6] dark:border-white/10 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all flex items-center justify-center gap-2"
        >
          <span>Continue to Medical Info</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
