import { redirect } from 'next/navigation'
import { getPatientSession } from '@/lib/patient-auth'
import { db } from '@/lib/db'
import { PatientNavbar } from '@/components/portal/patient-navbar'
import { PatientDashboardView } from '@/components/portal/patient-dashboard-view'

export const dynamic = 'force-dynamic'

export default async function PatientPortalDashboardPage() {
  const session = await getPatientSession()

  if (!session) {
    redirect('/portal/login')
  }

  // Fetch inquiries for this patient
  const inquiries = await db.medicalInquiry.findMany({
    where: {
      OR: [
        { email: session.email },
        ...(session.referenceNumber ? [{ referenceNumber: session.referenceNumber }] : []),
      ],
    },
    orderBy: { createdAt: 'desc' },
    include: {
      reports: true,
    },
  })

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col transition-colors">
      <PatientNavbar
        patientName={session.patientName}
        referenceNumber={session.referenceNumber}
        email={session.email}
      />
      <main className="flex-1 max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PatientDashboardView patient={session} inquiries={inquiries as unknown as Parameters<typeof PatientDashboardView>[0]['inquiries']} />
      </main>
    </div>
  )
}
