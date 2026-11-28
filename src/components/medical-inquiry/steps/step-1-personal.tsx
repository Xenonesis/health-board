'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { CountrySelect } from '../form-fields/country-select'
import { PhoneInput } from '../form-fields/phone-input'
import { CountryInfo } from '@/lib/country-data'
import { cn } from '@/lib/utils'
import { User, Mail, MapPin, Calendar, Check, ArrowRight } from 'lucide-react'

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
        whatsapp: formData.phone,
        whatsappDialCode: formData.countryDialCode,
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
      <div className="border-b border-border pb-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          Tell Us About Yourself
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          Provide your basic contact information so our medical team can coordinate your case directly.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="patientName"
            className="block text-xs font-medium text-foreground"
          >
            Full Name <span className="text-foreground">*</span>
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
              placeholder="Enter patient's full name..."
              className={cn(
                'w-full min-h-[44px] px-3.5 pl-10 rounded-[4px] border bg-background text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]',
                errors.patientName
                  ? 'border-destructive focus-visible:ring-destructive'
                  : 'border-border hover:border-foreground'
              )}
            />
            <User className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
          </div>
          {errors.patientName && (
            <p role="alert" className="text-xs text-destructive font-medium">
              {errors.patientName}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-medium text-foreground"
          >
            Email Address <span className="text-foreground">*</span>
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
                'w-full min-h-[44px] px-3.5 pl-10 rounded-[4px] border bg-background text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]',
                errors.email
                  ? 'border-destructive focus-visible:ring-destructive'
                  : 'border-border hover:border-foreground'
              )}
            />
            <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
          </div>
          {errors.email && (
            <p role="alert" className="text-xs text-destructive font-medium">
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
              className="block text-xs font-medium text-foreground"
            >
              Phone Number <span className="text-foreground">*</span>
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
              <p role="alert" className="text-xs text-destructive font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          {/* WhatsApp Number */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="whatsapp"
                className="block text-xs font-medium text-foreground"
              >
                WhatsApp Number <span className="text-foreground">*</span>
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
              <p role="alert" className="text-xs text-destructive font-medium">
                {errors.whatsapp}
              </p>
            )}
          </div>
        </div>

        {/* "Same as phone" checkbox */}
        <div className="flex items-center gap-2 pt-1 pb-1">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs text-foreground select-none">
            <input
              type="checkbox"
              id="sameAsPhone"
              checked={formData.sameAsPhone}
              onChange={(e) => handleSameAsPhoneToggle(e.target.checked)}
              className="h-4 w-4 rounded-[2px] border-border text-foreground focus:ring-1 focus:ring-foreground cursor-pointer"
            />
            <span className="font-normal text-muted-foreground">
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
              className="block text-xs font-medium text-foreground"
            >
              Country of Residence <span className="text-foreground">*</span>
            </label>
            <CountrySelect
              id="country"
              value={formData.country}
              onChange={handleCountryChange}
              error={errors.country}
            />
            {errors.country && (
              <p role="alert" className="text-xs text-destructive font-medium">
                {errors.country}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-1.5">
            <label
              htmlFor="city"
              className="block text-xs font-medium text-foreground"
            >
              City / State
            </label>
            <div className="relative">
              <input
                id="city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={formData.city}
                onChange={(e) => onUpdate({ city: e.target.value })}
                placeholder="e.g. Dubai, Nairobi, London..."
                className="w-full min-h-[44px] px-3.5 pl-10 rounded-[4px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2] transition-colors"
              />
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Age & Gender Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Age */}
          <div className="space-y-1.5">
            <label
              htmlFor="age"
              className="block text-xs font-medium text-foreground"
            >
              Patient Age
            </label>
            <div className="relative">
              <input
                id="age"
                name="age"
                type="number"
                min="0"
                max="120"
                value={formData.age}
                onChange={(e) =>
                  onUpdate({
                    age: e.target.value === '' ? '' : parseInt(e.target.value, 10),
                  })
                }
                placeholder="e.g. 45"
                className={cn(
                  'w-full min-h-[44px] px-3.5 pl-10 rounded-[4px] border bg-background text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]',
                  errors.age
                    ? 'border-destructive focus-visible:ring-destructive'
                    : 'border-border hover:border-foreground'
                )}
              />
              <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
            </div>
            {errors.age && (
              <p role="alert" className="text-xs text-destructive font-medium">
                {errors.age}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="space-y-1.5">
            <label
              htmlFor="gender"
              className="block text-xs font-medium text-foreground"
            >
              Gender
            </label>
            <div className="flex flex-wrap gap-1.5">
              {GENDER_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onUpdate({ gender: g })}
                  className={cn(
                    'min-h-[44px] px-3 rounded-[4px] text-xs font-medium border transition-colors flex items-center justify-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]',
                    formData.gender === g
                      ? 'bg-[#0891b2] text-white border-[#0891b2]'
                      : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-accent'
                  )}
                >
                  {formData.gender === g && <Check className="h-3 w-3 shrink-0" />}
                  <span className="whitespace-nowrap">{g}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation CTA */}
      <div className="pt-4 border-t border-border flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] min-h-[44px] px-7 rounded-[6px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]"
        >
          <span>Next: Medical Information</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
