'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Search, HelpCircle, MessageCircle, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { cn } from '@/lib/utils'
import { faqs, categories, categoryIcons, type FAQ } from '@/components/mediserve/data/faqs'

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
      variant="white"
    >
      <div className="max-w-4xl mx-auto">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search questions about travel, visas, hospital costs…"
            className="pl-10 h-11 rounded-[4px] border-border bg-background focus-visible:ring-1 focus-visible:ring-foreground text-xs font-normal text-foreground placeholder:text-muted-foreground"
          />
        </div>
        {/* Category tabs (4px geometry with spring layoutId) */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(cat => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => { setActiveCategory(cat); setOpenItem(undefined) }}
                className={cn(
                  'relative flex items-center gap-1.5 px-4 py-2 rounded-[4px] text-xs font-medium transition-colors border cursor-pointer select-none active:scale-[0.97]',
                  isActive
                    ? 'text-primary-foreground border-primary'
                    : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-accent/60'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="faqCategoryTab"
                    className="absolute inset-0 bg-primary rounded-[3px] -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{categoryIcons[cat]}</span>
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        {/* FAQ accordions grouped by category */}
        {Object.entries(groupedFaqs).length > 0 ? (
          <div className="space-y-6">
            {Object.entries(groupedFaqs).map(([category, items]) => (
              <div key={category}>
                {activeCategory === 'All' && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-6 w-6 rounded-[2px] bg-muted flex items-center justify-center text-foreground">
                      {categoryIcons[category] || <HelpCircle className="h-3.5 w-3.5" />}
                    </div>
                    <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">{category}</h3>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                )}
                <Accordion
                  type="single"
                  collapsible
                  value={openItem}
                  onValueChange={setOpenItem}
                  className="bg-card rounded-[8px] border border-border overflow-hidden divide-y divide-border shadow-layered"
                >
                  {items.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id} className="border-0 group/item">
                      <AccordionTrigger className="px-6 py-4.5 hover:no-underline hover:bg-muted/60 transition-all duration-200 text-sm font-semibold text-foreground group-hover/item:text-primary">
                        <span className="text-left leading-snug">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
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
            <div className="h-12 w-12 rounded-[4px] bg-background border border-border flex items-center justify-center mx-auto mb-4 text-foreground">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-base">No matching questions</h3>
            <p className="text-xs text-muted-foreground">Try searching another keyword or contact us on WhatsApp.</p>
          </div>
        )}

        {/* Contact CTA (8px container, 4px button) */}
        <div className="mt-12 text-center p-8 rounded-[8px] bg-card border border-border shadow-layered hover:border-primary/40 transition-all duration-300">
          <div className="h-11 w-11 rounded-[6px] bg-background border border-border text-foreground flex items-center justify-center mx-auto mb-3.5 shadow-2xs">
            <MessageCircle className="h-5 w-5 text-foreground" />
          </div>
          <h3 className="font-semibold text-base text-foreground mb-1">Still have questions?</h3>
          <p className="text-xs text-muted-foreground mb-5 max-w-md mx-auto leading-relaxed">
            Our medical coordination desk answers case queries and provides doctor evaluations 24/7.
          </p>
          <a
            href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20have%20questions%20about%20treatment%20in%20India."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-[4px] bg-primary hover:bg-[#222222] dark:hover:bg-[#f0f0f0] text-primary-foreground font-medium text-xs transition-all duration-200 active:scale-95 cursor-pointer shadow-xs hover:shadow-md"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat With a Medical Coordinator</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
