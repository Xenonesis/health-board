import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ArrowRight,
  Share2,
  Bookmark,
  ShieldCheck,
  Building2,
  Stethoscope,
} from 'lucide-react'
import { db } from '@/lib/db'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const article = await db.article.findUnique({ where: { id } })
  if (!article) return { title: 'Article Not Found | MediserveIndia' }

  return {
    title: `${article.title} | MediserveIndia Clinical Guide`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  }
}

export default async function SingleArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const article = await db.article.findUnique({ where: { id } })

  if (!article) {
    notFound()
  }

  // Get other recent articles for footer recommendation
  const recentArticles = await db.article.findMany({ take: 3 })
  const otherArticles = recentArticles.filter((a: any) => a.id !== id).slice(0, 2)

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Article Breadcrumb & Header */}
        <article className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-8">
            {/* Top Navigation Back Link */}
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to All Medical Guides</span>
              </Link>
            </div>

            {/* Title & Metadata */}
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-[2px] bg-muted border border-border text-foreground text-xs font-mono font-medium">
                {article.category}
              </span>

              <h1 className="text-2xl sm:text-4xl font-semibold text-foreground tracking-tight leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-mono pt-2 border-b border-border pb-6">
                <div className="flex items-center gap-1.5 text-foreground font-medium">
                  <User className="h-3.5 w-3.5" />
                  <span>{article.author}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>
                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{article.readTime} min read</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-[8px] overflow-hidden border border-border bg-muted">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-[350px] sm:h-[450px] object-cover"
              />
            </div>

            {/* Lead Excerpt */}
            <div className="p-6 rounded-[8px] bg-muted/50 border-l-4 border-l-foreground border border-border text-sm leading-relaxed font-medium text-foreground">
              {article.excerpt}
            </div>

            {/* Article Content */}
            <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-6 text-foreground/90">
              {article.content.split('\n\n').map((paragraph: string, idx: number) => (
                <p key={idx} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clinical Assistance Callout Box */}
            <div className="p-8 rounded-[8px] bg-card border border-border shadow-layered space-y-4 mt-12">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4" />
                <span>NEED FREE DOCTOR EVALUATION FOR THIS PROCEDURE?</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                Get a No-Obligation Treatment Plan &amp; Hospital Quotation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Send your current diagnostic reports or MRI scans to our senior medical desk. We coordinate directly with top department chairs across Apollo, Fortis, and Medanta hospitals.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/medical-inquiry"
                  className="h-9 px-5 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-medium flex items-center gap-1.5 hover:bg-[#222222] dark:hover:bg-[#eaeaea] transition-colors cursor-pointer"
                >
                  <span>Request Free Doctor Opinion</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="https://wa.me/919810147453"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-[4px] border border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-medium flex items-center gap-1.5 hover:bg-emerald-500/20 transition-colors"
                >
                  <span>Chat on WhatsApp (+91 981 014 7453)</span>
                </a>
              </div>
            </div>

            {/* Related Articles */}
            {otherArticles.length > 0 && (
              <div className="pt-12 border-t border-border space-y-6">
                <h3 className="text-base font-semibold text-foreground">
                  Related Medical Tourism Guides
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {otherArticles.map((rel: any) => (
                    <Link
                      key={rel.id}
                      href={`/blog/${rel.id}`}
                      className="p-5 rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase text-muted-foreground">
                          {rel.category}
                        </span>
                        <h4 className="text-sm font-semibold text-foreground mt-1 group-hover:text-[#3b89ff] transition-colors leading-snug">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      </div>
                      <div className="pt-4 mt-3 border-t border-border flex items-center justify-between text-xs font-medium">
                        <span className="text-muted-foreground font-mono">{rel.readTime} min read</span>
                        <span className="text-foreground flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Read <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
