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
      badge="CLEAR ANSWERS"
      badgeIcon={<HelpCircle className="h-3.5 w-3.5" />}
      title="Frequently Asked Questions"
      description="Clear, honest answers about hospital selection, doctor credentials, medical visas, and cost transparency in India."
      variant="linen"
    >
      <div className="max-w-4xl mx-auto">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A69E94]" />
          <Input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search questions about travel, visas, hospital costs…"
            className="pl-11 h-12 rounded-full border-[#E4DFD7] dark:border-white/10 bg-white dark:bg-[#1F1B16] focus-visible:ring-2 focus-visible:ring-[#E85D42] text-xs font-medium text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94]"
          />
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setOpenItem(undefined) }}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all border',
                activeCategory === cat
                  ? 'bg-[#E85D42] text-white border-transparent shadow-coral'
                  : 'bg-[#FAF8F4] dark:bg-white/5 border-[#EFECE6] dark:border-white/10 text-[#6E675F] dark:text-[#A69E94] hover:bg-[#F2EFE9]'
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
                    <div className="h-7 w-7 rounded-xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42]">
                      {categoryIcons[category] || <HelpCircle className="h-3.5 w-3.5" />}
                    </div>
                    <h3 className="font-bold text-xs font-mono uppercase tracking-wider text-[#1E1A14] dark:text-[#F4F0E8]">{category}</h3>
                    <div className="flex-1 h-px bg-[#EFECE6] dark:bg-white/10" />
                  </div>
                )}
                <Accordion
                  type="single"
                  collapsible
                  value={openItem}
                  onValueChange={setOpenItem}
                  className="bg-white dark:bg-[#1F1B16] rounded-3xl border border-[#EFECE6] dark:border-white/10 shadow-warm-card overflow-hidden divide-y divide-[#EFECE6] dark:divide-white/5"
                >
                  {items.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id} className="border-0">
                      <AccordionTrigger className="px-6 py-4.5 hover:no-underline hover:bg-[#FAF8F4] dark:hover:bg-white/5 transition-colors text-sm font-bold text-[#1E1A14] dark:text-[#F4F0E8] data-[state=open]:text-[#E85D42]">
                        <span className="text-left">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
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
            <div className="h-16 w-16 rounded-2xl bg-[#FFF5F2] flex items-center justify-center mx-auto mb-4 text-[#E85D42]">
              <Search className="h-8 w-8" />
            </div>
            <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-1">No matching questions</h3>
            <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">Try searching another keyword or contact us on WhatsApp.</p>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 rounded-3xl bg-[#FAF8F4] dark:bg-[#1F1B16] border border-[#EFECE6] dark:border-white/10 shadow-warm-card">
          <div className="h-12 w-12 rounded-2xl bg-[#2D5A43]/10 text-[#2D5A43] dark:text-[#366A50] flex items-center justify-center mx-auto mb-3.5 shadow-subtle">
            <MessageCircle className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-base text-[#1E1A14] dark:text-[#F4F0E8] mb-1">Still have questions?</h3>
          <p className="text-xs text-[#6E675F] dark:text-[#A69E94] mb-5 max-w-md mx-auto">
            Our medical coordination desk answers case queries and provides doctor evaluations 24/7.
          </p>
          <a
            href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20have%20questions%20about%20treatment%20in%20India."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2D5A43] hover:bg-[#234734] active:scale-[0.98] text-white font-semibold text-xs shadow-sage transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat With a Medical Coordinator</span>
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
