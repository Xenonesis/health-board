'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  Search,
  Filter,
  MessageCircle,
  Eye,
  Calendar,
  User,
  Paperclip,
  RefreshCw,
  ExternalLink,
} from 'lucide-react'
import { MedicalInquiry, InquiryStatus } from '@/lib/types'
import { createWhatsAppChatUrl } from '@/lib/inquiry-schema'
import { cn } from '@/lib/utils'

const STATUS_BADGE_CLASSES: Record<string, string> = {
  New: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
  Contacted: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800',
  'Reports Pending': 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
  'Reports Received': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800',
  'Under Review': 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
  'Hospital Coordination': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
  'Treatment Proposal Shared': 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800',
  'Follow-up': 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
  Converted: 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-800',
  Lost: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
  Closed: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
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
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        {/* Search input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reference, patient, country, treatment…"
            className="w-full h-10 pl-9 pr-3 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
            spellCheck={false}
          />
        </div>

        {/* Status Dropdown */}
        <div className="flex items-center gap-2">
          <div className="relative min-w-[170px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-10 px-3 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600 capitalize"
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
            className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center"
          >
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} />
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div className="overflow-x-auto scrollbar-medical">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Inquiry Ref</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Country</th>
                <th className="py-3 px-4">Treatment</th>
                <th className="py-3 px-4">WhatsApp</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Reports</th>
                <th className="py-3 px-4">Received</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-500">
                    {loading ? 'Loading patient inquiries…' : 'No patient inquiries found matching the criteria.'}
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
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      {/* Ref Code */}
                      <td className="py-3 px-4 font-mono font-bold text-sky-700 dark:text-sky-400">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="hover:underline"
                        >
                          {inquiry.referenceNumber}
                        </Link>
                      </td>

                      {/* Patient Name & Age */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {inquiry.patientName}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {inquiry.age} yrs • {inquiry.gender}
                        </div>
                      </td>

                      {/* Country */}
                      <td className="py-3 px-4 text-slate-800 dark:text-slate-200">
                        {inquiry.country}
                        {inquiry.city && (
                          <span className="text-[11px] text-slate-400 block truncate max-w-[120px]">
                            {inquiry.city}
                          </span>
                        )}
                      </td>

                      {/* Treatment */}
                      <td className="py-3 px-4">
                        <span className="font-medium text-slate-900 dark:text-slate-100 block truncate max-w-[180px]">
                          {inquiry.treatmentName}
                        </span>
                      </td>

                      {/* WhatsApp Link */}
                      <td className="py-3 px-4">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] hover:bg-emerald-100 transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Chat</span>
                        </a>
                      </td>

                      {/* Status Badge */}
                      <td className="py-3 px-4">
                        <span
                          className={cn(
                            'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border',
                            statusClass
                          )}
                        >
                          {inquiry.status}
                        </span>
                      </td>

                      {/* Reports */}
                      <td className="py-3 px-4">
                        {reportsCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                            <Paperclip className="h-3 w-3" />
                            {reportsCount}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">None</span>
                        )}
                      </td>

                      {/* Created At */}
                      <td className="py-3 px-4 text-slate-500 dark:text-slate-400 text-[11px] font-mono whitespace-nowrap">
                        {formatDate(inquiry.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/admin/leads/${inquiry.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Open</span>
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
