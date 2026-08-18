'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, ArrowRight, FileText, User } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Article {
  id: string
  title: string
  excerpt: string
  image: string
  category: string
  author: string
  publishedAt: string
  readTime: number
}

export function RecentArticles() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/articles?limit=4')
      .then(r => r.json())
      .then(data => {
        setArticles(data.articles || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <section id="articles" className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#12100E] border-y border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#E85D42] dark:text-[#EB5A3C] font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle border border-[#EFECE6] dark:border-white/10">
              <FileText className="h-3.5 w-3.5" />
              CLINICAL EDITORIAL
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2 text-balance tracking-tight">
              Medical Insights &amp; Travel Guides
            </h2>
            <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] max-w-xl leading-relaxed">
              In-depth procedure breakdowns, surgical outcomes, and recovery guides curated by medical advisors.
            </p>
          </div>
          <Button variant="outline" className="rounded-full border-[#EFECE6] dark:border-white/10 text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-white dark:hover:bg-[#1F1B16] text-xs font-semibold px-5 h-11 shadow-subtle">
            View All Editorial
            <ArrowRight className="ml-2 h-4 w-4 text-[#E85D42]" />
          </Button>
        </div>

        {/* Articles grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="rounded-3xl overflow-hidden animate-pulse border-[#EFECE6]">
                <div className="h-44 bg-[#FAF8F4] dark:bg-white/10" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-20 bg-[#FAF8F4] dark:bg-white/10 rounded-full" />
                  <div className="h-5 w-full bg-[#FAF8F4] dark:bg-white/10 rounded-full" />
                  <div className="h-3 w-4/5 bg-[#FAF8F4] dark:bg-white/10 rounded-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, idx) => (
              <Card
                key={article.id}
                className={`group overflow-hidden rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] hover:shadow-warm-card transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  idx === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden bg-[#FAF8F4] dark:bg-black/20 ${idx === 0 ? 'h-64 lg:h-80' : 'h-48'}`}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A14]/60 via-transparent to-transparent" />
                  {/* Category */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#E85D42] text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-coral">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 ${idx === 0 ? 'lg:p-8' : ''}`}>
                  <h3 className={`font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2 group-hover:text-[#E85D42] transition-colors line-clamp-2 ${
                    idx === 0 ? 'text-lg lg:text-2xl' : 'text-sm'
                  }`}>
                    {article.title}
                  </h3>
                  <p className={`text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] leading-relaxed line-clamp-2 mb-4 ${idx === 0 ? 'lg:line-clamp-3' : ''}`}>
                    {article.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A69E94] pt-3 border-t border-[#EFECE6] dark:border-white/5">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-[#E85D42]" />
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime} min read</span>
                    </div>
                  </div>

                  {/* Author */}
                  {idx === 0 && (
                    <div className="flex items-center gap-2.5 mt-5">
                      <div className="h-8 w-8 rounded-full bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42]">
                        <User className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1E1A14] dark:text-[#F4F0E8]">{article.author}</div>
                        <div className="text-[10px] text-[#A69E94]">Medical Editor</div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
