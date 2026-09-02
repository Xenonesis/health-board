import Link from 'next/link'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { CaseTrackerView } from '@/components/portal/case-tracker-view'

export const metadata = {
  title: 'Track Patient Case Status | MediserveIndia Patient Portal',
  description: 'Enter your case reference number to track medical reviews, hospital quotations, and treatment travel schedule in real time.',
}

export default function CaseStatusPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <CaseTrackerView />
      </main>

      <Footer />
    </div>
  )
}
