'use client'

import React, { useState, useEffect } from 'react'
import {
  Activity,
  Plus,
  Search,
  Edit2,
  Trash2,
  Clock,
  X,
  RefreshCw,
} from 'lucide-react'
import { USD_TO_INR_RATE } from '@/lib/utils'
import { formatProcedurePrice, procedurePriceInr } from '@/lib/procedure-price'

interface Procedure {
  id: string
  name: string
  category: string
  description: string
  image: string
  icon: string
  startingPrice: number
  inrPrice?: number
  priceCurrency: string
  destinations: string[]
  duration: string
}

export function TreatmentsManager() {
  const [treatments, setTreatments] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTreatment, setEditingTreatment] = useState<Procedure | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Cardiology',
    description: '',
    image: '',
    icon: 'Heart',
    startingPrice: 350000,
    duration: '5-7 Days',
    destinationsText: 'Delhi NCR, Mumbai, Chennai, Bengaluru',
  })

  const fetchTreatments = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/treatments')
      if (res.ok) {
        const data = await res.json()
        setTreatments(data.treatments || [])
      }
    } catch (err) {
      console.error('Failed to fetch treatments:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTreatments()
  }, [])

  const openAddModal = () => {
    setEditingTreatment(null)
    setFormData({
      name: '',
      category: 'Cardiology',
      description: 'Comprehensive surgical package including surgeon fee, ICU, and inpatient stay.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80',
      icon: 'Heart',
      startingPrice: 350000,
      duration: '5-7 Days',
      destinationsText: 'Delhi NCR, Mumbai, Chennai, Bengaluru',
    })
    setModalOpen(true)
  }

  const openEditModal = (proc: Procedure) => {
    setEditingTreatment(proc)
    setFormData({
      name: proc.name,
      category: proc.category,
      description: proc.description || '',
      image: proc.image,
      icon: proc.icon || 'Heart',
      startingPrice: procedurePriceInr(proc),
      duration: proc.duration || '5-7 Days',
      destinationsText: Array.isArray(proc.destinations) ? proc.destinations.join(', ') : '',
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return
    try {
      const res = await fetch(`/api/admin/treatments/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setTreatments((prev) => prev.filter((p) => p.id !== id))
      } else {
        alert('Failed to delete treatment')
      }
    } catch (err) {
      console.error('Delete error:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const destinations = formData.destinationsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    // The form edits rupees; the row keeps a USD starting price alongside it so
    // every reader (cards, calculator, exports) agrees on the pair.
    const inrPrice = Number(formData.startingPrice)
    const payload = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      image: formData.image,
      icon: formData.icon,
      inrPrice,
      startingPrice: Math.round(inrPrice / USD_TO_INR_RATE),
      priceCurrency: 'USD',
      duration: formData.duration,
      destinations,
    }

    try {
      if (editingTreatment) {
        const res = await fetch(`/api/admin/treatments/${editingTreatment.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchTreatments()
          setModalOpen(false)
        }
      } else {
        const res = await fetch('/api/admin/treatments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchTreatments()
          setModalOpen(false)
        }
      }
    } catch (err) {
      console.error('Submit error:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const categories = Array.from(new Set(treatments.map((t) => t.category)))

  const filtered = treatments.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory
    return matchesSearch && matchesCat
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Treatment &amp; Procedure Management
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Manage clinical procedures, baseline starting costs (INR/USD), inpatient stays, and regional availability.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchTreatments}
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
            <span>Add Treatment</span>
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
              placeholder="Search surgery name..."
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
          Showing {filtered.length} of {treatments.length} procedures
        </div>
      </div>

      {/* Treatments Table */}
      <div className="rounded-xl border border-border/70 dark:border-border/60 bg-card shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" />
            <span>Loading procedures...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No treatments match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase text-muted-foreground">
                  <th className="py-3 px-4">Procedure Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Starting Price (INR / USD)</th>
                  <th className="py-3 px-4">Hospital Stay</th>
                  <th className="py-3 px-4">Hubs</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((proc) => (
                  <tr key={proc.id} className="hover:bg-accent/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-foreground">
                        {proc.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground line-clamp-1 max-w-[260px]">
                        {proc.description}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-foreground px-2 py-0.5 rounded-[2px] bg-muted border border-border text-[11px]">
                        {proc.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-foreground">
                      <div>{formatProcedurePrice(proc, 'INR')}</div>
                      <div className="text-[10px] text-muted-foreground">
                        {formatProcedurePrice(proc, 'USD')}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      <div className="flex items-center gap-1 font-mono text-[11px]">
                        <Clock className="h-3 w-3" />
                        <span>{proc.duration}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground text-[11px] max-w-[180px] truncate">
                      {Array.isArray(proc.destinations) ? proc.destinations.join(', ') : 'India'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(proc)}
                          className="h-7 px-2.5 rounded-[2px] border border-border hover:bg-accent text-foreground text-xs flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(proc.id, proc.name)}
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

      {/* Add / Edit Treatment Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-card border border-border/80 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/80 shrink-0">
              <h2 className="text-sm font-semibold text-foreground">
                {editingTreatment ? 'Edit Treatment Details' : 'Add New Procedure Band'}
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
                <label className="block text-xs font-semibold text-foreground mb-1">Procedure Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Total Knee Replacement (Bilateral)"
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
                    placeholder="e.g. Orthopedics & Joint"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Starting Price (INR ₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.startingPrice}
                    onChange={(e) => setFormData({ ...formData, startingPrice: parseInt(e.target.value, 10) })}
                    placeholder="350000"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Hospital Stay Duration</label>
                  <input
                    type="text"
                    required
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g. 5-7 Days"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Icon Identifier</label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="Heart, Bone, Brain, Activity"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Destination Hubs (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.destinationsText}
                  onChange={(e) => setFormData({ ...formData, destinationsText: e.target.value })}
                  placeholder="Delhi NCR, Mumbai, Chennai, Bengaluru"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Procedure Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief clinical description and package inclusions..."
                  className="w-full p-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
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
                  {submitting ? 'Saving...' : editingTreatment ? 'Save Changes' : 'Create Treatment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
