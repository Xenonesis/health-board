import { notFound } from 'next/navigation'
import { getDoctorFullDetail } from '@/lib/doctor-utils'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { SampleDesignSwitcher } from '@/components/doctor-profile/sample-design-switcher'
import { SampleOfficialDossier } from '@/components/doctor-profile/samples/sample-official-dossier'

const DEFAULT_SAMPLE_ID = '8e8bf294-abb9-46da-a7ed-6c9931f57b26' // Dr. A. Ajay Reddy (Hyderabad)

export default async function DoctorSample3Page({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id } = await searchParams
  const targetId = id || DEFAULT_SAMPLE_ID
  const detail = await getDoctorFullDetail(targetId)
  if (!detail) notFound()

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
        <SampleDesignSwitcher
          active={3}
          doctorId={detail.doctor.id}
          doctorName={detail.profileExtra?.title || detail.doctor.name}
        />
      </div>
      <main className="flex-1">
        <SampleOfficialDossier
          doctor={detail.doctor}
          profileExtra={detail.profileExtra}
          hospitalId={detail.hospitalId}
        />
      </main>
      <Footer />
    </div>
  )
}
