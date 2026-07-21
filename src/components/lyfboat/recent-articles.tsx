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
    return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  }

  return (
    <section id="articles" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
              <FileText className="h-3.5 w-3.5" />
              KNOWLEDGE CENTER
            </div>
            <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2 text-balance">
              Recent Articles & Insights
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-xl">
              Expert medical opinions, treatment guides and patient resources.
            </p>
          </div>
          <Button variant="outline" className="border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800">
            View All Articles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Articles grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="overflow-hidden animate-pulse">
                <div className="h-44 bg-slate-200 dark:bg-slate-800" />
                <div className="p-5">
                  <div className="h-3 w-20 bg-slate-100 dark:bg-slate-800 rounded mb-3" />
                  <div className="h-5 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2" />
                  <div className="h-3 w-4/5 bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((article, idx) => (
              <Card
                key={article.id}
                className={`group overflow-hidden border-slate-100 dark:border-slate-800 hover:shadow-medical transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  idx === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${idx === 0 ? 'h-64 lg:h-80' : 'h-44'}`}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  {/* Category */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-sky-500 text-white text-xs font-semibold">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className={`p-5 ${idx === 0 ? 'lg:p-6' : ''}`}>
                  <h3 className={`font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2 ${
                    idx === 0 ? 'text-lg lg:text-xl' : 'text-sm'
                  }`}>
                    {article.title}
                  </h3>
                  <p className={`text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 ${idx === 0 ? 'lg:text-sm lg:line-clamp-3' : ''}`}>
                    {article.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime} min read</span>
                    </div>
                  </div>

                  {/* Author */}
                  {idx === 0 && (
                    <div className="flex items-center gap-2 mt-4">
                      <div className="h-8 w-8 rounded-full bg-sky-100 dark:bg-sky-950/50 flex items-center justify-center">
                        <User className="h-4 w-4 text-sky-600" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{article.author}</div>
                        <div className="text-xs text-slate-400 dark:text-slate-500">Author</div>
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
