'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Clock,
  CheckCircle2,
  FileText,
  Upload,
  MessageCircle,
  Building2,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  Download,
  AlertCircle,
  Phone,
  Plane,
  RefreshCw,
  Plus,
  ExternalLink,
} from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatPrice } from '@/lib/utils'

interface ReportItem {
  id: string
  fileName: string
  fileType: string
  fileSize: number
  storagePath: string
  createdAt: string
}

interface CaseItem {
  id: string
  referenceNumber: string
  patientName: string
  email: string
  phone: string
  whatsapp: string
  country: string
  city?: string
  age: number
  gender: string
  treatmentName: string
  diagnosis: string
  medicalHistory?: string
  currentCondition?: string
  preferredHospitalName: string
  travelTimeline: string
  status: string
  staffNotes?: string
  reports: ReportItem[]
  createdAt: string
  updatedAt: string
}

const STAGES = [
  { id: 'submitted', label: '1. Medical Case Submitted', desc: 'Case registered with triage coordinator' },
  { id: 'review', label: '2. Specialist Doctor Review', desc: 'Panel analyzing medical reports & imaging' },
  { id: 'quotation', label: '3. Hospital Quote & Treatment Plan', desc: 'Itemized hospital estimates delivered' },
  { id: 'travel', label: '4. Visa Invitation & Admission', desc: 'Visa letter issued & coordinator assigned' },
]

function getStageIndex(status: string) {
  const s = status.toLowerCase()
  if (s.includes('scheduled') || s.includes('admit') || s.includes('travel')) return 3
  if (s.includes('quoted') || s.includes('plan')) return 2
  if (s.includes('review') || s.includes('triage')) return 1
  return 0
}

export function PatientDashboardView({
  patient,
  inquiries: initialInquiries,
}: {
  patient: any
  inquiries: CaseItem[]
}) {
  const [inquiries, setInquiries] = useState<CaseItem[]>(initialInquiries)
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    initialInquiries[0]?.id || ''
  )
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const { currency } = useCurrencyStore()

  const activeCase = inquiries.find((c) => c.id === selectedCaseId) || inquiries[0]
  const currentStageIdx = activeCase ? getStageIndex(activeCase.status) : 0

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0 || !activeCase) return

    setUploading(true)
    setUploadSuccess(false)

    try {
      const file = files[0]
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()
      if (data.success && data.file) {
        // Add to active case locally
        const newReport: ReportItem = {
          id: data.file.id,
          fileName: data.file.fileName,
          fileType: data.file.fileType,
          fileSize: data.file.fileSize,
          storagePath: data.file.storagePath,
          createdAt: new Date().toISOString(),
        }

        setInquiries((prev) =>
          prev.map((c) =>
            c.id === activeCase.id
              ? { ...c, reports: [...(c.reports || []), newReport] }
              : c
          )
        )
        setUploadSuccess(true)
        setTimeout(() => setUploadSuccess(false), 4000)
      }
    } catch (err) {
      console.error('File upload failed:', err)
      alert('Upload failed. Please check file size (<10MB) and try again.')
    } finally {
      setUploading(false)
    }
  }

  if (!activeCase) {
    return (
      <div className="text-center py-16 bg-card rounded-[8px] border border-border p-8 space-y-4">
        <div className="h-12 w-12 rounded-[4px] bg-muted mx-auto flex items-center justify-center text-foreground">
          <FileText className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">No Medical Inquiries Found</h2>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto">
          You have not submitted a medical case yet. Request a free doctor review and hospital price quotation now.
        </p>
        <Link
          href="/medical-inquiry"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[4px] bg-primary text-primary-foreground text-xs font-medium"
        >
          <span>Submit Medical Inquiry</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      {/* Case Selector Tabs (if patient has multiple cases) */}
      {inquiries.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
          <span className="text-xs font-mono font-medium text-muted-foreground uppercase mr-2">
            Your Cases:
          </span>
          {inquiries.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCaseId(c.id)}
              className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors border cursor-pointer ${
                c.id === activeCase.id
                  ? 'bg-foreground text-background font-semibold border-foreground'
                  : 'bg-card text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              #{c.referenceNumber} ({c.treatmentName})
            </button>
          ))}
        </div>
      )}

      {/* Main Active Case Banner */}
      <div className="p-6 rounded-[8px] bg-card border border-border space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-[2px] bg-muted border border-border font-mono text-xs font-semibold text-foreground">
                #{activeCase.referenceNumber}
              </span>
              <span
                className={`text-xs font-mono font-medium px-2.5 py-1 rounded-[2px] ${
                  activeCase.status === 'New'
                    ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                    : activeCase.status === 'Quoted'
                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                    : activeCase.status === 'Scheduled'
                    ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
                    : 'bg-muted text-foreground border border-border'
                }`}
              >
                Status: {activeCase.status.toUpperCase()}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                Submitted {new Date(activeCase.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h1 className="text-2xl font-semibold text-foreground tracking-tight mt-3">
              {activeCase.treatmentName}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Diagnosis: {activeCase.diagnosis} • Preferred Center: {activeCase.preferredHospitalName}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/919217070594?text=Hello%20MediserveIndia%2C%20I%20am%20following%20up%20on%20my%20Case%20%23${activeCase.referenceNumber}%20(${activeCase.treatmentName})`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-[4px] bg-[#008f17] hover:bg-[#007a14] text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Coordinator</span>
            </a>
          </div>
        </div>

        {/* 4-Stage Progressive Timeline */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono font-medium text-muted-foreground uppercase">
            <span>Case Progress Workflow</span>
            <span className="text-foreground font-semibold">
              Step {currentStageIdx + 1} of 4
            </span>
          </div>

          <div className="grid sm:grid-cols-4 gap-3">
            {STAGES.map((st, idx) => {
              const isCompleted = idx < currentStageIdx
              const isCurrent = idx === currentStageIdx
              return (
                <div
                  key={st.id}
                  className={`p-4 rounded-[6px] border transition-all ${
                    isCompleted
                      ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-800 dark:text-emerald-300'
                      : isCurrent
                      ? 'bg-muted border-foreground text-foreground shadow-xs font-semibold'
                      : 'bg-card border-border text-muted-foreground opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase font-bold">
                      {isCompleted ? (
                        <span className="flex items-center gap-1 text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Done
                        </span>
                      ) : isCurrent ? (
                        <span className="flex items-center gap-1 text-blue-600">
                          <Clock className="h-3.5 w-3.5 animate-pulse" /> In Progress
                        </span>
                      ) : (
                        `Stage ${idx + 1}`
                      )}
                    </span>
                  </div>
                  <div className="text-xs font-medium leading-snug">{st.label}</div>
                  <div className="text-[11px] text-muted-foreground mt-1 leading-normal font-normal">
                    {st.desc}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Grid: Diagnostic Documents & Hospital Plan */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Uploaded Medical Reports & Additional Uploads */}
        <div className="lg:col-span-7 p-6 rounded-[8px] bg-card border border-border space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Uploaded Diagnostic Files &amp; Scans
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                MRI, CT scans, blood panels, and clinical discharge summaries.
              </p>
            </div>

            <label className="h-8 px-3 rounded-[4px] bg-foreground text-background hover:opacity-90 text-xs font-medium flex items-center gap-1.5 transition-opacity cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              <span>{uploading ? 'Uploading...' : 'Add Scan/Report'}</span>
              <input
                type="file"
                disabled={uploading}
                onChange={handleFileUpload}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
              />
            </label>
          </div>

          {uploadSuccess && (
            <div className="p-3 rounded-[4px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Medical file securely uploaded and attached to Case #{activeCase.referenceNumber}.</span>
            </div>
          )}

          {(!activeCase.reports || activeCase.reports.length === 0) ? (
            <div className="text-center py-10 border border-dashed border-border rounded-[6px] space-y-2">
              <FileText className="h-8 w-8 text-muted-foreground mx-auto" />
              <div className="text-xs text-muted-foreground">
                No diagnostic documents attached to this case yet.
              </div>
              <p className="text-[11px] text-muted-foreground max-w-xs mx-auto">
                Uploading your recent medical reports helps surgeons provide exact pricing and treatment recommendations.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {activeCase.reports.map((r, idx) => (
                <div
                  key={r.id || idx}
                  className="p-3.5 rounded-[4px] bg-muted/40 border border-border flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-8 w-8 rounded-[4px] bg-background border border-border flex items-center justify-center text-foreground shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-foreground truncate">
                        {r.fileName}
                      </div>
                      <div className="text-[10px] text-muted-foreground font-mono">
                        {r.fileType || 'Medical Report'} • {((r.fileSize || 500000) / (1024 * 1024)).toFixed(2)} MB
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-[2px] border border-emerald-500/20">
                      Encrypted
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Cols: Hospital Plan & Coordinator Contacts */}
        <div className="lg:col-span-5 space-y-6">
          {/* Coordinator Card */}
          <div className="p-6 rounded-[8px] bg-card border border-border space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-[4px] bg-background border border-border flex items-center justify-center text-foreground font-bold">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-foreground">
                  Assigned Case Coordinator Desk
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  Senior Medical Facilitator • Delhi NCR Hub
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-[4px] bg-muted/40 border border-border space-y-2 text-xs">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Official Desk SLA:</span>
                <span className="font-mono text-foreground font-medium">&lt; 24h Second Opinion</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>WhatsApp Desk:</span>
                <a
                  href={`https://wa.me/919217070594?text=Hello%2C%20I%20would%20like%20a%20clinical%20update%20on%20my%20Case%20%23${activeCase.referenceNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-foreground hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Email Dossier:</span>
                <a href="mailto:connect@mediserveindia.com" className="font-mono text-foreground hover:underline">
                  connect@mediserveindia.com
                </a>
              </div>
            </div>

            <a
              href={`https://wa.me/919217070594?text=Hello%2C%20I%20would%20like%20a%20clinical%20update%20on%20my%20Case%20%23${activeCase.referenceNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 rounded-[4px] bg-[#008f17] hover:bg-[#007a14] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Direct WhatsApp Chat</span>
            </a>
          </div>

          {/* Medical Visa & Travel Assistance Banner */}
          <div className="p-6 rounded-[8px] bg-muted/40 border border-border space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Plane className="h-4 w-4 text-foreground" />
              <span>Medical Visa &amp; Airport Concierge</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Once your treatment plan is confirmed, Mediserve generates an official <strong>Hospital Visa Invitation Letter (MED-VISA)</strong> within 4 hours for Indian embassy clearance.
            </p>
            <div className="text-[11px] text-muted-foreground font-mono">
              Airport Pickup &amp; SIM Card Assistance included at zero fee.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
