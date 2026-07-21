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
import { Footer } from '@/components/lyfboat/footer'
import { StickyContact } from '@/components/lyfboat/sticky-contact'
import { QuoteModal } from '@/components/lyfboat/quote-modal'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 transition-colors">
      <TopBar />
      <Header />

      <main className="flex-1">
        <Hero />
        <PopularProcedures />
        <HowItWorks />
        <FeaturedIn />
        <FeaturedHospitals />
        <Testimonials />
        <Accreditations />
        <PopularDestinations />
        <TeleconsultationCTA />
        <WhyUseLyfboat />
        <TopSpecialities />
        <RecentArticles />
      </main>

      <Footer />

      {/* Floating elements */}
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
