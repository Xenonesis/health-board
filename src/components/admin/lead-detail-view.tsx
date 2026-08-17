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
  Clock,
  User,
  Activity,
  Calendar,
  Building2,
  MapPin,
  FileCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { MedicalInquiry, MedicalReport, InquiryStatus } from '@/lib/types'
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
            className="h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Leads</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-mono text-lg font-bold text-sky-700 dark:text-sky-400">
              {inquiry.referenceNumber}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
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
            className="h-10 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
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
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-800 pb-2">
              <User className="h-4 w-4 text-sky-600" />
              <span>Patient Profile</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">Patient Name</span>
                <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  {inquiry.patientName}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Email Address</span>
                <a
                  href={`mailto:${inquiry.email}`}
                  className="font-medium text-sky-600 hover:underline"
                >
                  {inquiry.email}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Phone Number</span>
                <span className="font-mono text-slate-900 dark:text-slate-100">{inquiry.phone}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">WhatsApp Number</span>
                <span className="font-mono text-slate-900 dark:text-slate-100">{inquiry.whatsapp}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Country / City</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {inquiry.country} {inquiry.city ? `(${inquiry.city})` : ''}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Age / Gender</span>
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {inquiry.age} years • {inquiry.gender}
                </span>
              </div>
            </div>
          </div>

          {/* Medical Requirements Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Activity className="h-4 w-4 text-sky-600" />
              <span>Medical Condition &amp; Treatment</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">Requested Treatment</span>
                <span className="font-bold text-sky-700 dark:text-sky-400 text-sm">
                  {inquiry.treatmentName}
                </span>
                {inquiry.treatmentOther && (
                  <p className="text-slate-700 dark:text-slate-300 mt-1 italic">
                    Other: {inquiry.treatmentOther}
                  </p>
                )}
              </div>

              <div>
                <span className="text-slate-500 block text-[11px]">Diagnosis / Description</span>
                <div className="mt-1 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {inquiry.diagnosis}
                </div>
              </div>

              {(inquiry.medicalHistory || inquiry.currentCondition) && (
                <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {inquiry.medicalHistory && (
                    <div>
                      <span className="text-slate-500 block text-[11px]">Medical History</span>
                      <p className="text-slate-800 dark:text-slate-200 mt-0.5">
                        {inquiry.medicalHistory}
                      </p>
                    </div>
                  )}
                  {inquiry.currentCondition && (
                    <div>
                      <span className="text-slate-500 block text-[11px]">Current Condition</span>
                      <p className="text-slate-800 dark:text-slate-200 mt-0.5">
                        {inquiry.currentCondition}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-slate-500 block text-[11px]">Preferred Hospital</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {inquiry.preferredHospitalName || 'No preference'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Preferred City</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {inquiry.preferredCity || 'No Preference'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Travel Timeline</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {inquiry.travelTimeline || 'Just exploring options'}
                  </span>
                </div>
              </div>

              {inquiry.additionalNotes && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 block text-[11px]">Patient Notes</span>
                  <p className="text-slate-700 dark:text-slate-300 italic mt-0.5">
                    {inquiry.additionalNotes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Uploaded Reports Card */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <FileCheck className="h-4 w-4 text-sky-600" />
                <span>Uploaded Medical Reports ({reports.length})</span>
              </div>
            </div>

            {reports.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-2">
                No medical files attached. You can request reports from the patient on WhatsApp.
              </p>
            ) : (
              <div className="space-y-2">
                {reports.map((report) => {
                  const isPdf = report.fileType.includes('pdf') || report.fileName.endsWith('.pdf')
                  const downloadUrl = `/api/inquiries/${inquiry.id}/reports/${report.id}`

                  return (
                    <div
                      key={report.id}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div
                          className={cn(
                            'h-8 w-8 rounded-lg flex items-center justify-center shrink-0 text-white',
                            isPdf ? 'bg-red-500' : 'bg-sky-600'
                          )}
                        >
                          {isPdf ? <FileText className="h-4 w-4" /> : <FileImage className="h-4 w-4" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                            {report.fileName}
                          </p>
                          <p className="text-[11px] text-slate-500 font-mono">
                            {formatBytes(report.fileSize)}
                          </p>
                        </div>
                      </div>

                      <a
                        href={downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium flex items-center gap-1.5 transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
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
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
              CRM Case Management
            </h2>

            {/* Status Selector */}
            <div className="space-y-1.5">
              <label htmlFor="lead-status" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Lead Status
              </label>
              <select
                id="lead-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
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
              <label htmlFor="assignedTo" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Assigned Coordinator
              </label>
              <input
                id="assignedTo"
                type="text"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                placeholder="e.g. Dr. Priya Sharma, Rahul V."
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            {/* Next Follow-up Date */}
            <div className="space-y-1.5">
              <label htmlFor="nextFollowUp" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Next Follow-Up Date
              </label>
              <input
                id="nextFollowUp"
                type="date"
                value={nextFollowUpAt}
                onChange={(e) => setNextFollowUpAt(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600 font-mono"
              />
            </div>

            {/* Staff Internal Notes */}
            <div className="space-y-1.5">
              <label htmlFor="staffNotes" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Internal Case Notes
              </label>
              <textarea
                id="staffNotes"
                rows={4}
                value={staffNotes}
                onChange={(e) => setStaffNotes(e.target.value)}
                placeholder="Doctor recommendations, price estimates shared, passport copy received, etc…"
                className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            {/* Save Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveChanges}
                className="w-full h-11 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving Changes…</span>
                  </>
                ) : saveSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    <span>Changes Saved!</span>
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
