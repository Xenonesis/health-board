'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { TreatmentSelect } from '../form-fields/treatment-select'
import { HospitalSelect } from '../form-fields/hospital-select'
import { cn } from '@/lib/utils'
import { ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react'

const CITY_OPTIONS = [
  'No Preference',
  'Delhi NCR',
  'Mumbai',
  'Chennai',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
  'Gurugram',
  'Other',
]

const TIMELINE_OPTIONS = [
  'Just exploring options',
  'As soon as possible',
  'Within 1 month',
  '1–3 months',
  '3–6 months',
  'Not sure',
]

interface Step2MedicalProps {
  formData: InquiryFormData
  errors: Record<string, string>
  onUpdate: (fields: Partial<InquiryFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function Step2Medical({
  formData,
  errors,
  onUpdate,
  onNext,
  onBack,
}: Step2MedicalProps) {
  const isOtherTreatment = formData.treatmentName === 'Other / Not Sure'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-[#EFECE6] dark:border-white/10 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight">
          Tell Us About Your Medical Needs
        </h2>
        <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] mt-1 leading-relaxed">
          Provide your current diagnosis or symptoms. You can upload diagnostic reports in the next step.
        </p>
      </div>

      <div className="space-y-5">
        {/* Treatment Select */}
        <div className="space-y-1.5">
          <label
            htmlFor="treatment-select"
            className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
          >
            Treatment Required <span className="text-[#E85D42]">*</span>
          </label>
          <TreatmentSelect
            id="treatment-select"
            value={formData.treatmentName}
            treatmentId={formData.treatmentId}
            onChange={(name, id) =>
              onUpdate({ treatmentName: name, treatmentId: id || '' })
            }
            error={errors.treatmentName}
          />
          {errors.treatmentName && (
            <p role="alert" className="text-xs text-red-600 font-medium">
              {errors.treatmentName}
            </p>
          )}

          {/* Conditional "Other / Not Sure" Text Input */}
          {isOtherTreatment && (
            <div className="mt-3 p-4 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-[#FFF5F2] dark:bg-white/5 space-y-1.5 animate-fadeIn">
              <label
                htmlFor="treatmentOther"
                className="block text-xs font-semibold text-[#E85D42] dark:text-[#F87154]"
              >
                Describe Needed Treatment / Medical Issue <span className="text-red-500">*</span>
              </label>
              <input
                id="treatmentOther"
                type="text"
                value={formData.treatmentOther}
                onChange={(e) => onUpdate({ treatmentOther: e.target.value })}
                placeholder="e.g. Seeking second opinion for rare cardiac arrhythmia…"
                className={cn(
                  'w-full h-11 px-3.5 rounded-xl border bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]',
                  errors.treatmentOther
                    ? 'border-red-500 focus-visible:ring-red-500'
                    : 'border-[#E4DFD7] dark:border-white/10'
                )}
              />
              {errors.treatmentOther && (
                <p role="alert" className="text-xs text-red-600 font-medium">
                  {errors.treatmentOther}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Diagnosis / Medical Condition Textarea */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="diagnosis"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Diagnosis / Medical Condition <span className="text-[#E85D42]">*</span>
            </label>
            <span className="text-[11px] text-[#A69E94] font-mono tabular-nums">
              {formData.diagnosis.length} / 2000
            </span>
          </div>
          <textarea
            id="diagnosis"
            rows={3}
            maxLength={2000}
            value={formData.diagnosis}
            onChange={(e) => onUpdate({ diagnosis: e.target.value })}
            placeholder="Please briefly describe the patient's diagnosis or medical condition…"
            className={cn(
              'w-full p-4 rounded-2xl border bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors resize-y',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42] focus-visible:ring-offset-2',
              errors.diagnosis
                ? 'border-red-500 focus-visible:ring-red-500'
                : 'border-[#E4DFD7] dark:border-white/10 hover:border-[#D8D2C7]'
            )}
          />
          <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94] flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5 text-[#E85D42]" aria-hidden="true" />
            If you do not know the exact medical term, describe symptoms or recent observations.
          </p>
          {errors.diagnosis && (
            <p role="alert" className="text-xs text-red-600 font-medium">
              {errors.diagnosis}
            </p>
          )}
        </div>

        {/* Medical History & Current Condition Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Medical History */}
          <div className="space-y-1.5">
            <label
              htmlFor="medicalHistory"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Medical History <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <textarea
              id="medicalHistory"
              rows={2}
              maxLength={2000}
              value={formData.medicalHistory}
              onChange={(e) => onUpdate({ medicalHistory: e.target.value })}
              placeholder="Previous surgeries, ongoing medications…"
              className="w-full p-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]"
            />
          </div>

          {/* Current Condition */}
          <div className="space-y-1.5">
            <label
              htmlFor="currentCondition"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Current Condition <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <textarea
              id="currentCondition"
              rows={2}
              maxLength={2000}
              value={formData.currentCondition}
              onChange={(e) => onUpdate({ currentCondition: e.target.value })}
              placeholder="Mobility, pain levels, test findings…"
              className="w-full p-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]"
            />
          </div>
        </div>

        {/* Preferred Hospital & Preferred City Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Preferred Hospital */}
          <div className="space-y-1.5">
            <label
              htmlFor="hospital-select"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Preferred Hospital in India <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <HospitalSelect
              id="hospital-select"
              value={formData.preferredHospitalName}
              hospitalId={formData.preferredHospitalId}
              onChange={(name, id) =>
                onUpdate({
                  preferredHospitalName: name,
                  preferredHospitalId: id || '',
                })
              }
            />
            <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
              Default is &quot;No preference&quot; to receive multi-hospital quotes.
            </p>
          </div>

          {/* Preferred City */}
          <div className="space-y-1.5">
            <label
              htmlFor="preferredCity"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Preferred City in India <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <select
              id="preferredCity"
              value={formData.preferredCity}
              onChange={(e) => onUpdate({ preferredCity: e.target.value })}
              className="w-full h-12 px-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]"
            >
              {CITY_OPTIONS.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Expected Travel Timeline */}
        <div className="space-y-2">
          <label
            htmlFor="travelTimeline"
            className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
          >
            Expected Travel Timeline <span className="text-[#A69E94] font-normal">(Optional)</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TIMELINE_OPTIONS.map((timeline) => {
              const isSelected = formData.travelTimeline === timeline
              return (
                <button
                  key={timeline}
                  type="button"
                  onClick={() => onUpdate({ travelTimeline: timeline })}
                  className={cn(
                    'h-11 px-3 rounded-2xl border text-xs font-semibold transition-all text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]',
                    isSelected
                      ? 'border-[#E85D42] bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] dark:text-[#F87154] ring-1 ring-[#E85D42]'
                      : 'border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-[#F2EFE9]'
                  )}
                >
                  {timeline}
                </button>
              )
            })}
          </div>
        </div>

        {/* Additional Notes */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="additionalNotes"
              className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]"
            >
              Additional Notes / Requests <span className="text-[#A69E94] font-normal">(Optional)</span>
            </label>
            <span className="text-[11px] text-[#A69E94] font-mono tabular-nums">
              {formData.additionalNotes.length} / 1000
            </span>
          </div>
          <textarea
            id="additionalNotes"
            rows={2}
            maxLength={1000}
            value={formData.additionalNotes}
            onChange={(e) => onUpdate({ additionalNotes: e.target.value })}
            placeholder="Special dietary requirements, translator needs, or wheelchair support…"
            className="w-full p-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-sm text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D42]"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#EFECE6] dark:border-white/10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-6 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all flex items-center justify-center gap-2"
        >
          <span>Continue to Reports</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
