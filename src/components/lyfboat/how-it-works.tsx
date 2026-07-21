'use client'

import { Search, FileText, CheckCircle2, Plane, Home, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Find & Compare Hospitals',
    description: 'Find extensive information on hospitals & doctors that can treat you. Compare prices, reviews, qualifications & facilities.',
    color: 'from-sky-400 to-sky-500',
  },
  {
    icon: FileText,
    title: 'Get Free Expert Opinion',
    description: 'Use our inquiry forms to contact providers of interest. Receive an expert medical opinion and treatment cost estimate.',
    color: 'from-cyan-400 to-sky-500',
  },
  {
    icon: CheckCircle2,
    title: 'Select Provider',
    description: 'Finalize the right provider for your treatment. Make an informed decision based on expert recommendations.',
    color: 'from-teal-400 to-cyan-500',
  },
  {
    icon: Plane,
    title: 'Plan Your Visit',
    description: 'Indian patients: visit your chosen hospital city. International patients: we help with travel, visa & accommodation. Our coordinators handle all logistics.',
    color: 'from-sky-500 to-blue-500',
  },
  {
    icon: Home,
    title: 'Treatment & Recovery',
    description: 'Get treated at your chosen hospital, pay directly, and recover with our care team available throughout. Indian patients: EMI options available.',
    color: 'from-emerald-400 to-teal-500',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-gradient-to-b from-slate-50 dark:from-slate-950 to-white dark:to-slate-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <ArrowRight className="h-3.5 w-3.5" />
            AS SIMPLE AS
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Your Medical Journey in 5 Simple Steps
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            From finding the right hospital to returning home healthy — we guide you through every step.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-200 via-sky-300 to-emerald-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
            {steps.map((step, idx) => (
              <div key={step.title} className="relative group">
                {/* Number badge */}
                <div className="absolute -top-2 -right-2 z-10 h-7 w-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center ring-4 ring-white dark:ring-slate-900">
                  {idx + 1}
                </div>

                {/* Card */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-medical transition-all duration-300 hover:-translate-y-1 h-full flex flex-col items-center text-center">
                  <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <step.icon className="h-8 w-8 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow between steps */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-12 -right-2 z-10 h-6 w-6 items-center justify-center bg-white dark:bg-slate-800 rounded-full border border-sky-100 dark:border-sky-900">
                    <ArrowRight className="h-3 w-3 text-sky-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <div className="mt-14 bg-gradient-to-r from-sky-500 to-sky-600 rounded-2xl p-8 lg:p-10 text-white text-center shadow-medical-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-300/20 rounded-full blur-3xl" />
          <div className="relative">
            <h3 className="text-xl lg:text-2xl font-bold mb-2">Ready to start your medical journey?</h3>
            <p className="text-sky-100 mb-5 max-w-xl mx-auto text-sm">
              Get a free expert opinion and treatment cost estimate from our verified hospitals within 24 hours.
            </p>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 bg-white text-sky-600 font-semibold px-6 py-3 rounded-lg hover:bg-sky-50 transition-colors shadow-lg"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
