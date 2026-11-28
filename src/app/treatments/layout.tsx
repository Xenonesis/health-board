import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Medical Treatments & Surgeries in India | MediserveIndia',
  description:
    'Explore 55+ verified medical procedures and surgical packages across accredited JCI & NABH hospitals in India with transparent cost estimates.',
}

export default function TreatmentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
