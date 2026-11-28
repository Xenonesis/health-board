import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Hero } from '@/components/mediserve/hero'
import { TopSpecialities } from '@/components/mediserve/top-specialities'
import { PopularProcedures } from '@/components/mediserve/popular-procedures'
import { FeaturedHospitals } from '@/components/mediserve/featured-hospitals'
import { HowItWorks } from '@/components/mediserve/how-it-works'
import { CostCalculator } from '@/components/mediserve/cost-calculator'
import { CostComparisonChart } from '@/components/mediserve/cost-comparison-chart'
import { PopularDestinations } from '@/components/mediserve/popular-destinations'
import { Testimonials } from '@/components/mediserve/testimonials'
import { Accreditations } from '@/components/mediserve/accreditations'
import { FAQSection } from '@/components/mediserve/faq-section'
import { RecentArticles } from '@/components/mediserve/recent-articles'
import { Newsletter } from '@/components/mediserve/newsletter'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { ScrollProgress } from '@/components/mediserve/scroll-progress'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ScrollProgress />

      {/* Permanent Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-xs">
        <TopBar />
        <Header />
      </div>

      <main id="main-content" className="flex-1">
        <Hero />
        <TopSpecialities />
        <PopularProcedures />
        <FeaturedHospitals />
        <HowItWorks />
        <CostCalculator />
        <CostComparisonChart />
        <PopularDestinations />
        <Testimonials />
        <Accreditations />
        <FAQSection />
        <RecentArticles />
        <Newsletter />
      </main>

      <Footer />

      <StickyContact />
      <QuoteModal />
    </div>
  )
}
