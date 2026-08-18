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
  New: 'bg-[#FFF5F2] text-[#E85D42] border-[#E85D42]/30',
  Contacted: 'bg-[#F2EFE9] text-[#1E1A14] border-[#EFECE6]',
  'Reports Pending': 'bg-amber-50 text-amber-800 border-amber-200',
  'Reports Received': 'bg-[#2D5A43]/10 text-[#2D5A43] border-[#2D5A43]/20',
  'Under Review': 'bg-purple-50 text-purple-800 border-purple-200',
  'Hospital Coordination': 'bg-sky-50 text-sky-800 border-sky-200',
  'Treatment Proposal Shared': 'bg-teal-50 text-teal-800 border-teal-200',
  'Follow-up': 'bg-orange-50 text-orange-800 border-orange-200',
  Converted: 'bg-[#2D5A43] text-white border-[#2D5A43]',
  Lost: 'bg-rose-50 text-rose-800 border-rose-200',
  Closed: 'bg-[#F2EFE9] text-[#6E675F] border-[#EFECE6]',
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
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card">
        {/* Search input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A69E94] pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by case code, patient, country, or treatment…"
            className="w-full h-11 pl-11 pr-4 text-xs rounded-full border border-[#E4DFD7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] focus:outline-none focus:ring-2 focus:ring-[#E85D42]"
            spellCheck={false}
          />
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center gap-2">
          <div className="relative min-w-[170px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-11 px-4 text-xs rounded-full border border-[#E4DFD7] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 text-[#1E1A14] dark:text-[#F4F0E8] focus:outline-none focus:ring-2 focus:ring-[#E85D42] capitalize"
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
            className="h-11 px-4 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] transition-colors flex items-center justify-center shadow-subtle"
          >
            <RefreshCw className={cn('h-4 w-4 text-[#E85D42]', loading && 'animate-spin')} />
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card overflow-hidden">
        <div className="overflow-x-auto scrollbar-medical">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-white/5 text-[#6E675F] dark:text-[#A69E94] font-mono font-bold uppercase tracking-wider text-[10px]">
                <th className="py-4 px-5">Reference</th>
                <th className="py-4 px-5">Patient Details</th>
                <th className="py-4 px-5">Country</th>
                <th className="py-4 px-5">Treatment</th>
                <th className="py-4 px-5">WhatsApp</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5">Reports</th>
                <th className="py-4 px-5">Received</th>
                <th className="py-4 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE6] dark:divide-white/5">
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-14 text-center text-[#A69E94] font-mono">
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
                      className="hover:bg-[#FAF8F4] dark:hover:bg-white/5 transition-colors"
                    >
                      {/* Ref Code */}
                      <td className="py-4 px-5 font-mono font-bold text-[#E85D42] dark:text-[#EB5A3C]">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="hover:underline"
                        >
                          {inquiry.referenceNumber}
                        </Link>
                      </td>

                      {/* Patient Name & Age */}
                      <td className="py-4 px-5">
                        <div className="font-bold text-[#1E1A14] dark:text-[#F4F0E8]">
                          {inquiry.patientName}
                        </div>
                        <div className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
                          {inquiry.age} yrs • {inquiry.gender}
                        </div>
                      </td>

                      {/* Country */}
                      <td className="py-4 px-5 text-[#1E1A14] dark:text-[#F4F0E8] font-medium">
                        {inquiry.country}
                        {inquiry.city && (
                          <span className="text-[11px] text-[#A69E94] block truncate max-w-[120px]">
                            {inquiry.city}
                          </span>
                        )}
                      </td>

                      {/* Treatment */}
                      <td className="py-4 px-5">
                        <span className="font-semibold text-[#1E1A14] dark:text-[#F4F0E8] block truncate max-w-[180px]">
                          {inquiry.treatmentName}
                        </span>
                      </td>

                      {/* WhatsApp Link */}
                      <td className="py-4 px-5">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D5A43]/10 text-[#2D5A43] dark:text-[#366A50] font-mono text-[11px] font-semibold hover:bg-[#2D5A43] hover:text-white transition-all shadow-subtle"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Chat</span>
                        </a>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-5">
                        <span
                          className={cn(
                            'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border font-mono',
                            statusClass
                          )}
                        >
                          {inquiry.status}
                        </span>
                      </td>

                      {/* Reports */}
                      <td className="py-4 px-5">
                        {reportsCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-white/10 text-[#1E1A14] dark:text-[#F4F0E8] font-mono text-[11px] font-bold border border-[#EFECE6] dark:border-white/10">
                            <Paperclip className="h-3 w-3 text-[#E85D42]" />
                            {reportsCount}
                          </span>
                        ) : (
                          <span className="text-[#A69E94] text-[11px] font-mono">0</span>
                        )}
                      </td>

                      {/* Created At */}
                      <td className="py-4 px-5 text-[#6E675F] dark:text-[#A69E94] text-[11px] font-mono tabular-nums whitespace-nowrap">
                        {formatDate(inquiry.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-5 text-right">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFE9] dark:bg-white/10 hover:bg-[#EDE9E1] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors border border-[#EFECE6] dark:border-white/10 shadow-subtle"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#E85D42]" />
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
