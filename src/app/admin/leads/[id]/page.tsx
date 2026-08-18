import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { db } from '@/lib/db'
import { LeadDetailView } from '@/components/admin/lead-detail-view'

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

  const serialized = {
    ...inquiry,
    createdAt: inquiry.createdAt.toISOString(),
    updatedAt: inquiry.updatedAt.toISOString(),
    nextFollowUpAt: inquiry.nextFollowUpAt ? inquiry.nextFollowUpAt.toISOString() : null,
    reports: inquiry.reports.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    })),
  }

  return (
    <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#12100E] text-[#1E1A14] dark:text-[#F4F0E8] p-4 sm:p-10">
      <LeadDetailView inquiry={serialized as any} />
    </div>
  )
}
