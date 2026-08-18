'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  Search,
  MessageCircle,
  Eye,
  Paperclip,
  RefreshCw,
} from 'lucide-react'
import { MedicalInquiry } from '@/lib/types'
import { createWhatsAppChatUrl } from '@/lib/inquiry-schema'
import { cn } from '@/lib/utils'

const STATUS_BADGE_CLASSES: Record<string, string> = {
  New: 'bg-[#080808] text-white dark:bg-white dark:text-[#080808] border-[#080808]',
  Contacted: 'bg-muted text-foreground border-[#d8d8d8] dark:border-[#262626]',
  'Reports Pending': 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
  'Reports Received': 'bg-[#00d722]/15 text-emerald-800 dark:text-[#00d722] border-[#00d722]/30',
  'Under Review': 'bg-[#7a3dff]/10 text-[#7a3dff] border-[#7a3dff]/30',
  'Hospital Coordination': 'bg-[#3b89ff]/10 text-[#3b89ff] border-[#3b89ff]/30',
  'Treatment Proposal Shared': 'bg-[#ed52cb]/10 text-[#ed52cb] border-[#ed52cb]/30',
  'Follow-up': 'bg-[#ff6b00]/10 text-[#ff6b00] border-[#ff6b00]/30',
  Converted: 'bg-[#00d722] text-[#080808] border-[#00d722]',
  Lost: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30',
  Closed: 'bg-muted text-muted-foreground border-[#d8d8d8] dark:border-[#262626]',
}

const ALL_STATUSES: string[] = [
  'all',
  'New',
  'Contacted',
  'Reports Pending',
  'Reports Received',
  'Under Review',
  'Hospital Coordination',
  'Treatment Proposal Shared',
  'Follow-up',
  'Converted',
  'Lost',
  'Closed',
]

interface LeadsTableProps {
  initialInquiries?: MedicalInquiry[]
}

export function LeadsTable({ initialInquiries = [] }: LeadsTableProps) {
  const [inquiries, setInquiries] = React.useState<MedicalInquiry[]>(initialInquiries)
  const [search, setSearch] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState('all')
  const [loading, setLoading] = React.useState(false)

  const fetchLeads = React.useCallback(async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (statusFilter && statusFilter !== 'all') params.set('status', statusFilter)

      const res = await fetch(`/api/inquiries?${params.toString()}`)
      if (res.ok) {
        const data = await res.json()
        setInquiries(data.inquiries || [])
      }
    } catch (err) {
      console.error('Failed to fetch leads:', err)
    } finally {
      setLoading(false)
    }
  }, [search, statusFilter])

  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads()
    }, 250)
    return () => clearTimeout(timer)
  }, [fetchLeads])

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] bg-card shadow-sm">
        {/* Search input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by case code, patient, country, or treatment…"
            className="w-full h-10 pl-9 pr-4 text-xs rounded-[4px] border border-[#d8d8d8] dark:border-[#262626] bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#080808] dark:focus:border-white transition-colors"
            spellCheck={false}
          />
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center gap-2">
          <div className="relative min-w-[170px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-10 px-3 text-xs rounded-[4px] border border-[#d8d8d8] dark:border-[#262626] bg-background text-foreground focus:outline-none focus:border-[#080808] dark:focus:border-white transition-colors capitalize cursor-pointer"
            >
              {ALL_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={fetchLeads}
            disabled={loading}
            aria-label="Refresh Leads List"
            className="h-10 px-3.5 rounded-[4px] border border-[#d8d8d8] dark:border-[#262626] bg-background hover:bg-accent text-foreground transition-colors flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={cn('h-3.5 w-3.5 text-foreground', loading && 'animate-spin')} />
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] bg-card shadow-layered overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#d8d8d8] dark:border-[#262626] bg-muted/60 text-muted-foreground font-mono font-medium uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Reference</th>
                <th className="py-3.5 px-4">Patient Details</th>
                <th className="py-3.5 px-4">Country</th>
                <th className="py-3.5 px-4">Treatment</th>
                <th className="py-3.5 px-4">WhatsApp</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Reports</th>
                <th className="py-3.5 px-4">Received</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d8d8] dark:divide-[#262626]">
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted-foreground font-mono">
                    {loading ? 'Loading inquiries…' : 'No medical inquiries found matching criteria.'}
                  </td>
                </tr>
              ) : (
                inquiries.map((inquiry) => {
                  const statusClass =
                    STATUS_BADGE_CLASSES[inquiry.status] || STATUS_BADGE_CLASSES.New
                  const whatsappUrl = createWhatsAppChatUrl(
                    inquiry.whatsapp,
                    inquiry.referenceNumber,
                    inquiry.patientName,
                    inquiry.treatmentName
                  )
                  const reportsCount = inquiry.reports?.length || 0

                  return (
                    <tr
                      key={inquiry.id}
                      className="hover:bg-accent/50 transition-colors"
                    >
                      {/* Ref Code */}
                      <td className="py-3.5 px-4 font-mono font-semibold text-foreground">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="hover:underline text-[#080808] dark:text-white"
                        >
                          {inquiry.referenceNumber}
                        </Link>
                      </td>

                      {/* Patient Name & Age */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-foreground">
                          {inquiry.patientName}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {inquiry.age} yrs • {inquiry.gender}
                        </div>
                      </td>

                      {/* Country */}
                      <td className="py-3.5 px-4 text-foreground font-medium">
                        {inquiry.country}
                        {inquiry.city && (
                          <span className="text-[11px] text-muted-foreground block truncate max-w-[120px]">
                            {inquiry.city}
                          </span>
                        )}
                      </td>

                      {/* Treatment */}
                      <td className="py-3.5 px-4">
                        <span className="font-medium text-foreground block truncate max-w-[180px]">
                          {inquiry.treatmentName}
                        </span>
                      </td>

                      {/* WhatsApp Link */}
                      <td className="py-3.5 px-4">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#00d722]/15 text-emerald-800 dark:text-[#00d722] border border-[#00d722]/30 font-mono text-[11px] font-medium hover:bg-[#00d722] hover:text-[#080808] transition-all"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Chat</span>
                        </a>
                      </td>

                      {/* Status Badge */}
                      <td className="py-3.5 px-4">
                        <span
                          className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-[2px] text-[10px] font-medium border font-mono',
                            statusClass
                          )}
                        >
                          {inquiry.status}
                        </span>
                      </td>

                      {/* Reports */}
                      <td className="py-3.5 px-4">
                        {reportsCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-muted text-foreground font-mono text-[10px] font-medium border border-[#d8d8d8] dark:border-[#262626]">
                            <Paperclip className="h-3 w-3 text-foreground" />
                            {reportsCount}
                          </span>
                        ) : (
                          <span className="text-muted-foreground text-[11px] font-mono">0</span>
                        )}
                      </td>

                      {/* Created At */}
                      <td className="py-3.5 px-4 text-muted-foreground text-[11px] font-mono tabular-nums whitespace-nowrap">
                        {formatDate(inquiry.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] bg-background hover:bg-accent text-foreground font-medium text-xs transition-colors border border-[#d8d8d8] dark:border-[#262626]"
                        >
                          <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>Inspect</span>
                        </Link>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
