import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Hero } from '@/components/mediserve/hero'
import { ComparePackagesSection } from '@/components/mediserve/compare-packages-section'
import { PopularProcedures } from '@/components/mediserve/popular-procedures'
import { HowItWorks } from '@/components/mediserve/how-it-works'
import { TheHospitalsWeTrust } from '@/components/mediserve/the-hospitals-we-trust'
import { TheIndiaAdvantage } from '@/components/mediserve/the-india-advantage'
import { FeaturedIn } from '@/components/mediserve/featured-in'
import { FeaturedHospitals } from '@/components/mediserve/featured-hospitals'
import { Accreditations } from '@/components/mediserve/accreditations'
import { PopularDestinations } from '@/components/mediserve/popular-destinations'
import { RecentArticles } from '@/components/mediserve/recent-articles'
import { TopSpecialities } from '@/components/mediserve/top-specialities'
import { TeleconsultationCTA } from '@/components/mediserve/teleconsultation-cta'
import { CostCalculator } from '@/components/mediserve/cost-calculator'
import { CostComparisonChart } from '@/components/mediserve/cost-comparison-chart'
import { Testimonials } from '@/components/mediserve/testimonials'
import { FAQSection } from '@/components/mediserve/faq-section'
import { Newsletter } from '@/components/mediserve/newsletter'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { ScrollProgress } from '@/components/mediserve/scroll-progress'
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <ScrollProgress />
      
      {/* Permanent Fixed Sticky Navigation — Never hides or shifts on scroll */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        <Hero />
        <ComparePackagesSection />
        <PopularProcedures />
        <HowItWorks />
        <TheHospitalsWeTrust />
        <TheIndiaAdvantage />
        <CostComparisonChart />
        <CostCalculator />
        <FeaturedIn />
        <FeaturedHospitals />
        <Accreditations />
        <PopularDestinations />
        <Testimonials />
        <TeleconsultationCTA />
        <TopSpecialities />
        <FAQSection />
        <RecentArticles />
        <Newsletter />
      </main>

      <Footer />

      {/* Floating elements */}
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
