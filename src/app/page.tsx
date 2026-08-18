import { TopBar } from '@/components/lyfboat/top-bar'
import { Header } from '@/components/lyfboat/header'
import { Hero } from '@/components/lyfboat/hero'
import { PopularProcedures } from '@/components/lyfboat/popular-procedures'
import { HowItWorks } from '@/components/lyfboat/how-it-works'
import { FeaturedIn } from '@/components/lyfboat/featured-in'
import { Testimonials } from '@/components/lyfboat/testimonials'
import { FeaturedHospitals } from '@/components/lyfboat/featured-hospitals'
import { Accreditations } from '@/components/lyfboat/accreditations'
import { PopularDestinations } from '@/components/lyfboat/popular-destinations'
import { WhyUseLyfboat } from '@/components/lyfboat/why-use-lyfboat'
import { RecentArticles } from '@/components/lyfboat/recent-articles'
import { TopSpecialities } from '@/components/lyfboat/top-specialities'
import { TeleconsultationCTA } from '@/components/lyfboat/teleconsultation-cta'
import { CostCalculator } from '@/components/lyfboat/cost-calculator'
import { CostComparisonChart } from '@/components/lyfboat/cost-comparison-chart'
import { PatientReviews } from '@/components/lyfboat/patient-reviews'
import { FAQSection } from '@/components/lyfboat/faq-section'
import { Newsletter } from '@/components/lyfboat/newsletter'
import { Footer } from '@/components/lyfboat/footer'
import { StickyContact } from '@/components/lyfboat/sticky-contact'
import { QuoteModal } from '@/components/lyfboat/quote-modal'
import { CompareBar } from '@/components/lyfboat/compare-hospitals'
import { ScrollProgress } from '@/components/lyfboat/scroll-progress'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#12100E] transition-colors">
      <ScrollProgress />
      <TopBar />
      <Header />

      <main className="flex-1">
        <Hero />
        <PopularProcedures />
        <HowItWorks />
        <FeaturedIn />
        <FeaturedHospitals />
        <CostCalculator />
        <CostComparisonChart />
        <Testimonials />
        <PatientReviews />
        <Accreditations />
        <PopularDestinations />
        <TeleconsultationCTA />
        <WhyUseLyfboat />
        <TopSpecialities />
        <FAQSection />
        <RecentArticles />
        <Newsletter />
      </main>

      <Footer />

      {/* Floating elements */}
      <StickyContact />
      <QuoteModal />
      <CompareBar />
    </div>
  )
}
