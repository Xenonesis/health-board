'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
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
    <section id="articles" className="py-20 lg:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 mb-3.5">
              <FileText className="h-3.5 w-3.5 text-foreground" />
              <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
                CLINICAL EDITORIAL
              </span>
            </div>
            <h2 className="font-display-lg text-foreground mb-2 text-balance">
              Medical Insights &amp; Travel Guides
            </h2>
            <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
              In-depth procedure breakdowns, surgical outcomes, and recovery guides curated by medical advisors.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-[6px] border-border text-foreground hover:bg-accent hover:border-primary/40 text-xs font-medium px-5 h-10 group/btn cursor-pointer transition-all active:scale-95 shadow-2xs">
            <Link href="/blog" className="flex items-center">
              <span>View All Editorial</span>
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Articles grid (8px cards, 16:9 images, hairline borders) */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-[8px] overflow-hidden animate-pulse border border-border bg-card">
                <div className="h-44 bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-20 bg-muted rounded-[2px]" />
                  <div className="h-5 w-full bg-muted rounded-[2px]" />
                  <div className="h-3 w-4/5 bg-muted rounded-[2px]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, idx) => (
              <Link
                key={article.id}
                href={`/blog/${article.id}`}
                className={`group overflow-hidden rounded-[12px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer block ${
                  idx === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                {/* 16:9 Image */}
                <div className={`relative overflow-hidden bg-muted ${idx === 0 ? 'h-64 lg:h-80' : 'h-48'}`}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-[4px] bg-black/80 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm border border-white/10">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 flex flex-col justify-between flex-1 ${idx === 0 ? 'lg:p-8' : ''}`}>
                  <div>
                    <h3 className={`font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2 ${
                      idx === 0 ? 'text-lg lg:text-2xl' : 'text-sm'
                    }`}>
                      {article.title}
                    </h3>
                    <p className={`text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4 ${idx === 0 ? 'lg:line-clamp-3' : ''}`}>
                      {article.excerpt}
                    </p>
                  </div>

                  <div>
                    {/* Meta */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-3 border-t border-border/80">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-primary" />
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>{article.readTime} min read</span>
                      </div>
                    </div>

                    {/* Author */}
                    {idx === 0 && (
                      <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-border/80">
                        <div className="h-7 w-7 rounded-[4px] bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-medium text-xs">
                          <User className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-foreground">{article.author}</div>
                          <div className="text-[10px] text-muted-foreground">Senior Medical Editor</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
