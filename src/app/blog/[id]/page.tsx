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
  Sparkles,
} from 'lucide-react'
import { db } from '@/lib/db'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { ScrollProgress } from '@/components/mediserve/scroll-progress'
import ReactMarkdown from 'react-markdown'
function TableBlock({ markdown }: { markdown: string }) {
  const lines = markdown.trim().split(/\r?\n/).filter((l) => l.trim().startsWith('|'))
  if (lines.length < 2) return null
  const headers = lines[0].split('|').map((s) => s.trim()).filter((_, i, a) => i > 0 && i < a.length - 1)
  const bodyLines = lines.slice(2)

  return (
    <div className="overflow-x-auto my-6 border border-border rounded-xl shadow-xs">
      <table className="min-w-full divide-y divide-border text-xs sm:text-sm">
        <thead>
          <tr className="bg-muted">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 font-semibold text-foreground text-left whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {bodyLines.map((row, rIdx) => {
            const cells = row.split('|').map((s) => s.trim()).filter((_, i, a) => i > 0 && i < a.length - 1)
            return (
              <tr key={rIdx} className="hover:bg-accent/40 transition-colors">
                {cells.map((c, cIdx) => (
                  <td key={cIdx} className="px-4 py-3 text-foreground/90 whitespace-nowrap">
                    {c}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
interface ArticleItem {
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

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const article = (await db.article.findUnique({ where: { id } })) as unknown as ArticleItem | null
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
  const article = (await db.article.findUnique({ where: { id } })) as unknown as ArticleItem | null

  if (!article) {
    notFound()
  }

  // Get other recent articles for footer recommendation
  const recentArticles = (await db.article.findMany({ take: 3 })) as unknown as ArticleItem[]
  const otherArticles = recentArticles.filter((a) => a.id !== id).slice(0, 2)
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors relative">
      {/* Reading Progress Indicator */}
      <ScrollProgress />

      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Article Breadcrumb & Header */}
        <article className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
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
            <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed text-foreground/90 space-y-4">
              {article.content.split(/\n\n+/).map((block: string, idx: number) => {
                const trimmed = block.trim()
                if (trimmed.startsWith('|') && trimmed.includes('\n|')) {
                  return <TableBlock key={idx} markdown={trimmed} />
                }
                return (
                  <ReactMarkdown
                    key={idx}
                    components={{
                      h2: ({ children }) => (
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-10 mb-4 tracking-tight border-b border-border/80 pb-2">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mt-8 mb-3">
                          {children}
                        </h3>
                      ),
                      p: ({ children }) => (
                        <p className="leading-relaxed my-3.5 text-foreground/90">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-5 space-y-1.5 my-3.5 text-foreground/90">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-5 space-y-1.5 my-3.5 text-foreground/90">
                          {children}
                        </ol>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">
                          {children}
                        </blockquote>
                      ),
                    }}
                  >
                    {trimmed}
                  </ReactMarkdown>
                )
              })}
            </div>

            {/* Clinical Assistance Callout Box with Glowing Double Bezel */}
            <div className="p-8 sm:p-10 rounded-[14px] bg-card border border-border/80 shadow-layered space-y-4 mt-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-primary to-sky-500" />
              
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>NEED FREE DOCTOR EVALUATION FOR THIS PROCEDURE?</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                Get a No-Obligation Treatment Plan &amp; Hospital Quotation
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Send your current diagnostic reports or MRI scans to our senior medical desk. We coordinate directly with top department chairs across Apollo, Fortis, and Medanta hospitals.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/medical-inquiry"
                  className="group/btn h-10 px-6 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold flex items-center gap-2 transition-all shadow-sm hover:shadow-md cursor-pointer"
                >
                  <span>Request Free Doctor Opinion</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://wa.me/919810147453"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 px-5 rounded-[6px] border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <span>Chat on WhatsApp (+91 981 014 7453)</span>
                </a>
              </div>
            </div>

            {/* Related Articles */}
            {otherArticles.length > 0 && (
              <div className="pt-12 border-t border-border space-y-6">
                <h3 className="text-lg font-bold text-foreground">
                  Related Medical Tourism Guides
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {otherArticles.map((rel: any) => (
                    <Link
                      key={rel.id}
                      href={`/blog/${rel.id}`}
                      className="p-6 rounded-[12px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group block"
                    >
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-primary">
                          {rel.category}
                        </span>
                        <h4 className="text-base font-bold text-foreground mt-1 group-hover:text-primary transition-colors leading-snug">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-border/80 flex items-center justify-between text-xs font-medium">
                        <span className="text-muted-foreground font-mono">{rel.readTime} min read</span>
                        <span className="text-primary font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Read Guide <ArrowRight className="h-3.5 w-3.5" />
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
