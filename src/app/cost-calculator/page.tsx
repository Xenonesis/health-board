import type { Metadata } from 'next'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { CostCalculator } from '@/components/mediserve/cost-calculator'
import { CostComparisonChart } from '@/components/mediserve/cost-comparison-chart'

export const metadata: Metadata = {
  title: 'Medical Cost Calculator | MediserveIndia',
  description: 'Estimate your complete medical treatment, hospital stay, and companion travel costs across top hospitals in India and worldwide.',
}

export default function CostCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 py-10 space-y-12">
        <CostCalculator />
        <CostComparisonChart />
      </main>

      <Footer />
      <StickyContact />
    </div>
  )
}
