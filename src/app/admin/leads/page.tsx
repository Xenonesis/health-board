import type { Metadata } from 'next'
import { LeadsTable } from '@/components/admin/leads-table'
import { db } from '@/lib/db'
import Link from 'next/link'
import { Building2, Plus, ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Patient Leads CRM | MediserveIndia Admin',
  description: 'Manage incoming medical inquiry leads, hospital quotes, and patient coordination.',
}

export default async function AdminLeadsPage() {
  const initialInquiries = await db.medicalInquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: {
      reports: {
        select: {
          id: true,
          fileName: true,
          fileType: true,
          fileSize: true,
          createdAt: true,
        },
      },
    },
  })

  // Format dates for serialization to client component
  const serialized = initialInquiries.map((inq) => ({
    ...inq,
    createdAt: inq.createdAt.toISOString(),
    updatedAt: inq.updatedAt.toISOString(),
    nextFollowUpAt: inq.nextFollowUpAt ? inq.nextFollowUpAt.toISOString() : null,
    reports: inq.reports.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    })),
  }))

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Portal</span>
              </Link>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
              Patient Leads CRM
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time incoming medical inquiries from international patients.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/medical-inquiry"
              className="h-10 px-4 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>New Patient Inquiry</span>
            </Link>
          </div>
        </div>

        {/* Leads Table Container */}
        <LeadsTable initialInquiries={serialized as any} />
      </div>
    </div>
  )
}
