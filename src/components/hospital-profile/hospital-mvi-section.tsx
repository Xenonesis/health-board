import { ShieldCheck, ExternalLink, Sparkles } from 'lucide-react'
import type { Hospital } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'

interface HospitalMviSectionProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
}

function parseScorePercent(scoreStr: string): number {
  const m = scoreStr.match(/([\d.]+)\s*\/\s*([\d.]+)/)
  if (!m) return 90
  const val = parseFloat(m[1])
  const max = parseFloat(m[2])
  if (!max) return 90
  return Math.min(100, Math.max(0, Math.round((val / max) * 100)))
}

export function HospitalMviSection({
  hospital,
  profileExtra,
}: HospitalMviSectionProps) {
  const mvi = profileExtra?.mvi
  const recommendation = profileExtra?.recommendation
  const mediserveView = profileExtra?.mediserveView ?? []
  const sources = profileExtra?.sources ?? []

  if (!mvi && !recommendation && mediserveView.length === 0) {
    return null
  }

  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-[#fafafa] dark:bg-[#0c0c0c] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0891b2] dark:text-[#22d3ee] uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Mediserve Verified Index™ (MVI)</span>
          </div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            Clinical &amp; Operational Assessment — {hospital.name}
          </h2>
        </div>

        {mvi?.score !== null && mvi?.score !== undefined && (
          <div className="px-4 py-2 rounded-[8px] bg-card border border-border flex items-baseline gap-1.5 shadow-xs">
            <span className="text-2xl font-bold font-mono text-[#0891b2] dark:text-[#22d3ee]">
              {mvi.score.toFixed(1)}
            </span>
            <span className="text-xs font-mono text-muted-foreground">/ 100</span>
            {mvi.label && (
              <span className="ml-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {mvi.label}
              </span>
            )}
          </div>
        )}
      </div>

      {/* 10-Dimension Breakdown */}
      {mvi && mvi.breakdown.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3.5">
          {mvi.breakdown.map((row, idx) => {
            const pct = parseScorePercent(row.score)
            return (
              <div
                key={idx}
                className="p-3.5 rounded-[6px] bg-card border border-border space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-foreground truncate" title={row.category}>
                    {row.category}
                  </span>
                  <div className="flex items-center gap-2 shrink-0 font-mono">
                    {row.weight && (
                      <span className="text-[11px] text-muted-foreground">({row.weight})</span>
                    )}
                    <span className="font-bold text-[#0891b2] dark:text-[#22d3ee]">{row.score}</span>
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0891b2]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Mediserve Recommendation / View */}
      {(recommendation || mediserveView.length > 0) && (
        <div className="p-5 rounded-[8px] bg-card border border-border space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
            <Sparkles className="h-3.5 w-3.5 text-[#0891b2]" />
            <span>Mediserve Clinical Desk View</span>
          </div>
          {recommendation && (
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
              {recommendation}
            </p>
          )}
          {mediserveView.map((v, idx) => (
            <p key={idx} className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {v}
            </p>
          ))}
        </div>
      )}

      {/* Disclaimer & Sources */}
      <div className="space-y-2 pt-2 border-t border-border text-[11px] text-muted-foreground">
        {mvi?.notes?.map((note, idx) => (
          <p key={idx} className="leading-relaxed">
            {note}
          </p>
        ))}
        {sources.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="font-mono uppercase text-[10px] text-muted-foreground">Verified Sources:</span>
            {sources.map((url, idx) => {
              let host = url
              try {
                host = new URL(url).hostname.replace(/^www\./, '')
              } catch {}
              return (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0891b2] dark:text-[#22d3ee] hover:underline"
                >
                  <span>{host}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
