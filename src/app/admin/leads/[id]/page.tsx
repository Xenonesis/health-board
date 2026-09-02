import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'
import { LeadDetailView } from '@/components/admin/lead-detail-view'
import { AdminNavbar } from '@/components/admin/admin-navbar'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Inquiry ${id} | MediserveIndia Admin`,
  }
}

export default async function LeadDetailPage({ params }: PageProps) {
  const session = await getAdminSession()

  if (!session) {
    const { id } = await params
    redirect(`/admin/login?redirect=/admin/leads/${id}`)
  }

  const { id } = await params

  const inquiry = await db.medicalInquiry.findFirst({
    where: {
      OR: [{ id }, { referenceNumber: id }],
    },
    include: {
      reports: true,
    },
  })

  if (!inquiry) {
    notFound()
  }

  const toIso = (d: any) => (d ? (d instanceof Date ? d.toISOString() : new Date(d).toISOString()) : null)

  const serialized = {
    ...inquiry,
    createdAt: toIso(inquiry.createdAt),
    updatedAt: toIso(inquiry.updatedAt),
    nextFollowUpAt: toIso(inquiry.nextFollowUpAt),
    reports: (inquiry.reports || []).map((r: any) => ({
      ...r,
      createdAt: toIso(r.createdAt),
    })),
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminNavbar
        adminEmail={session.email}
        adminName={session.name}
        adminRole={session.role}
      />
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-[1720px] mx-auto">
          <LeadDetailView inquiry={serialized as unknown as Parameters<typeof LeadDetailView>[0]['inquiry']} />
        </div>
      </div>
    </div>
  )
}
