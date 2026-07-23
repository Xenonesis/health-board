'use client'

import { useState, useMemo } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Search, HelpCircle, MessageCircle, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { cn } from '@/lib/utils'
import { faqs, categories, categoryIcons, type FAQ } from '@/components/lyfboat/data/faqs'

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
    <SectionWrapper
      id="faq"
      badge="FAQ"
      badgeIcon={<HelpCircle className="h-3.5 w-3.5" />}
      title="Frequently Asked Questions"
      description="Everything you need to know about medical tourism and how Lyfboat works."
      decorated
    >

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
    </SectionWrapper>
  )
}
