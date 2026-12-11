import Link from 'next/link'
import { LayoutTemplate } from 'lucide-react'

interface SampleDesignSwitcherProps {
  active: 1 | 2 | 3
  doctorId: string
  doctorName: string
}

const SAMPLES = [
  { num: 1 as const, label: 'Sample 1: Clinical Editorial', href: '/doctors/sample-1' },
  { num: 2 as const, label: 'Sample 2: Executive Bento', href: '/doctors/sample-2' },
  { num: 3 as const, label: 'Sample 3: Official Dossier', href: '/doctors/sample-3' },
]

export function SampleDesignSwitcher({ active, doctorId, doctorName }: SampleDesignSwitcherProps) {
  return (
    <div className="bg-[#0f172a] text-white border-b border-white/10 py-2.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <LayoutTemplate className="h-3.5 w-3.5 text-[#22d3ee] shrink-0" aria-hidden="true" />
          <span>
            Viewing <strong className="text-white">{doctorName}</strong> · Exact DOCX Order
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {SAMPLES.map((s) => {
            const isCurrent = s.num === active
            return (
              <Link
                key={s.num}
                href={`${s.href}?id=${encodeURIComponent(doctorId)}`}
                className={`px-3 py-1 rounded-[6px] font-medium transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#0891b2] text-white shadow-sm'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {s.label}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
