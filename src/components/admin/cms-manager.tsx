'use client'

import React, { useState, useEffect } from 'react'
import {
  FileText,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  RefreshCw,
} from 'lucide-react'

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

export function CmsManager() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingArticle, setEditingArticle] = useState<Article | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    category: 'Medical Tourism Guide',
    author: 'Dr. Vikram Shah, Medical Director',
    readTime: 5,
  })

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/cms')
      if (res.ok) {
        const data = await res.json()
        setArticles(data.articles || [])
      }
    } catch (err) {
      console.error('Failed to fetch articles:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchArticles()
  }, [])

  const openAddModal = () => {
    setEditingArticle(null)
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
      category: 'Medical Tourism Guide',
      author: 'Mediserve Clinical Editorial Board',
      readTime: 6,
    })
    setModalOpen(true)
  }

  const openEditModal = (art: Article) => {
    setEditingArticle(art)
    setFormData({
      title: art.title,
      excerpt: art.excerpt,
      content: art.content,
      image: art.image,
      category: art.category,
      author: art.author,
      readTime: art.readTime,
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return
    try {
      const res = await fetch(`/api/admin/cms/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setArticles((prev) => prev.filter((a) => a.id !== id))
      } else {
        alert('Failed to delete article')
      }
    } catch (err) {
      console.error('Delete error:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const payload = {
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      image: formData.image,
      category: formData.category,
      author: formData.author,
      readTime: Number(formData.readTime),
      publishedAt: editingArticle ? editingArticle.publishedAt : new Date().toISOString(),
    }

    try {
      if (editingArticle) {
        const res = await fetch(`/api/admin/cms/${editingArticle.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchArticles()
          setModalOpen(false)
        }
      } else {
        const res = await fetch('/api/admin/cms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchArticles()
          setModalOpen(false)
        }
      }
    } catch (err) {
      console.error('Submit error:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const categories = Array.from(new Set(articles.map((a) => a.category)))

  const filtered = articles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.author.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory
    return matchesSearch && matchesCat
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              CMS Medical Knowledge &amp; Blog Management
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Publish surgical patient guides, recovery protocols, hospital accreditations, and medical visa guides.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchArticles}
            disabled={loading}
            className="h-9 px-3 rounded-md border border-border/80 bg-background hover:bg-accent text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={openAddModal}
            className="h-9 px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Publish Article</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles by title, author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground transition-colors"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none cursor-pointer transition-colors"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs font-mono text-muted-foreground">
          Showing {filtered.length} of {articles.length} published articles
        </div>
      </div>

      {/* Articles Table */}
      <div className="rounded-xl border border-border/70 dark:border-border/60 bg-card shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" />
            <span>Loading CMS articles...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No articles match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase text-muted-foreground">
                  <th className="py-3 px-4">Article Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Published Date</th>
                  <th className="py-3 px-4">Read Time</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((art) => (
                  <tr key={art.id} className="hover:bg-accent/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="h-10 w-12 rounded-[4px] object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground truncate max-w-[240px]">
                            {art.title}
                          </div>
                          <div className="text-[11px] text-muted-foreground line-clamp-1 max-w-[260px]">
                            {art.excerpt}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-foreground px-2 py-0.5 rounded-[2px] bg-muted border border-border text-[11px]">
                        {art.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground font-medium text-[11px] truncate max-w-[150px]">
                      {art.author}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-muted-foreground text-[11px]">
                      {new Date(art.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-muted-foreground text-[11px]">
                      {art.readTime} min read
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(art)}
                          className="h-7 px-2.5 rounded-[2px] border border-border hover:bg-accent text-foreground text-xs flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(art.id, art.title)}
                          className="h-7 px-2 rounded-[2px] border border-red-200 dark:border-red-900/40 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 text-xs flex items-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Article Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-card border border-border/80 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/80 shrink-0">
              <h2 className="text-sm font-semibold text-foreground">
                {editingArticle ? 'Edit Medical Article' : 'Publish New CMS Article'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="h-7 w-7 rounded-[2px] flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Navigating Organ Transplants in India: A Comprehensive International Patient Guide"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Medical Tourism Guide, Surgery Recovery..."
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Author Name &amp; Title</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Dr. Vikram Shah, Chief Medical Advisor"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Featured Image URL</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://..."
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Read Time (minutes)</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: parseInt(e.target.value, 10) })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Short Summary / Excerpt</label>
                <textarea
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Key takeaway paragraph for article preview card..."
                  className="w-full p-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Full Article Content (Markdown / HTML)</label>
                <textarea
                  rows={6}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Full in-depth medical guide content..."
                  className="w-full p-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-border shrink-0">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-9 px-4 rounded-md border border-border/80 bg-background hover:bg-accent text-xs font-medium cursor-pointer shadow-2xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-9 px-5 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  {submitting ? 'Publishing...' : editingArticle ? 'Save Changes' : 'Publish Article'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
