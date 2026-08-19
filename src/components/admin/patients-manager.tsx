'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  Search,
  MapPin,
  Calendar,
  FileText,
  ArrowRight,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react'

interface PatientRecord {
  id: string
  patientName: string
  referenceNumber: string
  email: string
  phone: string
  whatsapp: string
  country: string
  city: string
  age: number
  gender: string
  treatmentName: string
  preferredHospitalName: string
  diagnosis: string
  status: string
  reportsCount: number
  createdAt: string
  lastUpdated: string
}

export function PatientsManager() {
  const [patients, setPatients] = useState<PatientRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const fetchPatients = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/patients')
      if (res.ok) {
        const data = await res.json()
        setPatients(data.patients || [])
      }
    } catch (err) {
      console.error('Failed to fetch patients:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  const filtered = patients.filter((p) => {
    const matchesSearch =
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.referenceNumber.toLowerCase().includes(search.toLowerCase()) ||
      p.treatmentName.toLowerCase().includes(search.toLowerCase()) ||
      p.country.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Patient Registry &amp; Coordinated Dossiers
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Track all international medical travelers, uploaded diagnostic files, clinical statuses, and assigned hospital desks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchPatients}
            disabled={loading}
            className="h-9 px-3 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search patient, ref #, country, treatment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none cursor-pointer font-mono"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="In Review">In Review</option>
            <option value="Quoted">Quoted</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <div className="text-xs font-mono text-muted-foreground">
          Showing {filtered.length} of {patients.length} patient records
        </div>
      </div>

      {/* Patients Table */}
      <div className="rounded-[8px] border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" />
            <span>Loading patient records...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted-foreground">
            No patient records match your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase text-muted-foreground">
                  <th className="py-3 px-4">Patient Profile</th>
                  <th className="py-3 px-4">Origin Country</th>
                  <th className="py-3 px-4">Treatment Case</th>
                  <th className="py-3 px-4">Preferred Hospital</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Reports</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((patient) => (
                  <tr key={patient.id} className="hover:bg-accent/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-foreground">
                        {patient.patientName}
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground">
                        Ref: #{patient.referenceNumber} • {patient.age}y / {patient.gender}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="font-medium text-foreground">{patient.country}</span>
                      </div>
                      <div className="text-[10px] text-muted-foreground">{patient.city}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-foreground">{patient.treatmentName}</div>
                      <div className="text-[10px] text-muted-foreground line-clamp-1 max-w-[200px]">
                        {patient.diagnosis}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground text-[11px] max-w-[180px] truncate">
                      {patient.preferredHospitalName}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-[2px] ${
                          patient.status === 'New'
                            ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                            : patient.status === 'Quoted'
                            ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                            : patient.status === 'Scheduled'
                            ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
                            : 'bg-muted text-foreground border border-border'
                        }`}
                      >
                        {patient.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-muted-foreground text-[11px]">
                      {patient.reportsCount > 0 ? (
                        <span className="text-foreground font-semibold">
                          {patient.reportsCount} Files
                        </span>
                      ) : (
                        <span>0 Files</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/leads/${patient.id}`}
                          className="h-7 px-2.5 rounded-[2px] border border-border bg-background hover:bg-accent text-foreground text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                          <span>Open Dossier</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
