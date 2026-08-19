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
  Globe2,
  DollarSign,
  IndianRupee,
  BarChart3,
  PieChart as PieChartIcon,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatPrice } from '@/lib/utils'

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
  estimatedValueUSD: number
  estimatedValueINR: number
  slaComplianceRate: number
  avgResponseHours: number
}

interface CountryMetric {
  country: string
  count: number
  percentage: number
}

interface SpecialtyMetric {
  name: string
  count: number
  percentage: number
}

interface HospitalMetric {
  name: string
  count: number
  percentage: number
}

interface MonthlyTrend {
  month: string
  inquiries: number
  quoted: number
  scheduled: number
}

interface FunnelStage {
  stage: string
  count: number
  percentage: number
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [topCountries, setTopCountries] = useState<CountryMetric[]>([])
  const [topSpecialties, setTopSpecialties] = useState<SpecialtyMetric[]>([])
  const [topHospitals, setTopHospitals] = useState<HospitalMetric[]>([])
  const [monthlyTrends, setMonthlyTrends] = useState<MonthlyTrend[]>([])
  const [funnel, setFunnel] = useState<FunnelStage[]>([])
  const [recentLeads, setRecentLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [analyticsView, setAnalyticsView] = useState<'volume' | 'conversion'>('volume')
  const { currency, setCurrency, toggleCurrency } = useCurrencyStore()

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data.stats)
        setTopCountries(data.topCountries || [])
        setTopSpecialties(data.topSpecialties || [])
        setTopHospitals(data.topHospitals || [])
        setMonthlyTrends(data.monthlyTrends || [])
        setFunnel(data.funnel || [])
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
      {/* Header & Quick Sync */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-foreground" />
            <h1 className="text-2xl font-semibold text-foreground tracking-tight">
              Executive Analytics &amp; Operations Command Center
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time patient intake velocity, geographic inflow distribution, surgical conversion funnel, and clinical SLA performance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="h-9 px-3 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Metrics</span>
          </button>

          <Link
            href="/admin/leads"
            className="h-9 px-4 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] text-xs font-medium flex items-center gap-1.5 hover:bg-[#222222] dark:hover:bg-[#eaeaea] transition-colors cursor-pointer shadow-xs"
          >
            <span>Open Leads CRM</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Top 4 Executive KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Inquiries */}
        <div className="p-5 rounded-[8px] bg-card border border-border shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase">
              Total Inquiries
            </span>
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
                +{stats?.newLeads ?? 0} New
              </span>
              <span>•</span>
              <span>{stats?.inReview ?? 0} In Review</span>
            </div>
          </div>
        </div>

        {/* Pipeline Valuation */}
        <div className="p-5 rounded-[8px] bg-card border border-border shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase">
              Pipeline Quotations
            </span>
            {/* 1-Click Toggle Pill on Card */}
            <div className="flex items-center p-0.5 rounded-[4px] bg-muted border border-border">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[9px] font-medium transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-foreground text-background font-bold shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Switch to USD"
              >
                $
              </button>
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[9px] font-medium transition-all cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-foreground text-background font-bold shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Switch to INR"
              >
                ₹
              </button>
            </div>
          </div>
          <div className="mt-4">
            <div
              onClick={toggleCurrency}
              className="text-2xl font-semibold font-mono text-foreground cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-1.5"
              title="Click to toggle between INR and USD"
            >
              <span>
                {loading
                  ? '...'
                  : currency === 'USD'
                  ? `$${((stats?.estimatedValueUSD || 0) / 1000).toFixed(1)}k`
                  : `₹${((stats?.estimatedValueINR || 0) / 100000).toFixed(1)}L`}
              </span>
              <span className="text-[10px] font-sans font-medium px-1.5 py-0.5 rounded-[2px] bg-muted text-muted-foreground border border-border">
                {currency}
              </span>
            </div>
            <div className="text-[11px] text-muted-foreground mt-1 flex items-center justify-between">
              <span>{stats?.quoted ?? 0} Quotes Delivered</span>
              <button
                onClick={toggleCurrency}
                className="text-[10px] text-foreground hover:underline font-mono cursor-pointer"
              >
                {currency === 'USD' ? 'Switch to ₹ INR' : 'Switch to $ USD'}
              </button>
            </div>
          </div>
        </div>

        {/* Clinical SLA Performance */}
        <div className="p-5 rounded-[8px] bg-card border border-border shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase">
              Doctor Review SLA
            </span>
            <div className="h-8 w-8 rounded-[4px] bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Zap className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : `${stats?.avgResponseHours || 3.2}h`}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-[#008f17] dark:text-[#00d722] font-semibold font-mono">
                {stats?.slaComplianceRate || 98.4}%
              </span>
              <span>within 24h guarantee</span>
            </div>
          </div>
        </div>

        {/* Network Reach */}
        <div className="p-5 rounded-[8px] bg-card border border-border shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase">
              Accredited Facilities
            </span>
            <div className="h-8 w-8 rounded-[4px] bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center justify-center">
              <Building2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold font-mono text-foreground">
              {loading ? '...' : `${stats?.totalHospitals || 0} Hosp`}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">
              {stats?.totalDoctors || 0} Board-Certified Specialists
            </div>
          </div>
        </div>
      </div>

      {/* Primary Analytics Visualization Section */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Intake Trends & Conversion Charts */}
        <div className="lg:col-span-8 p-6 rounded-[8px] bg-card border border-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Inquiry Intake Velocity &amp; Case Progression
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Monthly patient leads compared against delivered quotations and scheduled surgeries.
              </p>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-[4px] bg-muted border border-border">
              <button
                onClick={() => setAnalyticsView('volume')}
                className={`px-3 py-1 text-xs font-medium rounded-[2px] transition-colors cursor-pointer ${
                  analyticsView === 'volume'
                    ? 'bg-background text-foreground shadow-xs font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Intake Volume
              </button>
              <button
                onClick={() => setAnalyticsView('conversion')}
                className={`px-3 py-1 text-xs font-medium rounded-[2px] transition-colors cursor-pointer ${
                  analyticsView === 'conversion'
                    ? 'bg-background text-foreground shadow-xs font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Conversion Funnel
              </button>
            </div>
          </div>

          {/* Chart Rendering */}
          {analyticsView === 'volume' ? (
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient id="inquiriesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b89ff" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b89ff" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="quotedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d722" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#00d722" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Area
                    type="monotone"
                    dataKey="inquiries"
                    name="Patient Inquiries"
                    stroke="#3b89ff"
                    fillOpacity={1}
                    fill="url(#inquiriesGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="quoted"
                    name="Hospital Quotes Delivered"
                    stroke="#00d722"
                    fillOpacity={1}
                    fill="url(#quotedGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              {funnel.map((step, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{step.stage}</span>
                    <span className="font-mono text-muted-foreground">
                      {step.count} cases ({step.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 w-full bg-muted rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-foreground transition-all duration-500 rounded-[2px]"
                      style={{ width: `${step.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 4 Cols: Geographic Origin Analytics */}
        <div className="lg:col-span-4 p-6 rounded-[8px] bg-card border border-border space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-foreground" />
              <h2 className="text-sm font-semibold text-foreground">
                Geographic Inflow Demographics
              </h2>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground uppercase">
              TOP ORIGINS
            </span>
          </div>

          {topCountries.length === 0 ? (
            <div className="text-xs text-muted-foreground text-center py-8">
              No country data recorded yet.
            </div>
          ) : (
            <div className="space-y-3.5">
              {topCountries.map((c, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-foreground">{c.country}</span>
                    </div>
                    <span className="font-mono font-medium text-foreground text-xs">
                      {c.count} cases ({c.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-[2px] transition-all duration-300"
                      style={{ width: `${Math.max(c.percentage, 8)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Specialty Breakdown & Hospital Workload Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Specialty Demand */}
        <div className="p-6 rounded-[8px] bg-card border border-border space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-foreground" />
              <h2 className="text-sm font-semibold text-foreground">
                Clinical Specialty Demand Distribution
              </h2>
            </div>
            <Link
              href="/admin/treatments"
              className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
            >
              Manage Catalog →
            </Link>
          </div>

          <div className="space-y-3">
            {topSpecialties.map((spec, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{spec.name}</span>
                  <span className="font-mono text-muted-foreground">
                    {spec.count} inquiries ({spec.percentage}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-muted rounded-[2px] overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-[2px]"
                    style={{ width: `${Math.max(spec.percentage, 10)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hospital Workload Routing */}
        <div className="p-6 rounded-[8px] bg-card border border-border space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-foreground" />
              <h2 className="text-sm font-semibold text-foreground">
                Hospital Case Assignment &amp; Routing
              </h2>
            </div>
            <Link
              href="/admin/hospitals"
              className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
            >
              Hospital Network →
            </Link>
          </div>

          <div className="space-y-3">
            {topHospitals.map((hosp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground truncate max-w-[240px]">
                    {hosp.name}
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {hosp.count} assigned ({hosp.percentage}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-muted rounded-[2px] overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-[2px]"
                    style={{ width: `${Math.max(hosp.percentage, 10)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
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
            <h2 className="text-sm font-semibold text-foreground">
              Live Inquiries Operations Stream
            </h2>
          </div>
          <Link
            href="/admin/leads"
            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            View Full Pipeline ({stats?.totalLeads || 0}) →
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
                        : lead.status === 'Scheduled'
                        ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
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
