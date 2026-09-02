'use client'

import React, { useState, useEffect } from 'react'
import {
  Building2,
  Plus,
  Search,
  Edit2,
  Trash2,
  MapPin,
  Star,
  CheckCircle2,
  X,
  RefreshCw,
} from 'lucide-react'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  description: string
  rating: number
  reviews: number
  accredited: boolean
  featured: boolean
  specialities: string[]
}

export function HospitalsManager() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingHospital, setEditingHospital] = useState<Hospital | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    country: 'India',
    image: '',
    description: '',
    rating: 4.8,
    reviews: 120,
    accredited: true,
    featured: false,
    specialitiesText: 'Cardiology, Oncology, Orthopedics, Neurology, Organ Transplants',
  })

  const fetchHospitals = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/hospitals')
      if (res.ok) {
        const data = await res.json()
        setHospitals(data.hospitals || [])
      }
    } catch (err) {
      console.error('Failed to fetch hospitals:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHospitals()
  }, [])

  const openAddModal = () => {
    setEditingHospital(null)
    setFormData({
      name: '',
      location: 'Gurgaon, Delhi NCR',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80',
      description: 'Leading tertiary super-specialty hospital with JCI and NABH international accreditation.',
      rating: 4.8,
      reviews: 150,
      accredited: true,
      featured: true,
      specialitiesText: 'Cardiology, Oncology, Orthopedics, Neurology, Organ Transplants',
    })
    setModalOpen(true)
  }

  const openEditModal = (hosp: Hospital) => {
    setEditingHospital(hosp)
    setFormData({
      name: hosp.name,
      location: hosp.location,
      country: hosp.country || 'India',
      image: hosp.image,
      description: hosp.description || '',
      rating: hosp.rating,
      reviews: hosp.reviews,
      accredited: hosp.accredited,
      featured: hosp.featured,
      specialitiesText: Array.isArray(hosp.specialities) ? hosp.specialities.join(', ') : '',
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return
    try {
      const res = await fetch(`/api/admin/hospitals/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setHospitals((prev) => prev.filter((h) => h.id !== id))
      } else {
        alert('Failed to delete hospital')
      }
    } catch (err) {
      console.error('Delete error:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const specialities = formData.specialitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const payload = {
      name: formData.name,
      location: formData.location,
      country: formData.country,
      image: formData.image,
      description: formData.description,
      rating: Number(formData.rating),
      reviews: Number(formData.reviews),
      accredited: Boolean(formData.accredited),
      featured: Boolean(formData.featured),
      specialities,
    }

    try {
      if (editingHospital) {
        const res = await fetch(`/api/admin/hospitals/${editingHospital.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchHospitals()
          setModalOpen(false)
        }
      } else {
        const res = await fetch('/api/admin/hospitals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchHospitals()
          setModalOpen(false)
        }
      }
    } catch (err) {
      console.error('Submit error:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = hospitals.filter(
    (h) =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Hospital Management
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Manage partner tertiary hospitals, accreditations, beds, and surgical faculties.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchHospitals}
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
            <span>Add Hospital</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search hospitals by name, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground transition-colors"
          />
        </div>
        <div className="text-xs font-mono text-muted-foreground">
          Showing {filtered.length} of {hospitals.length} facilities
        </div>
      </div>

      {/* Hospitals Table */}
      <div className="rounded-xl border border-border/70 dark:border-border/60 bg-card shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" />
            <span>Loading hospital network...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No hospitals match your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase text-muted-foreground">
                  <th className="py-3 px-4">Hospital Facility</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Accreditation</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4">Specialties</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((hosp) => (
                  <tr key={hosp.id} className="hover:bg-accent/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={hosp.image}
                          alt={hosp.name}
                          className="h-10 w-12 rounded-[4px] object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground truncate max-w-[200px]">
                            {hosp.name}
                          </div>
                          {hosp.featured && (
                            <span className="text-[9px] font-mono font-medium px-1.5 py-0.2 rounded-[2px] bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 inline-block mt-0.5">
                              FEATURED
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span>{hosp.location}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {hosp.accredited ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-[2px] bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                          <CheckCircle2 className="h-3 w-3" />
                          NABH / JCI
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-[11px]">Standard</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-foreground">{hosp.rating}</span>
                        <span className="text-muted-foreground">({hosp.reviews})</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground text-[11px] max-w-[220px] truncate">
                      {Array.isArray(hosp.specialities) ? hosp.specialities.slice(0, 3).join(', ') : 'All'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(hosp)}
                          className="h-7 px-2.5 rounded-[2px] border border-border hover:bg-accent text-foreground text-xs flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(hosp.id, hosp.name)}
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

      {/* Add / Edit Hospital Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-card border border-border/80 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/80">
              <h2 className="text-sm font-semibold text-foreground">
                {editingHospital ? 'Edit Hospital Details' : 'Add New Hospital Facility'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="h-7 w-7 rounded-[2px] flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Hospital Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Fortis Memorial Research Institute"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">City / Location</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Gurgaon, Delhi NCR"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Country</label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Specialties (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.specialitiesText}
                  onChange={(e) => setFormData({ ...formData, specialitiesText: e.target.value })}
                  placeholder="Cardiology, Oncology, Orthopedics, Neurology"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Rating (e.g. 4.9)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Reviews Count</label>
                  <input
                    type="number"
                    value={formData.reviews}
                    onChange={(e) => setFormData({ ...formData, reviews: parseInt(e.target.value, 10) })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.accredited}
                    onChange={(e) => setFormData({ ...formData, accredited: e.target.checked })}
                    className="rounded-[2px]"
                  />
                  <span>NABH &amp; JCI Accredited</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded-[2px]"
                  />
                  <span>Featured Facility</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-border">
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
                  {submitting ? 'Saving...' : editingHospital ? 'Save Changes' : 'Create Hospital'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
