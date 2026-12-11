import { notFound } from 'next/navigation'
import { getDoctorFullDetail } from '@/lib/doctor-utils'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { SampleDesignSwitcher } from '@/components/doctor-profile/sample-design-switcher'
import { SampleClinicalEditorial } from '@/components/doctor-profile/samples/sample-clinical-editorial'

const DEFAULT_SAMPLE_ID = '6d8f6077-a0b2-4a2e-bd23-0a8610b0d34c' // Dr. A. B. Gopalamurugan (Chennai)

export default async function DoctorSample1Page({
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
          active={1}
          doctorId={detail.doctor.id}
          doctorName={detail.profileExtra?.title || detail.doctor.name}
        />
      </div>
      <main className="flex-1">
        <SampleClinicalEditorial
          doctor={detail.doctor}
          profileExtra={detail.profileExtra}
          hospitalId={detail.hospitalId}
          relatedDoctors={detail.relatedDoctors}
        />
      </main>
      <Footer />
    </div>
  )
}
