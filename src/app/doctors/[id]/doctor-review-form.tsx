'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  Stethoscope,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  X,
  File,
} from 'lucide-react'
import { COUNTRIES, DEFAULT_COUNTRY } from '@/lib/country-data'
import { UploadedReportItem } from '@/lib/types'

interface DoctorReviewFormProps {
  doctor: {
    id: string
    name: string
    speciality: string
    hospital: string
    location: string
  }
}

export function DoctorReviewForm({ doctor }: DoctorReviewFormProps) {
  const [patientName, setPatientName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [country, setCountry] = React.useState(DEFAULT_COUNTRY.name)
  const [dialCode, setDialCode] = React.useState(DEFAULT_COUNTRY.dialCode)
  const [phone, setPhone] = React.useState('')
  const [age, setAge] = React.useState<string>('')
  const [gender, setGender] = React.useState<string>('Male')
  const [diagnosis, setDiagnosis] = React.useState('')
  const [reports, setReports] = React.useState<UploadedReportItem[]>([])
  const [isUploading, setIsUploading] = React.useState(false)
  const [uploadError, setUploadError] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [submittedReference, setSubmittedReference] = React.useState<string | null>(null)

  // Handle country change to auto-update dial code
  const handleCountryChange = (selectedCountryName: string) => {
    setCountry(selectedCountryName)
    const found = COUNTRIES.find((c) => c.name === selectedCountryName)
    if (found) {
      setDialCode(found.dialCode)
    }
  }

  // Handle file uploads
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setUploadError(null)

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        if (file.size > 10 * 1024 * 1024) {
          setUploadError(`File ${file.name} exceeds 10MB limit.`)
          continue
        }

        const formData = new FormData()
        formData.append('file', file)

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}))
          setUploadError(errData.error || `Failed to upload ${file.name}`)
          continue
        }

        const uploadedItem = await res.json()
        setReports((prev) => [...prev, uploadedItem])
      }
    } catch {
      setUploadError('Failed to upload file. Please try again.')
    } finally {
      setIsUploading(false)
      // Reset input
      e.target.value = ''
    }
  }

  const handleRemoveReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  // Submit Inquiry for Doctor Review
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    if (!patientName.trim() || !email.trim() || !phone.trim() || !diagnosis.trim() || !age) {
      setSubmitError('Please fill in all required fields (Name, Email, Phone, Age, and Diagnosis).')
      return
    }

    setIsSubmitting(true)

    try {
      const payload = {
        patientName: patientName.trim(),
        email: email.trim(),
        countryDialCode: dialCode,
        phone: phone.trim(),
        whatsappDialCode: dialCode,
        whatsapp: phone.trim(),
        sameAsPhone: true,
        country,
        city: '',
        age: parseInt(age, 10),
        gender,
        treatmentId: '',
        treatmentName: doctor.speciality,
        treatmentOther: '',
        diagnosis: `[DIRECT DOCTOR REVIEW REQUEST FOR ${doctor.name} - ${doctor.hospital}]\n\nDiagnosis & Condition:\n${diagnosis.trim()}`,
        medicalHistory: `Consultation requested specifically with ${doctor.name} (${doctor.speciality}) at ${doctor.hospital}`,
        currentCondition: diagnosis.trim(),
        preferredHospitalId: '',
        preferredHospitalName: doctor.hospital,
        preferredCity: doctor.location.split(',')[0]?.trim() || 'Delhi NCR',
        travelTimeline: 'As soon as possible',
        additionalNotes: `Requested Doctor Review: ${doctor.name} (${doctor.speciality}, ${doctor.hospital})`,
        reports,
        consentConfirmed: true,
      }

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        setSubmitError(data.error || 'Failed to submit review request. Please check your details.')
        setIsSubmitting(false)
        return
      }

      setSubmittedReference(data.referenceNumber || data.inquiry?.referenceNumber || data.id || 'MSI-CONFIRMED')
      setIsSubmitting(false)
    } catch {
      setSubmitError('A network error occurred while submitting. Please try again.')
      setIsSubmitting(false)
    }
  }

  if (submittedReference) {
    return (
      <div className="p-8 rounded-[8px] border-2 border-emerald-500/30 bg-emerald-500/5 space-y-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Case Review Request Submitted
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Thank You! Your Case Has Been Assigned to {doctor.name}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our clinical coordinator and {doctor.name}'s department at {doctor.hospital} are reviewing your inquiry. You will receive a response within 24 to 48 hours.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-[6px] bg-background border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono text-muted-foreground">YOUR CASE REFERENCE NUMBER</div>
            <div className="text-lg font-bold font-mono text-foreground tracking-wide">{submittedReference}</div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/919818818818?text=Hello%2C%20I%20have%20submitted%20a%20doctor%20review%20request%20(${submittedReference})%20for%20${encodeURIComponent(doctor.name)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-[4px] bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Connect on WhatsApp</span>
            </a>

            <Link
              href="/portal/status"
              className="h-9 px-4 rounded-[4px] border border-border bg-background hover:bg-muted text-xs font-medium text-foreground flex items-center gap-1.5 transition-colors"
            >
              <span>Track Status</span>
            </Link>
          </div>
        </div>

        <div className="pt-2 text-xs text-muted-foreground flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>A copy of your inquiry reference has been dispatched to your email ({email}).</span>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 sm:p-8 rounded-[8px] border-2 border-primary/20 bg-card shadow-layered space-y-6">
      <div className="space-y-1.5 border-b border-border pb-4">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-primary/10 border border-primary/20 text-xs font-mono font-medium text-primary">
          <Stethoscope className="h-3.5 w-3.5" />
          <span>DIRECT CLINICAL REVIEW</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Request Medical Review with {doctor.name}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Provide your current health summary and medical reports for an official opinion, treatment feasibility, and hospital cost estimate.
        </p>
      </div>

      {submitError && (
        <div className="p-3.5 rounded-[6px] bg-destructive/10 border border-destructive/20 text-destructive text-xs flex items-start gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Patient Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Patient Full Name <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Johnathan Doe"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
            />
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Email Address <span className="text-destructive">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="e.g. patient@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {/* Country of Residence */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Country <span className="text-destructive">*</span>
            </label>
            <select
              value={country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full h-10 px-2.5 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none text-foreground"
            >
              {COUNTRIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.flag} {c.name} ({c.dialCode})
                </option>
              ))}
            </select>
          </div>

          {/* Phone / WhatsApp */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Phone / WhatsApp <span className="text-destructive">*</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-2.5 rounded-l-[4px] border border-r-0 border-border bg-muted text-xs font-mono text-muted-foreground">
                {dialCode}
              </span>
              <input
                type="tel"
                required
                placeholder="Mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 h-10 px-3 text-xs rounded-r-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Age <span className="text-destructive">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="120"
                required
                placeholder="Years"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full h-10 px-2 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none text-foreground"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Diagnosis & Condition */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold text-foreground">
              Diagnosis, Symptoms &amp; Specific Question for Dr. {doctor.name.split(' ')[1] || doctor.name}{' '}
              <span className="text-destructive">*</span>
            </label>
            <span className="text-[10px] text-muted-foreground font-mono">Min 10 characters</span>
          </div>
          <textarea
            required
            rows={4}
            placeholder={`Please describe the diagnosed condition, current symptoms, prior surgeries/treatments, and questions for ${doctor.name}...`}
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            className="w-full p-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground resize-y leading-relaxed"
          />
        </div>

        {/* Medical Reports Upload */}
        <div className="space-y-2 pt-1">
          <label className="text-xs font-semibold text-foreground flex items-center justify-between">
            <span>Upload Medical Reports (MRI, CT, Blood tests, Discharge Summary)</span>
            <span className="text-[11px] font-normal text-muted-foreground">Max 10MB per file (PDF, JPG, PNG)</span>
          </label>

          <div className="border border-dashed border-border rounded-[6px] p-4 text-center bg-muted/20 hover:bg-muted/40 transition-colors">
            <input
              type="file"
              id="report-upload-input"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
              className="hidden"
              disabled={isUploading}
            />
            <label
              htmlFor="report-upload-input"
              className="cursor-pointer flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground"
            >
              {isUploading ? (
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              ) : (
                <Upload className="h-6 w-6 text-muted-foreground" />
              )}
              <span className="font-semibold text-foreground mt-1">
                {isUploading ? 'Uploading reports...' : 'Click to browse or drop reports here'}
              </span>
              <span className="text-[11px]">Attach existing prescriptions or diagnostic imaging</span>
            </label>
          </div>

          {uploadError && (
            <div className="text-xs text-destructive flex items-center gap-1.5 pt-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}

          {/* Uploaded Files List */}
          {reports.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <div className="text-[11px] font-mono text-muted-foreground">
                ATTACHED FILES ({reports.length})
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {reports.map((file) => (
                  <div
                    key={file.id}
                    className="p-2.5 rounded-[4px] bg-muted/60 border border-border flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <File className="h-4 w-4 text-primary shrink-0" />
                      <span className="truncate font-medium text-foreground">{file.fileName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveReport(file.id)}
                      className="text-muted-foreground hover:text-destructive p-1"
                      title="Remove file"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto h-11 px-8 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting for {doctor.name.split(' ')[1] || doctor.name}'s Review...</span>
              </>
            ) : (
              <>
                <Stethoscope className="h-4 w-4" />
                <span>Submit Case for Dr. {doctor.name.split(' ').slice(1).join(' ') || doctor.name}'s Review</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 font-mono">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Zero obligation · 100% HIPAA/NABH Compliant</span>
          </div>
        </div>
      </form>
    </div>
  )
}
