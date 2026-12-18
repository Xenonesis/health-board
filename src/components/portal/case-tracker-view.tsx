'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Clock,
  MessageCircle,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'
interface TrackedCase {
  id: string
  referenceNumber: string
  patientName: string
  treatmentName: string
  country: string
  status: string
  createdAt: string
  preferredHospitalName?: string
  staffNotes?: string
  reportsCount?: number
  reports?: Array<{ id: string; fileName: string }>
}

export function CaseTrackerView() {
  const [referenceInput, setReferenceInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [caseData, setCaseData] = useState<TrackedCase | null>(null)
  const [error, setError] = useState<string | null>(null)
  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!referenceInput.trim()) {
      setError('Please enter your Case Reference Number or Email.')
      return
    }

    setLoading(true)
    setError(null)
    setCaseData(null)

    try {
      const res = await fetch(
        `/api/patient/inquiry/${encodeURIComponent(referenceInput.trim())}`
      )
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Medical case not found. Please verify your reference number.')
      } else {
        setCaseData(data.case)
      }
    } catch {
      setError('Network connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-muted border border-border text-[11px] font-mono font-medium text-foreground">
          <Clock className="h-3 w-3" />
          <span>REAL-TIME PATIENT CASE TRACKER</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          Track Your Medical Treatment Inquiry
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          Enter your reference ID (e.g. <span className="font-mono text-foreground font-medium">MSI-2026-XXXXXX</span>) or registered email to check real-time surgeon reviews and quotation progress.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="p-6 sm:p-8 rounded-xl bg-card border border-border/70 dark:border-border/60 shadow-layered space-y-4">
        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              required
              value={referenceInput}
              onChange={(e) => setReferenceInput(e.target.value)}
              placeholder="e.g. MSI-2026-9481 or your email address"
              className="w-full h-11 pl-10 pr-3.5 rounded-md bg-background border border-border/80 text-xs sm:text-sm font-mono placeholder:font-sans placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-11 px-6 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            <span>Track Progress</span>
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
          <span>Need help finding your reference ID? Check your inquiry confirmation email or SMS.</span>
          <Link href="/portal/login" className="text-foreground hover:underline font-medium">
            Sign in to Portal →
          </Link>
        </div>
      </div>

      {/* Error View */}
      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 text-xs flex items-start gap-2.5 animate-in fade-in">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>{error}</div>
        </div>
      )}

      {/* Case Found Result Dossier */}
      {caseData && (
        <div className="p-6 sm:p-8 rounded-xl bg-card border border-border/70 dark:border-border/60 shadow-layered space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-[2px] bg-muted border border-border font-mono text-xs font-semibold text-foreground">
                  #{caseData.referenceNumber}
                </span>
                <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                  {caseData.status}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-foreground tracking-tight mt-2">
                {caseData.treatmentName}
              </h2>
              <p className="text-xs text-muted-foreground">
                Patient: <span className="font-semibold text-foreground">{caseData.patientName}</span> ({caseData.country})
              </p>
            </div>

            <a
              href={`https://wa.me/919217070594?text=Hello%2C%20I%20am%20tracking%20Case%20%23${caseData.referenceNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-md bg-[#008f17] hover:bg-[#007a14] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer w-fit shadow-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Coordinator</span>
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-muted/40 border border-border/70">
              <div className="text-muted-foreground text-[10px] font-mono uppercase">Case Timeline</div>
              <div className="font-semibold text-foreground mt-1">
                {new Date(caseData.createdAt).toLocaleDateString()}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-muted/40 border border-border/70">
              <div className="text-muted-foreground text-[10px] font-mono uppercase">Preferred Center</div>
              <div className="font-semibold text-foreground mt-1 truncate">
                {caseData.preferredHospitalName || 'Multi-Center Evaluation'}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-muted/40 border border-border/70">
              <div className="text-muted-foreground text-[10px] font-mono uppercase">Diagnostic Reports</div>
              <div className="font-semibold text-foreground mt-1">
                {caseData.reportsCount} File(s) Attached
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-border">
            <span className="text-xs text-muted-foreground">
              Doctor second opinion review SLA: <strong className="text-foreground">&lt; 24 Hours</strong>
            </span>
            <Link
              href="/portal/login"
              className="text-xs font-semibold text-foreground hover:underline flex items-center gap-1"
            >
              <span>Open in Full Patient Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
