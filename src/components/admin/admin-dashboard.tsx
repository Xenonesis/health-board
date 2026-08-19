'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Inbox,
  Users,
  Building2,
  Stethoscope,
  Activity,
  FileText,
  TrendingUp,
  Clock,
  ArrowRight,
  Plus,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

interface StatsData {
  totalLeads: number
  newLeads: number
  inReview: number
  quoted: number
  scheduled: number
  totalHospitals: number
  totalDoctors: number
  totalTreatments: number
  totalArticles: number
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [recentLeads, setRecentLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data.stats)
        setRecentLeads(data.recentLeads || [])
      }
    } catch (err) {
      console.error('Failed to fetch dashboard stats:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in duration-150">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">
            Executive Command Center
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time medical coordination pipeline, hospital network capacity, and clinical CMS metrics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="h-9 px-3 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <Link
            href="/admin/leads"
            className="h-9 px-4 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-medium flex items-center gap-1.5 hover:bg-[#222222] dark:hover:bg-[#eaeaea] transition-colors cursor-pointer"
          >
            <span>View All Leads</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main KPI Matrix */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Leads */}
        <Link
          href="/admin/leads"
          className="p-5 rounded-[8px] bg-card border border-border hover:shadow-layered transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground font-mono">TOTAL LEADS</span>
            <div className="h-8 w-8 rounded-[4px] bg-muted border border-border flex items-center justify-center text-foreground">
              <Inbox className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : stats?.totalLeads ?? 0}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1.5">
              <span className="text-[#008f17] dark:text-[#00d722] font-semibold font-mono">
                {stats?.newLeads ?? 0} New
              </span>
              <span>•</span>
              <span>{stats?.inReview ?? 0} in review</span>
            </div>
          </div>
        </Link>

        {/* Partner Hospitals */}
        <Link
          href="/admin/hospitals"
          className="p-5 rounded-[8px] bg-card border border-border hover:shadow-layered transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground font-mono">HOSPITALS</span>
            <div className="h-8 w-8 rounded-[4px] bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Building2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : stats?.totalHospitals ?? 0}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">
              NABH &amp; JCI Accredited Facilities
            </div>
          </div>
        </Link>

        {/* Registered Doctors */}
        <Link
          href="/admin/doctors"
          className="p-5 rounded-[8px] bg-card border border-border hover:shadow-layered transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground font-mono">DOCTOR FACULTY</span>
            <div className="h-8 w-8 rounded-[4px] bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center justify-center">
              <Stethoscope className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : stats?.totalDoctors ?? 0}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">
              Board-Certified Department Chairs
            </div>
          </div>
        </Link>

        {/* Active Treatments */}
        <Link
          href="/admin/treatments"
          className="p-5 rounded-[8px] bg-card border border-border hover:shadow-layered transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground font-mono">TREATMENTS</span>
            <div className="h-8 w-8 rounded-[4px] bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 flex items-center justify-center">
              <Activity className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : stats?.totalTreatments ?? 0}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">
              Published Surgical Price Bands
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="p-6 rounded-[8px] bg-muted/40 border border-border space-y-4">
        <h2 className="text-xs font-mono font-semibold uppercase text-muted-foreground tracking-wider">
          Management Fast-Track Actions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link
            href="/admin/hospitals"
            className="p-4 rounded-[4px] bg-card border border-border hover:border-foreground hover:bg-accent transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Building2 className="h-4 w-4 text-foreground" />
              <div className="text-xs font-semibold text-foreground">Manage Hospitals</div>
            </div>
            <Plus className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>

          <Link
            href="/admin/doctors"
            className="p-4 rounded-[4px] bg-card border border-border hover:border-foreground hover:bg-accent transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Stethoscope className="h-4 w-4 text-foreground" />
              <div className="text-xs font-semibold text-foreground">Manage Doctors</div>
            </div>
            <Plus className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>

          <Link
            href="/admin/treatments"
            className="p-4 rounded-[4px] bg-card border border-border hover:border-foreground hover:bg-accent transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Activity className="h-4 w-4 text-foreground" />
              <div className="text-xs font-semibold text-foreground">Manage Treatments</div>
            </div>
            <Plus className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>

          <Link
            href="/admin/cms"
            className="p-4 rounded-[4px] bg-card border border-border hover:border-foreground hover:bg-accent transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-foreground" />
              <div className="text-xs font-semibold text-foreground">Manage CMS Blog</div>
            </div>
            <Plus className="h-3.5 w-3.5 text-muted-foreground" />
          </Link>
        </div>
      </div>

      {/* Live Recent Inquiries Stream */}
      <div className="p-6 rounded-[8px] bg-card border border-border space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Recent International Patient Inquiries</h2>
          </div>
          <Link
            href="/admin/leads"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            View Full Pipeline →
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="text-center py-10 text-xs text-muted-foreground">
            No patient inquiries found in database.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs text-foreground truncate">
                      {lead.patientName}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      #{lead.referenceNumber}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-[2px] bg-muted border border-border font-medium text-foreground">
                      {lead.country}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 truncate">
                    {lead.treatmentName} • {lead.diagnosis}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-[2px] ${
                      lead.status === 'New'
                        ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                        : lead.status === 'Quoted'
                        ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                        : 'bg-muted text-foreground border border-border'
                    }`}
                  >
                    {lead.status}
                  </span>

                  <Link
                    href={`/admin/leads/${lead.id}`}
                    className="h-8 px-3 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium flex items-center gap-1 transition-colors"
                  >
                    <span>Open Case</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
