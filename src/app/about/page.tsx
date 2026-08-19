import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ShieldCheck,
  Award,
  Users,
  Building2,
  Stethoscope,
  HeartHandshake,
  CheckCircle2,
  Clock,
  ArrowRight,
  Globe2,
  PhoneCall,
  Sparkles,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

export const metadata: Metadata = {
  title: 'About MediserveIndia | Leading Medical Tourism & Patient Concierge',
  description:
    'MediserveIndia connects international patients with NABH and JCI accredited tertiary hospitals, world-renowned surgeons, and 24/7 medical case coordination in India.',
  keywords: [
    'about MediserveIndia',
    'medical tourism India accreditation',
    'NABH JCI hospitals India',
    'patient concierge India',
    'international patient assistance',
  ],
}

export default function AboutPage() {
  const pillars = [
    {
      title: 'NABH & JCI Clinical Governance',
      desc: 'We strictly partner with tertiary care institutions accredited by the Joint Commission International (USA) and National Accreditation Board for Hospitals.',
      icon: ShieldCheck,
    },
    {
      title: 'Zero Upfront Markups',
      desc: 'Patients receive direct hospital invoices with transparent surgical package price bands in USD and INR. No hidden agent commissions.',
      icon: Award,
    },
    {
      title: '24/7 Case Coordination',
      desc: 'Dedicated multilingual medical desk for medical visa assistance, airport transfers, hotel coordination, and translator escorts.',
      icon: Clock,
    },
    {
      title: 'Board-Certified Specialists',
      desc: 'Direct case evaluations and treatment protocols reviewed by department chairs and fellowship-trained medical faculty.',
      icon: Stethoscope,
    },
  ]

  const stats = [
    { value: '15,000+', label: 'International Patients Assisted' },
    { value: '50+', label: 'NABH & JCI Partner Hospitals' },
    { value: '450+', label: 'Board-Certified Surgeons' },
    { value: '< 24 Hours', label: 'Doctor Review Turnaround SLA' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Header */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="py-16 md:py-24 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-foreground" />
              <span>ABOUT MEDISERVEINDIA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight leading-tight">
              Bridging International Patients with World-Class Surgical Excellence
            </h1>

            <p className="text-muted-foreground text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
              MediserveIndia is India's leading medical travel concierge and hospital navigation network. We empower cross-border patients from the Middle East, Africa, Europe, and Central Asia to access accredited super-specialty hospitals with zero hassle and transparent pricing.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/medical-inquiry"
                className="h-10 px-5 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-medium flex items-center gap-2 hover:bg-[#222222] dark:hover:bg-[#eaeaea] transition-colors"
              >
                <span>Request Free Doctor Opinion</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/hospitals"
                className="h-10 px-5 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium flex items-center gap-2 transition-colors"
              >
                <span>Explore Partner Hospitals</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Matrix */}
        <section className="py-12 border-b border-border bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((s, idx) => (
                <div key={idx} className="p-6 rounded-[8px] bg-card border border-border shadow-xs">
                  <div className="text-2xl sm:text-3xl font-semibold font-mono text-foreground mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-16 md:py-24 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-12">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase text-muted-foreground tracking-wider">
                OUR CLINICAL STANDARDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mt-2">
                Why International Patients Trust MediserveIndia
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {pillars.map((p, idx) => {
                const Icon = p.icon
                return (
                  <div
                    key={idx}
                    className="p-8 rounded-[8px] bg-card border border-border hover:shadow-layered transition-all space-y-3"
                  >
                    <div className="h-10 w-10 rounded-[4px] bg-muted border border-border text-foreground flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 360-Degree Concierge Protocol */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Complete End-to-End Care Protocol
              </h2>
              <p className="text-xs text-muted-foreground">
                From initial teleconsultation to discharge and safe return flight, we handle every logistical step.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-[8px] bg-card border border-border space-y-2">
                <div className="text-xs font-mono font-semibold text-[#3b89ff]">STAGE 01</div>
                <h4 className="text-sm font-semibold text-foreground">Pre-Arrival Evaluation</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Medical records reviewed by multi-disciplinary doctor panels with customized quotation in &lt; 24h.
                </p>
              </div>

              <div className="p-6 rounded-[8px] bg-card border border-border space-y-2">
                <div className="text-xs font-mono font-semibold text-[#008f17] dark:text-[#00d722]">STAGE 02</div>
                <h4 className="text-sm font-semibold text-foreground">Arrival &amp; Inpatient Care</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Priority airport transfer, local SIM cards, dedicated case manager, and hospital admission.
                </p>
              </div>

              <div className="p-6 rounded-[8px] bg-card border border-border space-y-2">
                <div className="text-xs font-mono font-semibold text-[#7a3dff]">STAGE 03</div>
                <h4 className="text-sm font-semibold text-foreground">Post-Op &amp; Tele-Followup</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Rehabilitation guidance, fit-to-fly certification, and continuous teleconsultation after returning home.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
