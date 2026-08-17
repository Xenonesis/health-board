'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { TreatmentSelect } from '../form-fields/treatment-select'
import { HospitalSelect } from '../form-fields/hospital-select'
import { cn } from '@/lib/utils'
import { AlertCircle, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react'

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
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          Tell Us About Your Medical Needs
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Provide the information you currently have. You can upload medical documents in the next step.
        </p>
      </div>

      <div className="space-y-5">
        {/* Treatment Select */}
        <div className="space-y-1.5">
          <label
            htmlFor="treatment-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Treatment Required <span className="text-red-500">*</span>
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
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
              {errors.treatmentName}
            </p>
          )}

          {/* Conditional "Other / Not Sure" Text Input */}
          {isOtherTreatment && (
            <div className="mt-3 p-3.5 rounded-lg border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 space-y-1.5 animate-fadeIn">
              <label
                htmlFor="treatmentOther"
                className="block text-xs font-semibold text-sky-950 dark:text-sky-200"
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
                  'w-full h-10 px-3.5 rounded-lg border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
                  errors.treatmentOther
                    ? 'border-red-500 focus-visible:ring-red-500'
                    : 'border-slate-300 dark:border-slate-700'
                )}
              />
              {errors.treatmentOther && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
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
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Diagnosis / Medical Condition <span className="text-red-500">*</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono tabular-nums">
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
              'w-full p-3.5 rounded-lg border bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors resize-y',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2',
              errors.diagnosis
                ? 'border-red-500 focus-visible:ring-red-500'
                : 'border-slate-300 dark:border-slate-700 hover:border-slate-400'
            )}
          />
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <HelpCircle className="h-3 w-3 text-sky-600" aria-hidden="true" />
            If you don&apos;t know the exact medical diagnosis, describe the symptoms or main medical issue.
          </p>
          {errors.diagnosis && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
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
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Medical History <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="medicalHistory"
              rows={2}
              maxLength={2000}
              value={formData.medicalHistory}
              onChange={(e) => onUpdate({ medicalHistory: e.target.value })}
              placeholder="Previous treatments, surgeries, ongoing medications…"
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            />
          </div>

          {/* Current Condition */}
          <div className="space-y-1.5">
            <label
              htmlFor="currentCondition"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Current Condition <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="currentCondition"
              rows={2}
              maxLength={2000}
              value={formData.currentCondition}
              onChange={(e) => onUpdate({ currentCondition: e.target.value })}
              placeholder="Mobility, pain levels, recent test observations…"
              className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            />
          </div>
        </div>

        {/* Preferred Hospital & Preferred City Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Preferred Hospital */}
          <div className="space-y-1.5">
            <label
              htmlFor="hospital-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Preferred Hospital in India <span className="text-slate-400 font-normal">(Optional)</span>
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
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Leave as &quot;No preference&quot; to receive recommendations from top NABH-accredited hospitals.
            </p>
          </div>

          {/* Preferred City */}
          <div className="space-y-1.5">
            <label
              htmlFor="preferredCity"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Preferred City in India <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <select
              id="preferredCity"
              value={formData.preferredCity}
              onChange={(e) => onUpdate({ preferredCity: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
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
        <div className="space-y-1.5">
          <label
            htmlFor="travelTimeline"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Expected Travel Timeline <span className="text-slate-400 font-normal">(Optional)</span>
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
                    'h-10 px-2.5 rounded-lg border text-xs font-medium transition-all text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600',
                    isSelected
                      ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/40 text-sky-950 dark:text-sky-100 font-semibold ring-1 ring-sky-600'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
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
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Additional Notes / Requests <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono tabular-nums">
              {formData.additionalNotes.length} / 1000
            </span>
          </div>
          <textarea
            id="additionalNotes"
            rows={2}
            maxLength={1000}
            value={formData.additionalNotes}
            onChange={(e) => onUpdate({ additionalNotes: e.target.value })}
            placeholder="Anything else you would like our team to know? (e.g. language preferences, wheelchair assistance)…"
            className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[160px] h-12 px-6 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-sm shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
        >
          <span>Continue to Reports</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
