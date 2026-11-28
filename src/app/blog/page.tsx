'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  Search,
  Calendar,
  Clock,
  User,
  ArrowRight,
  RefreshCw,
  Sparkles,
  BookOpen,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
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
  'Cardiology',
  'Pediatric Cardiology',
  'Orthopedics',
  'Transplants',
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
            {/* Categories with Active Glow */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat
                const count = cat === 'All'
                  ? articles.length
                  : articles.filter((a) => a.category.toLowerCase().includes(cat.toLowerCase())).length

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'relative px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md scale-[1.02]'
                        : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
                    )}
                  >
                    <span>{cat}</span>
                    <span className={cn(
                      'px-1.5 py-0.5 rounded-full text-[10px] font-mono',
                      isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    )}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Grid with Fast Shimmer Skeletons */}
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading medical articles">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-[10px] border border-border bg-card overflow-hidden">
                    <Skeleton className="h-44 w-full rounded-none" />
                    <div className="p-5 space-y-3">
                      <Skeleton className="h-4 w-24 rounded-full" />
                      <Skeleton className="h-5 w-11/12" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
              >
                <BookOpen className="h-10 w-10 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium text-foreground">No articles match your search criteria.</p>
                <p className="text-xs text-muted-foreground">Try clearing keywords or exploring all guide categories.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory('All')
                  }}
                  className="h-9 px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div 
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((art, index) => (
                    <motion.div
                      key={art.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                    >
                      <Link
                        href={`/blog/${art.id}`}
                        className="h-full rounded-[12px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden group block"
                      >
                        <div>
                          {/* Image with Zoom */}
                          <div className="relative h-52 w-full bg-muted overflow-hidden">
                            <img
                              src={art.image}
                              alt={art.title}
                              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                            />
                            <div className="absolute top-3 left-3">
                              <span className="px-2.5 py-1 rounded-[4px] bg-[#080808]/80 backdrop-blur-md text-white text-[10px] font-mono font-bold shadow-xs border border-white/10">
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

                            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                              {art.title}
                            </h3>

                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {art.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="p-6 pt-0">
                          <div className="pt-4 border-t border-border/80 flex items-center justify-between text-xs">
                            <span className="text-muted-foreground font-medium truncate max-w-[180px]">
                              By {art.author}
                            </span>
                            <span className="font-semibold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                              Read Guide <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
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
