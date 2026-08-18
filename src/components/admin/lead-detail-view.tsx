'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  MessageCircle,
  Download,
  FileText,
  FileImage,
  Save,
  Check,
  User,
  Activity,
  FileCheck,
  Loader2,
} from 'lucide-react'
import { MedicalInquiry, InquiryStatus } from '@/lib/types'
import { createWhatsAppChatUrl } from '@/lib/inquiry-schema'
import { cn } from '@/lib/utils'

const STATUS_OPTIONS: InquiryStatus[] = [
  'New',
  'Contacted',
  'Reports Pending',
  'Reports Received',
  'Under Review',
  'Hospital Coordination',
  'Treatment Proposal Shared',
  'Follow-up',
  'Converted',
  'Lost',
  'Closed',
]

interface LeadDetailViewProps {
  inquiry: MedicalInquiry
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))}\u00A0${sizes[i]}`
}

export function LeadDetailView({ inquiry: initialInquiry }: LeadDetailViewProps) {
  const [inquiry, setInquiry] = React.useState<MedicalInquiry>(initialInquiry)
  const [status, setStatus] = React.useState<string>(initialInquiry.status)
  const [assignedTo, setAssignedTo] = React.useState<string>(initialInquiry.assignedTo || '')
  const [staffNotes, setStaffNotes] = React.useState<string>(initialInquiry.staffNotes || '')
  const [nextFollowUpAt, setNextFollowUpAt] = React.useState<string>(
    initialInquiry.nextFollowUpAt
      ? new Date(initialInquiry.nextFollowUpAt).toISOString().split('T')[0]
      : ''
  )
  const [isSaving, setIsSaving] = React.useState(false)
  const [saveSuccess, setSaveSuccess] = React.useState(false)
  const [saveError, setSaveError] = React.useState<string | null>(null)

  const whatsappUrl = createWhatsAppChatUrl(
    inquiry.whatsapp,
    inquiry.referenceNumber,
    inquiry.patientName,
    inquiry.treatmentName
  )

  const handleSaveChanges = async () => {
    try {
      setIsSaving(true)
      setSaveError(null)
      setSaveSuccess(false)

      const res = await fetch(`/api/inquiries/${inquiry.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status,
          assignedTo,
          staffNotes,
          nextFollowUpAt: nextFollowUpAt || null,
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to update lead details.')
      }

      const data = await res.json()
      setInquiry(data.inquiry)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err: any) {
      setSaveError(err.message || 'Error updating lead.')
    } finally {
      setIsSaving(false)
    }
  }

  const reports = inquiry.reports || []

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/leads"
            className="h-10 px-4 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] text-xs font-semibold transition-colors flex items-center gap-2 shadow-subtle"
          >
            <ArrowLeft className="h-4 w-4 text-[#E85D42]" />
            <span>Back to Leads</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-bold text-[#E85D42] dark:text-[#EB5A3C]">
              {inquiry.referenceNumber}
            </span>
            <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FAF8F4] dark:bg-white/10 text-[#1E1A14] dark:text-[#F4F0E8] border border-[#EFECE6] dark:border-white/10">
              {status}
            </span>
          </div>
        </div>

        {/* WhatsApp Direct Action */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-full bg-[#2D5A43] hover:bg-[#234734] active:scale-[0.98] text-white text-xs font-bold flex items-center gap-2 shadow-sage transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Open WhatsApp Chat</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Left Column (Lead Info) + Right Column (CRM Controls) */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left Column (7 cols): Patient & Medical Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient Profile Card */}
          <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] p-6 shadow-warm-card space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94] border-b border-[#EFECE6] dark:border-white/10 pb-3">
              <User className="h-4 w-4 text-[#E85D42]" />
              <span>Patient Profile</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-xs">
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Patient Name</span>
                <span className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] text-sm">
                  {inquiry.patientName}
                </span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Email Address</span>
                <a
                  href={`mailto:${inquiry.email}`}
                  className="font-medium text-[#E85D42] hover:underline"
                >
                  {inquiry.email}
                </a>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Phone Number</span>
                <span className="font-mono text-[#1E1A14] dark:text-[#F4F0E8]">{inquiry.phone}</span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">WhatsApp Number</span>
                <span className="font-mono text-[#1E1A14] dark:text-[#F4F0E8]">{inquiry.whatsapp}</span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Country / City</span>
                <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                  {inquiry.country} {inquiry.city ? `(${inquiry.city})` : ''}
                </span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Age / Gender</span>
                <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                  {inquiry.age} years • {inquiry.gender}
                </span>
              </div>
            </div>
          </div>

          {/* Medical Requirements Card */}
          <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] p-6 shadow-warm-card space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94] border-b border-[#EFECE6] dark:border-white/10 pb-3">
              <Activity className="h-4 w-4 text-[#E85D42]" />
              <span>Medical Condition &amp; Treatment</span>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Requested Treatment</span>
                <span className="font-bold text-[#E85D42] text-sm">
                  {inquiry.treatmentName}
                </span>
                {inquiry.treatmentOther && (
                  <p className="text-[#6E675F] dark:text-[#A69E94] mt-1 italic">
                    Other: {inquiry.treatmentOther}
                  </p>
                )}
              </div>

              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Diagnosis / Description</span>
                <div className="mt-1.5 p-4 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 text-[#1E1A14] dark:text-[#F4F0E8] whitespace-pre-wrap leading-relaxed">
                  {inquiry.diagnosis}
                </div>
              </div>

              {(inquiry.medicalHistory || inquiry.currentCondition) && (
                <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-[#EFECE6] dark:border-white/10">
                  {inquiry.medicalHistory && (
                    <div>
                      <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Medical History</span>
                      <p className="text-[#1E1A14] dark:text-[#F4F0E8] mt-0.5">
                        {inquiry.medicalHistory}
                      </p>
                    </div>
                  )}
                  {inquiry.currentCondition && (
                    <div>
                      <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Current Condition</span>
                      <p className="text-[#1E1A14] dark:text-[#F4F0E8] mt-0.5">
                        {inquiry.currentCondition}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-3 pt-2 border-t border-[#EFECE6] dark:border-white/10">
                <div>
                  <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Preferred Hospital</span>
                  <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                    {inquiry.preferredHospitalName || 'No preference'}
                  </span>
                </div>
                <div>
                  <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Preferred City</span>
                  <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                    {inquiry.preferredCity || 'No Preference'}
                  </span>
                </div>
                <div>
                  <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Travel Timeline</span>
                  <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                    {inquiry.travelTimeline || 'Just exploring options'}
                  </span>
                </div>
              </div>

              {inquiry.additionalNotes && (
                <div className="pt-2 border-t border-[#EFECE6] dark:border-white/10">
                  <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Patient Notes</span>
                  <p className="text-[#1E1A14] dark:text-[#F4F0E8] italic mt-0.5">
                    {inquiry.additionalNotes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Uploaded Reports Card */}
          <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] p-6 shadow-warm-card space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFECE6] dark:border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94]">
                <FileCheck className="h-4 w-4 text-[#2D5A43]" />
                <span>Uploaded Medical Reports ({reports.length})</span>
              </div>
            </div>

            {reports.length === 0 ? (
              <p className="text-xs text-[#6E675F] dark:text-[#A69E94] italic py-2">
                No medical files attached. Request diagnostic reports via WhatsApp.
              </p>
            ) : (
              <div className="space-y-2.5">
                {reports.map((report) => {
                  const isPdf = report.fileType.includes('pdf') || report.fileName.endsWith('.pdf')
                  const downloadUrl = `/api/inquiries/${inquiry.id}/reports/${report.id}`

                  return (
                    <div
                      key={report.id}
                      className="p-3.5 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-white/5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div
                          className={cn(
                            'h-9 w-9 rounded-xl flex items-center justify-center shrink-0 text-white shadow-subtle',
                            isPdf ? 'bg-[#E85D42]' : 'bg-[#2D5A43]'
                          )}
                        >
                          {isPdf ? <FileText className="h-4 w-4" /> : <FileImage className="h-4 w-4" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-[#1E1A14] dark:text-[#F4F0E8] truncate">
                            {report.fileName}
                          </p>
                          <p className="text-[11px] text-[#6E675F] font-mono tabular-nums">
                            {formatBytes(report.fileSize)}
                          </p>
                        </div>
                      </div>

                      <a
                        href={downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 px-4 rounded-full border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-black/20 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold flex items-center gap-1.5 transition-colors shadow-subtle"
                      >
                        <Download className="h-3.5 w-3.5 text-[#E85D42]" />
                        <span>View / Download</span>
                      </a>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (5 cols): Admin CRM Status, Notes & Assignment */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] p-6 shadow-warm-card space-y-4">
            <h2 className="text-sm font-bold text-[#1E1A14] dark:text-[#F4F0E8] uppercase tracking-wider font-mono border-b border-[#EFECE6] dark:border-white/10 pb-3">
              Case Coordinator Desk
            </h2>

            {/* Status Selector */}
            <div className="space-y-1.5">
              <label htmlFor="lead-status" className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">
                Inquiry Status
              </label>
              <select
                id="lead-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-11 px-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#E85D42]"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Assigned Staff */}
            <div className="space-y-1.5">
              <label htmlFor="assignedTo" className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">
                Assigned Medical Coordinator
              </label>
              <input
                id="assignedTo"
                type="text"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                placeholder="e.g. Dr. Priya Sharma, Rahul V."
                className="w-full h-11 px-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-xs text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] focus:outline-none focus:ring-2 focus:ring-[#E85D42]"
              />
            </div>

            {/* Next Follow-up Date */}
            <div className="space-y-1.5">
              <label htmlFor="nextFollowUp" className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">
                Next Follow-Up Date
              </label>
              <input
                id="nextFollowUp"
                type="date"
                value={nextFollowUpAt}
                onChange={(e) => setNextFollowUpAt(e.target.value)}
                className="w-full h-11 px-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-xs text-[#1E1A14] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#E85D42] font-mono"
              />
            </div>

            {/* Staff Internal Notes */}
            <div className="space-y-1.5">
              <label htmlFor="staffNotes" className="block text-xs font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">
                Internal Case Notes
              </label>
              <textarea
                id="staffNotes"
                rows={4}
                value={staffNotes}
                onChange={(e) => setStaffNotes(e.target.value)}
                placeholder="Doctor recommendations, hospital cost comparisons shared, medical visa invitation status…"
                className="w-full p-3.5 rounded-2xl border border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-xs text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] focus:outline-none focus:ring-2 focus:ring-[#E85D42]"
              />
            </div>

            {/* Save Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveChanges}
                className="w-full h-12 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-coral transition-all disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving Updates…</span>
                  </>
                ) : saveSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-white" />
                    <span>Saved Successfully!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save CRM Updates</span>
                  </>
                )}
              </button>
            </div>

            {saveError && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {saveError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
