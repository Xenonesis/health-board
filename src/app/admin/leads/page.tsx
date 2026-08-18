import type { Metadata } from 'next'
import { LeadsTable } from '@/components/admin/leads-table'
import { db } from '@/lib/db'
import Link from 'next/link'
import { Plus, ArrowLeft } from 'lucide-react'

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

  // Helper to safely format dates
  const toIso = (d: any) => (d ? (d instanceof Date ? d.toISOString() : new Date(d).toISOString()) : null)

  // Format dates for serialization to client component
  const serialized = initialInquiries.map((inq) => ({
    ...inq,
    createdAt: toIso(inq.createdAt),
    updatedAt: toIso(inq.updatedAt),
    nextFollowUpAt: toIso(inq.nextFollowUpAt),
    reports: (inq.reports || []).map((r: any) => ({
      ...r,
      createdAt: toIso(r.createdAt),
    })),
  }))

  return (
    <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#12100E] text-[#1E1A14] dark:text-[#F4F0E8] p-4 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFECE6] dark:border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="text-xs text-[#6E675F] dark:text-[#A69E94] hover:text-[#1E1A14] flex items-center gap-1 font-medium"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#E85D42]" />
                <span>Return to Healthcare Portal</span>
              </Link>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#1E1A14] dark:text-[#F4F0E8] mt-1.5">
              Patient Case CRM
            </h1>
            <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">
              Real-time incoming medical inquiries from international patients.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/medical-inquiry"
              className="h-11 px-6 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white text-xs font-bold flex items-center gap-2 shadow-coral transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Create Patient Inquiry</span>
            </Link>
          </div>
        </div>

        {/* Leads Table Container */}
        <LeadsTable initialInquiries={serialized as any} />
      </div>
    </div>
  )
}
