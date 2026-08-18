'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { TreatmentSelect } from '../form-fields/treatment-select'
import { HospitalSelect } from '../form-fields/hospital-select'
import { cn } from '@/lib/utils'
import { ArrowLeft, ArrowRight, HelpCircle, Activity, Building2, MapPin, CalendarClock, MessageSquare } from 'lucide-react'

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
      <div className="border-b border-border pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight font-display">
          Medical Requirement &amp; Treatment
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          Tell our specialist review panel what treatment or procedure you are seeking in India.
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-5">
        {/* Treatment Select */}
        <div className="space-y-1.5">
          <label
            htmlFor="treatmentSelect"
            className="block text-xs font-semibold text-foreground"
          >
            Required Treatment / Speciality <span className="text-primary">*</span>
          </label>
          <TreatmentSelect
            treatmentId={formData.treatmentId}
            treatmentName={formData.treatmentName}
            onSelect={(treatmentId, treatmentName) =>
              onUpdate({ treatmentId, treatmentName })
            }
            error={errors.treatmentId || errors.treatmentName}
          />
          {(errors.treatmentId || errors.treatmentName) && (
            <p role="alert" className="text-xs text-destructive font-medium">
              {errors.treatmentId || errors.treatmentName}
            </p>
          )}
        </div>

        {/* If 'Other / Not Sure' selected, show custom input */}
        {isOtherTreatment && (
          <div className="space-y-1.5 animate-in fade-in duration-200">
            <label
              htmlFor="treatmentOther"
              className="block text-xs font-semibold text-foreground"
            >
              Please Specify Your Medical Condition / Surgery <span className="text-primary">*</span>
            </label>
            <input
              id="treatmentOther"
              type="text"
              required
              value={formData.treatmentOther || ''}
              onChange={(e) => onUpdate({ treatmentOther: e.target.value })}
              placeholder="e.g. Rare cardiac anomaly, Gamma Knife Radiosurgery..."
              className={cn(
                'w-full h-12 px-3.5 rounded-2xl border bg-card text-sm text-foreground placeholder:text-muted-foreground transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
                errors.treatmentOther
                  ? 'border-destructive focus-visible:ring-destructive'
                  : 'border-input hover:border-muted-foreground'
              )}
            />
            {errors.treatmentOther && (
              <p role="alert" className="text-xs text-destructive font-medium">
                {errors.treatmentOther}
              </p>
            )}
          </div>
        )}

        {/* Diagnosis & Current Symptoms */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="diagnosis"
              className="block text-xs font-semibold text-foreground"
            >
              Current Diagnosis &amp; Symptoms <span className="text-primary">*</span>
            </label>
            <span className="text-[11px] text-muted-foreground font-mono">
              Min 10 characters
            </span>
          </div>
          <textarea
            id="diagnosis"
            rows={4}
            required
            value={formData.diagnosis}
            onChange={(e) => onUpdate({ diagnosis: e.target.value })}
            placeholder="Briefly describe your diagnosis, current symptoms, prior surgeries, and doctor recommendations..."
            className={cn(
              'w-full p-3.5 rounded-2xl border bg-card text-sm text-foreground placeholder:text-muted-foreground transition-colors resize-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
              errors.diagnosis
                ? 'border-destructive focus-visible:ring-destructive'
                : 'border-input hover:border-muted-foreground'
            )}
          />
          {errors.diagnosis && (
            <p role="alert" className="text-xs text-destructive font-medium">
              {errors.diagnosis}
            </p>
          )}
        </div>

        {/* Hospital Preference */}
        <div className="space-y-1.5">
          <label
            htmlFor="hospitalSelect"
            className="block text-xs font-semibold text-foreground"
          >
            Preferred Hospital (Optional)
          </label>
          <HospitalSelect
            hospitalId={formData.preferredHospitalId}
            hospitalName={formData.preferredHospitalName}
            onSelect={(preferredHospitalId, preferredHospitalName) =>
              onUpdate({ preferredHospitalId, preferredHospitalName })
            }
          />
          <p className="text-[11px] text-muted-foreground">
            Leave as &ldquo;No Preference&rdquo; if you would like our medical board to recommend the best matching specialists.
          </p>
        </div>

        {/* Preferred City */}
        <div className="space-y-1.5">
          <label
            htmlFor="preferredCity"
            className="block text-xs font-semibold text-foreground"
          >
            Preferred City in India
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CITY_OPTIONS.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => onUpdate({ preferredCity: city })}
                className={cn(
                  'px-3 py-2 rounded-2xl text-xs font-semibold border transition-colors text-center truncate',
                  formData.preferredCity === city
                    ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                    : 'bg-card border-input text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Travel Timeline */}
        <div className="space-y-1.5">
          <label
            htmlFor="travelTimeline"
            className="block text-xs font-semibold text-foreground"
          >
            Expected Travel Timeline
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TIMELINE_OPTIONS.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => onUpdate({ travelTimeline: time })}
                className={cn(
                  'px-3 py-2 rounded-2xl text-xs font-semibold border transition-colors text-center truncate',
                  formData.travelTimeline === time
                    ? 'bg-accent border-primary text-primary shadow-subtle ring-1 ring-primary'
                    : 'bg-card border-input text-muted-foreground hover:text-foreground hover:bg-secondary'
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Notes */}
        <div className="space-y-1.5">
          <label
            htmlFor="additionalNotes"
            className="block text-xs font-semibold text-foreground"
          >
            Additional Questions or Travel Logistics Notes (Optional)
          </label>
          <textarea
            id="additionalNotes"
            rows={2}
            value={formData.additionalNotes || ''}
            onChange={(e) => onUpdate({ additionalNotes: e.target.value })}
            placeholder="e.g. Need wheelchair assistance, visa letter for 2 attendants, Arabic translator..."
            className="w-full p-3 rounded-2xl border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 transition-colors resize-none"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-6 rounded-full border border-border hover:bg-secondary text-foreground font-semibold text-xs transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-primary hover:bg-primary/90 active:translate-y-[1px] text-primary-foreground font-semibold text-xs shadow-coral transition-colors flex items-center justify-center gap-2"
        >
          <span>Next: Medical Reports</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
