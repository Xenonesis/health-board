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
        <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight font-display">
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
            className="block text-xs font-semibold text-foreground"
          >
            Full Name <span className="text-primary">*</span>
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
                'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-card text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                errors.patientName
                  ? 'border-destructive focus-visible:ring-destructive'
                  : 'border-input hover:border-muted-foreground'
              )}
            />
            <User className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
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
            className="block text-xs font-semibold text-foreground"
          >
            Email Address <span className="text-primary">*</span>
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
                'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-card text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                errors.email
                  ? 'border-destructive focus-visible:ring-destructive'
                  : 'border-input hover:border-muted-foreground'
              )}
            />
            <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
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
              className="block text-xs font-semibold text-foreground"
            >
              Phone Number <span className="text-primary">*</span>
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
                className="block text-xs font-semibold text-foreground"
              >
                WhatsApp Number <span className="text-primary">*</span>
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
              className="h-4 w-4 rounded border-input text-primary focus:ring-primary cursor-pointer"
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
              className="block text-xs font-semibold text-foreground"
            >
              Country of Residence <span className="text-primary">*</span>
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
              className="block text-xs font-semibold text-foreground"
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
                className="w-full h-12 px-3.5 pl-11 rounded-2xl border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 transition-colors"
              />
              <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Age & Gender Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Age */}
          <div className="space-y-1.5">
            <label
              htmlFor="age"
              className="block text-xs font-semibold text-foreground"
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
                onChange={(e) => onUpdate({ age: e.target.value })}
                placeholder="e.g. 45"
                className={cn(
                  'w-full h-12 px-3.5 pl-11 rounded-2xl border bg-card text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                  errors.age
                    ? 'border-destructive focus-visible:ring-destructive'
                    : 'border-input hover:border-muted-foreground'
                )}
              />
              <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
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
              className="block text-xs font-semibold text-foreground"
            >
              Gender
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {GENDER_OPTIONS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onUpdate({ gender: g })}
                  className={cn(
                    'h-12 px-2 rounded-2xl text-xs font-semibold border transition-colors flex items-center justify-center gap-1',
                    formData.gender === g
                      ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                      : 'bg-card border-input text-muted-foreground hover:text-foreground hover:bg-secondary'
                  )}
                >
                  {formData.gender === g && <Check className="h-3.5 w-3.5" />}
                  <span className="truncate">{g}</span>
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
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-primary hover:bg-primary/90 active:translate-y-[1px] text-primary-foreground font-semibold text-xs shadow-coral transition-colors flex items-center justify-center gap-2"
        >
          <span>Next: Medical Information</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
