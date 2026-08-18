import type { Metadata } from 'next'
import { LeadsTable } from '@/components/admin/leads-table'
import { AdminNavbar } from '@/components/admin/admin-navbar'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Patient Leads CRM | MediserveIndia Admin',
  description: 'Manage incoming medical inquiry leads, hospital quotes, and patient coordination.',
}

export default async function AdminLeadsPage() {
  const session = await getAdminSession()

  // Defense-in-depth redirect if session is missing
  if (!session) {
    redirect('/admin/login?redirect=/admin/leads')
  }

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
    <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#12100E] text-[#1E1A14] dark:text-[#F4F0E8]">
      {/* Admin Top Navigation */}
      <AdminNavbar
        adminEmail={session.email}
        adminName={session.name}
        adminRole={session.role}
      />

      <div className="p-4 sm:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFECE6] dark:border-white/10 pb-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1A14] dark:text-[#F4F0E8]">
                Patient Case CRM
              </h1>
              <p className="text-xs text-[#6E675F] dark:text-[#A69E94] mt-1">
                Real-time incoming medical inquiries from international patients.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/medical-inquiry"
                className="h-10 px-5 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white text-xs font-bold flex items-center gap-2 shadow-coral transition-all"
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
    </div>
  )
}
