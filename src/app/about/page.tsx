'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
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
  PlaneTakeoff,
  HeartPulse,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { AnimatedCounter } from '@/components/mediserve/animated-counter'
import { cn } from '@/lib/utils'
export default function AboutPage() {
  const pillars = [
    {
      title: 'NABH & JCI Clinical Governance',
      desc: 'We strictly partner with tertiary care institutions accredited by the Joint Commission International (USA) and National Accreditation Board for Hospitals.',
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-teal-500/10',
      iconColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'Zero Upfront Markups',
      desc: 'Patients receive direct hospital invoices with transparent surgical package price bands in USD and INR. No hidden agent commissions.',
      icon: Award,
      color: 'from-amber-500/20 to-orange-500/10',
      iconColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    },
    {
      title: '24/7 Dedicated Case Desk',
      desc: 'Dedicated multilingual medical desk for medical visa assistance, airport transfers, hotel coordination, and translator escorts.',
      icon: Clock,
      color: 'from-sky-500/20 to-blue-500/10',
      iconColor: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    },
    {
      title: 'Board-Certified Specialists',
      desc: 'Direct case evaluations and treatment protocols reviewed by department chairs and fellowship-trained medical faculty.',
      icon: Stethoscope,
      color: 'from-purple-500/20 to-indigo-500/10',
      iconColor: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    },
  ]

  const stats = [
    { end: 15000, suffix: '+', label: 'International Patients Assisted' },
    { end: 50, suffix: '+', label: 'NABH & JCI Partner Hospitals' },
    { end: 450, suffix: '+', label: 'Board-Certified Surgeons' },
    { end: 24, prefix: '< ', suffix: ' Hours', label: 'Doctor Review Turnaround SLA' },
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
        <section className="py-16 md:py-24 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>ABOUT MEDISERVEINDIA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight">
              Bridging International Patients with World-Class Surgical Excellence
            </h1>

            <p className="text-muted-foreground text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
              MediserveIndia is India's leading medical travel concierge and hospital navigation network. We empower cross-border patients from the Middle East, Africa, Europe, and Central Asia to access accredited super-specialty hospitals with zero hassle and transparent pricing.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/medical-inquiry"
                className="group/btn h-10 px-6 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold flex items-center gap-2 transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                <span>Request Free Doctor Opinion</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/hospitals"
                className="h-10 px-6 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore Partner Hospitals</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Animated Stats Matrix */}
        <section className="py-12 border-b border-border bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map((s, idx) => (
                <div 
                  key={idx} 
                  className="p-6 rounded-[10px] bg-card border border-border/80 hover:border-primary/40 hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-1.5"
                >
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-primary">
                    <AnimatedCounter 
                      end={s.end} 
                      suffix={s.suffix} 
                      prefix={s.prefix} 
                    />
                  </div>
                  <div className="text-xs text-muted-foreground font-medium leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Pillars Bento Grid */}
        <section className="py-16 md:py-24 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-12">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-mono font-bold uppercase text-primary tracking-wider">
                OUR CLINICAL STANDARDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                Why International Patients Trust MediserveIndia
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {pillars.map((p, idx) => {
                const Icon = p.icon
                return (
                  <div
                    key={idx}
                    className="group p-8 rounded-[12px] bg-card border border-border/80 hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 space-y-4 relative overflow-hidden"
                  >
                    <div className={cn("h-12 w-12 rounded-[8px] border flex items-center justify-center transition-all duration-300 group-hover:scale-110", p.iconColor)}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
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
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                Complete End-to-End Care Protocol
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                From initial teleconsultation to discharge and safe return flight, we handle every logistical step.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="group p-6 rounded-[10px] bg-card border border-border/80 hover:border-[#3b89ff]/50 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-[4px] bg-[#3b89ff]/10 text-[#3b89ff] border border-[#3b89ff]/20">
                  <Clock className="h-3.5 w-3.5" />
                  STAGE 01
                </div>
                <h4 className="text-sm font-bold text-foreground group-hover:text-[#3b89ff] transition-colors">Pre-Arrival Evaluation</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Medical records reviewed by multi-disciplinary doctor panels with customized quotation in &lt; 24h.
                </p>
              </div>

              <div className="group p-6 rounded-[10px] bg-card border border-border/80 hover:border-emerald-500/50 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-[4px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <PlaneTakeoff className="h-3.5 w-3.5" />
                  STAGE 02
                </div>
                <h4 className="text-sm font-bold text-foreground group-hover:text-emerald-500 transition-colors">Arrival &amp; Inpatient Care</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Priority airport transfer, local SIM cards, dedicated case manager, and hospital admission.
                </p>
              </div>

              <div className="group p-6 rounded-[10px] bg-card border border-border/80 hover:border-[#7a3dff]/50 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-[4px] bg-[#7a3dff]/10 text-[#7a3dff] border border-[#7a3dff]/20">
                  <HeartPulse className="h-3.5 w-3.5" />
                  STAGE 03
                </div>
                <h4 className="text-sm font-bold text-foreground group-hover:text-[#7a3dff] transition-colors">Post-Op &amp; Tele-Followup</h4>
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
