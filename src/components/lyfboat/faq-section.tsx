'use client'

import { useState, useMemo } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Search, HelpCircle, MessageCircle, CreditCard, Plane, Shield, Stethoscope, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface FAQ {
  id: string
  category: string
  question: string
  answer: string
}

const faqs: FAQ[] = [
  // General
  { id: 'g1', category: 'General', question: 'What is medical tourism and how does Lyfboat help?', answer: 'Medical tourism is traveling to another country for medical treatment. Lyfboat connects you with verified, accredited hospitals worldwide, offering price comparisons, expert medical opinions, teleconsultation, and 24/7 patient assistance — all free of charge.' },
  { id: 'g2', category: 'General', question: 'Is Lyfboat a medical service provider?', answer: 'No, Lyfboat is a medical advisory and discount platform. We connect patients with top hospitals abroad, negotiate discounted rates, and provide end-to-end support. We do not provide medical treatment directly.' },
  { id: 'g3', category: 'General', question: 'How does Lyfboat make money?', answer: 'Lyfboat earns a commission from partner hospitals when patients choose to proceed with treatment. There is absolutely no charge to patients for our advisory and comparison services.' },
  { id: 'g4', category: 'General', question: 'Is my personal information safe with Lyfboat?', answer: 'Absolutely. We follow strict data protection protocols and HIPAA guidelines. Your medical records and personal information are encrypted and never shared without your explicit consent.' },

  // Treatments
  { id: 't1', category: 'Treatments', question: 'What treatments are available through Lyfboat?', answer: 'We cover over 50 treatments including knee replacement, hip replacement, heart bypass, angioplasty, cancer treatment, liver transplant, kidney transplant, hair transplant, dental implants, bariatric surgery, spine surgery, IVF, cosmetic surgery, and more.' },
  { id: 't2', category: 'Treatments', question: 'How do I choose the right treatment and hospital?', answer: 'Our expert medical advisors help you assess your condition, recommend suitable treatment options, and match you with the best hospitals based on your medical needs, budget, and preferences. You can compare hospitals side-by-side using our comparison tool.' },
  { id: 't3', category: 'Treatments', question: 'Can I get a second opinion before treatment?', answer: 'Yes! We offer free expert medical opinions from our network of specialists. Upload your reports, and our medical team will provide a second opinion to help you make an informed decision.' },
  { id: 't4', category: 'Treatments', question: 'How do I know which treatment I need?', answer: 'If you are unsure about the specific treatment, share your medical reports with our team. Our medical advisors will review your case and recommend the most appropriate treatment options.' },

  // Costs & Payments
  { id: 'c1', category: 'Costs & Payments', question: 'How much can I save with medical tourism?', answer: 'Indian patients save 30-50% compared to other metro hospitals — with EMI options available from partner banks. International patients save 50-80% compared to US/UK prices. For example, a knee replacement costing ₹6,00,000 in top Indian hospitals compares to $35,000 in the US, with equally high standards of care.' },
  { id: 'c2', category: 'Costs & Payments', question: 'What does the treatment cost include?', answer: 'The quoted cost usually includes the surgical procedure, hospital stay, surgeon fees, anesthesia, nursing care, and standard medications. Some packages may also include airport transfers, local transportation, and accommodation for the patient.' },
  { id: 'c3', category: 'Costs & Payments', question: 'Are there any hidden charges?', answer: 'No. We provide transparent pricing with a detailed breakdown. Our cost calculator gives you a comprehensive estimate including medical costs, accommodation, companion expenses, and logistics.' },
  { id: 'c4', category: 'Costs & Payments', question: 'How do I pay for my treatment?', answer: 'Payment is made directly to the hospital. Most hospitals accept international wire transfers, credit cards, and some also offer financing options. Your Lyfboat advisor will guide you through the payment process.' },

  // Travel & Stay
  { id: 'tr1', category: 'Travel & Stay', question: 'How long do I need to stay abroad for treatment?', answer: 'The duration varies by procedure. For surgeries like knee replacement, plan for 10-14 days including pre-op preparation, surgery, and initial recovery. Our team helps you plan the entire stay.' },
  { id: 'tr2', category: 'Travel & Stay', question: 'Can a companion travel with me?', answer: 'Yes, most patients bring 1-2 companions. Our packages include companion accommodation options, and hospitals often provide facilities for attendants.' },
  { id: 'tr3', category: 'Travel & Stay', question: 'What about follow-up care after returning home?', answer: 'Hospitals provide detailed discharge summaries and follow-up instructions. Many offer virtual follow-up consultations. We coordinate with local doctors in your home country for continued care.' },
  { id: 'tr4', category: 'Travel & Stay', question: 'Do you help with travel arrangements?', answer: 'Yes! Our patient support team assists with visa invitation letters, airport transfers, accommodation booking, and local transportation. We make your medical travel seamless.' },

  // Quality & Safety
  { id: 'q1', category: 'Quality & Safety', question: 'Are the hospitals accredited and reliable?', answer: 'All partner hospitals are carefully vetted and accredited by international bodies like JCI (Joint Commission International) or national accreditation bodies like NABH. We verify credentials, success rates, and patient reviews.' },
  { id: 'q2', category: 'Quality & Safety', question: 'What if something goes wrong during treatment?', answer: 'Partner hospitals have comprehensive medical liability insurance and protocols for managing complications. Your Lyfboat advisor remains available 24/7 to assist with any concerns.' },
  { id: 'q3', category: 'Quality & Safety', question: 'Do the doctors speak English?', answer: 'Yes, all our partner hospitals have English-speaking doctors and international patient coordinators. Many hospitals also provide translation services for other languages.' },
  { id: 'q4', category: 'Quality & Safety', question: 'How do you verify hospital quality?', answer: 'We conduct thorough due diligence including verification of accreditations, review of success rates, analysis of patient feedback, hospital site visits, and continuous quality monitoring.' },
]

const categories = ['All', 'General', 'Treatments', 'Costs & Payments', 'Travel & Stay', 'Quality & Safety']

const categoryIcons: Record<string, React.ReactNode> = {
  'General': <HelpCircle className="h-4 w-4" />,
  'Treatments': <Stethoscope className="h-4 w-4" />,
  'Costs & Payments': <CreditCard className="h-4 w-4" />,
  'Travel & Stay': <Plane className="h-4 w-4" />,
  'Quality & Safety': <Shield className="h-4 w-4" />,
}

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [openItem, setOpenItem] = useState<string | undefined>(undefined)

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesSearch = searchQuery === '' ||
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = activeCategory === 'All' || faq.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  const groupedFaqs = useMemo(() => {
    if (activeCategory !== 'All') {
      return { [activeCategory]: filteredFaqs }
    }
    const grouped: Record<string, FAQ[]> = {}
    filteredFaqs.forEach(faq => {
      if (!grouped[faq.category]) grouped[faq.category] = []
      grouped[faq.category].push(faq)
    })
    return grouped
  }, [filteredFaqs, activeCategory])

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white dark:bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-sky-50/50 dark:bg-sky-950/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-50/50 dark:bg-cyan-950/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <HelpCircle className="h-3.5 w-3.5" />
            FAQ
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Everything you need to know about medical tourism and how Lyfboat works.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="pl-11 h-12 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus-visible:ring-2 focus-visible:ring-sky-400 text-sm"
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenItem(undefined) }}
                className={cn(
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all',
                  activeCategory === cat
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-200 dark:shadow-sky-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-950/40'
                )}
              >
                {categoryIcons[cat]}
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ accordions grouped by category */}
          {Object.entries(groupedFaqs).length > 0 ? (
            <div className="space-y-6">
              {Object.entries(groupedFaqs).map(([category, items]) => (
                <div key={category}>
                  {activeCategory === 'All' && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-7 w-7 rounded-lg bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center text-sky-600 dark:text-sky-400">
                        {categoryIcons[category] || <HelpCircle className="h-3.5 w-3.5" />}
                      </div>
                      <h3 className="font-bold text-sm text-slate-700 dark:text-slate-200">{category}</h3>
                      <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
                    </div>
                  )}
                  <Accordion
                    type="single"
                    collapsible
                    value={openItem}
                    onValueChange={setOpenItem}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800"
                  >
                    {items.map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id} className="border-0">
                        <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-sky-50/50 dark:hover:bg-sky-950/20 transition-colors text-sm font-semibold text-slate-800 dark:text-slate-100 data-[state=open]:text-sky-600 dark:data-[state=open]:text-sky-400">
                          <span className="text-left">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="h-16 w-16 rounded-2xl bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-sky-500" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">No matching questions</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Try a different search term or category.</p>
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-10 text-center p-6 rounded-2xl bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-slate-800 dark:to-slate-800 border border-sky-100 dark:border-slate-700">
            <MessageCircle className="h-8 w-8 text-sky-500 mx-auto mb-3" />
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">Still have questions?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Our medical advisors are here to help you 24/7.</p>
            <a
              href="tel:+919810147453"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold text-sm transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Talk to an Advisor
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
