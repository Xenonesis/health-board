'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  FileText,
  Search,
  Calendar,
  Clock,
  User,
  ArrowRight,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  category: string
  author: string
  publishedAt: string
  readTime: number
}

const categories = [
  'All',
  'Medical Tourism Guide',
  'Surgery Recovery',
  'Hospital Accreditation',
  'Patient Stories',
]

export default function BlogPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    fetch('/api/articles')
      .then((r) => r.json())
      .then((data) => {
        setArticles(data.articles || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = articles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      a.author.toLowerCase().includes(search.toLowerCase())
    const matchesCat =
      selectedCategory === 'All' ||
      a.category.toLowerCase().includes(selectedCategory.toLowerCase())
    return matchesSearch && matchesCat
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Header Hero */}
        <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <FileText className="h-3.5 w-3.5 text-foreground" />
              <span>CLINICAL INSIGHTS &amp; PATIENT GUIDES</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              Medical Tourism Guides, Costs &amp; Surgical Insights
            </h1>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              In-depth analysis by board-certified department chairs and case coordinators on navigating healthcare in India, recovery protocols, and cost comparisons.
            </p>

            {/* Search Bar */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search articles, surgical guides..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Blog Catalog */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-xs'
                      : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            {loading ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-2">
                <RefreshCw className="h-6 w-6 animate-spin mx-auto text-foreground" />
                <div>Loading medical articles from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-3">
                <p>No articles match your search criteria.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('All')
                  }}
                  className="h-8 px-4 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((art) => (
                  <Link
                    key={art.id}
                    href={`/blog/${art.id}`}
                    className="rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      <div className="relative h-48 w-full bg-muted overflow-hidden">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-[2px] bg-[#080808]/80 backdrop-blur-xs text-white text-[10px] font-mono font-medium">
                            {art.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] text-muted-foreground font-mono">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(art.publishedAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {art.readTime} min read
                          </span>
                        </div>

                        <h3 className="text-base font-semibold text-foreground leading-snug group-hover:text-[#3b89ff] transition-colors">
                          {art.title}
                        </h3>

                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                          {art.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                        <span className="text-muted-foreground font-medium truncate max-w-[180px]">
                          By {art.author}
                        </span>
                        <span className="font-semibold text-foreground flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Read Guide <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
