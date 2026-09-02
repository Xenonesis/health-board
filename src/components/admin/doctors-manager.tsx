'use client'

import React, { useState, useEffect } from 'react'
import {
  Stethoscope,
  Plus,
  Search,
  Edit2,
  Trash2,
  Building2,
  Star,
  X,
  RefreshCw,
} from 'lucide-react'

interface Doctor {
  id: string
  name: string
  speciality: string
  hospital: string
  location: string
  image: string
  experience: number
  rating: number
  reviews: number
  qualifications: string
  about: string
}

export function DoctorsManager() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedSpeciality, setSelectedSpeciality] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    speciality: 'Cardiology',
    hospital: 'Fortis Escorts Heart Institute',
    location: 'Delhi NCR, India',
    image: '',
    experience: 15,
    rating: 4.9,
    reviews: 140,
    qualifications: 'MBBS, MS (Surgery), MCh (Cardiothoracic)',
    about: 'Senior Director & Chief Cardiac Surgeon with 15+ years of clinical excellence in complex bypass and valve surgeries.',
  })

  const fetchDoctors = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/doctors')
      if (res.ok) {
        const data = await res.json()
        setDoctors(data.doctors || [])
      }
    } catch (err) {
      console.error('Failed to fetch doctors:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  const openAddModal = () => {
    setEditingDoctor(null)
    setFormData({
      name: '',
      speciality: 'Cardiology',
      hospital: 'Medanta - The Medicity',
      location: 'Gurgaon, Delhi NCR',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80',
      experience: 18,
      rating: 4.9,
      reviews: 210,
      qualifications: 'MBBS, MS, MCh, Fellowship (USA)',
      about: 'Renowned department chair with international clinical training and over 5,000+ successful robotic surgeries.',
    })
    setModalOpen(true)
  }

  const openEditModal = (doc: Doctor) => {
    setEditingDoctor(doc)
    setFormData({
      name: doc.name,
      speciality: doc.speciality,
      hospital: doc.hospital,
      location: doc.location || 'Delhi NCR, India',
      image: doc.image,
      experience: doc.experience,
      rating: doc.rating,
      reviews: doc.reviews,
      qualifications: doc.qualifications || '',
      about: doc.about || '',
    })
    setModalOpen(true)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return
    try {
      const res = await fetch(`/api/admin/doctors/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setDoctors((prev) => prev.filter((d) => d.id !== id))
      } else {
        alert('Failed to delete doctor')
      }
    } catch (err) {
      console.error('Delete error:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const payload = {
      name: formData.name,
      speciality: formData.speciality,
      hospital: formData.hospital,
      location: formData.location,
      image: formData.image,
      experience: Number(formData.experience),
      rating: Number(formData.rating),
      reviews: Number(formData.reviews),
      qualifications: formData.qualifications,
      about: formData.about,
    }

    try {
      if (editingDoctor) {
        const res = await fetch(`/api/admin/doctors/${editingDoctor.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchDoctors()
          setModalOpen(false)
        }
      } else {
        const res = await fetch('/api/admin/doctors', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (res.ok) {
          fetchDoctors()
          setModalOpen(false)
        }
      }
    } catch (err) {
      console.error('Submit error:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const specialities = Array.from(new Set(doctors.map((d) => d.speciality)))

  const filtered = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.hospital.toLowerCase().includes(search.toLowerCase()) ||
      d.speciality.toLowerCase().includes(search.toLowerCase())
    const matchesSpec = selectedSpeciality === 'All' || d.speciality === selectedSpeciality
    return matchesSearch && matchesSpec
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Doctor Faculty Management
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Manage senior surgeon profiles, clinical specialties, qualifications, and hospital affiliations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchDoctors}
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
            <span>Add Doctor</span>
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
              placeholder="Search doctor, hospital..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none placeholder:text-muted-foreground transition-colors"
            />
          </div>

          <select
            value={selectedSpeciality}
            onChange={(e) => setSelectedSpeciality(e.target.value)}
            className="h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none cursor-pointer transition-colors"
          >
            <option value="All">All Specialties</option>
            {specialities.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs font-mono text-muted-foreground">
          Showing {filtered.length} of {doctors.length} specialists
        </div>
      </div>

      {/* Doctors Table */}
      <div className="rounded-xl border border-border/70 dark:border-border/60 bg-card shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" />
            <span>Loading medical faculty...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No doctors match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase text-muted-foreground">
                  <th className="py-3 px-4">Doctor Faculty</th>
                  <th className="py-3 px-4">Specialty</th>
                  <th className="py-3 px-4">Affiliated Hospital</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Rating</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-accent/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="h-10 w-10 rounded-[4px] object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground truncate max-w-[180px]">
                            {doc.name}
                          </div>
                          <div className="text-[10px] text-muted-foreground truncate max-w-[200px]">
                            {doc.qualifications}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-foreground px-2 py-0.5 rounded-[2px] bg-muted border border-border text-[11px]">
                        {doc.speciality}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      <div className="flex items-center gap-1 text-[11px] truncate max-w-[200px]">
                        <Building2 className="h-3 w-3 shrink-0" />
                        <span className="truncate">{doc.hospital}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-foreground">
                      {doc.experience}+ Years
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-foreground">{doc.rating}</span>
                        <span className="text-muted-foreground text-[10px]">({doc.reviews})</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(doc)}
                          className="h-7 px-2.5 rounded-[2px] border border-border hover:bg-accent text-foreground text-xs flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id, doc.name)}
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

      {/* Add / Edit Doctor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-card border border-border/80 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/80 shrink-0">
              <h2 className="text-sm font-semibold text-foreground">
                {editingDoctor ? 'Edit Doctor Profile' : 'Add New Doctor Profile'}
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
                <label className="block text-xs font-semibold text-foreground mb-1">Doctor Full Name &amp; Title</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Dr. Ashok Seth"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Clinical Specialty</label>
                  <input
                    type="text"
                    required
                    value={formData.speciality}
                    onChange={(e) => setFormData({ ...formData, speciality: e.target.value })}
                    placeholder="e.g. Cardiology"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Affiliated Hospital</label>
                  <input
                    type="text"
                    required
                    value={formData.hospital}
                    onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                    placeholder="e.g. Fortis Escorts Heart Institute"
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Qualifications</label>
                <input
                  type="text"
                  value={formData.qualifications}
                  onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
                  placeholder="MBBS, MS, MCh, FRCS"
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Profile Photo URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1">Years Experience</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value, 10) })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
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
                  <label className="block text-xs font-semibold text-foreground mb-1">Reviews / Cases</label>
                  <input
                    type="number"
                    value={formData.reviews}
                    onChange={(e) => setFormData({ ...formData, reviews: parseInt(e.target.value, 10) })}
                    className="w-full h-9 px-3 text-xs rounded-md bg-background border border-border/80 focus:border-foreground focus:outline-none font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">About / Clinical Bio</label>
                <textarea
                  rows={3}
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  placeholder="Brief biography and surgical expertise..."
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
                  {submitting ? 'Saving...' : editingDoctor ? 'Save Changes' : 'Create Doctor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
