'use client'

import React from 'react'
import Link from 'next/link'
import { useApi } from '@/lib/hooks/use-api'
import { Skeleton } from '@/components/ui/skeleton'
import { getSpecialtyIconPath } from '@/lib/specialty-icons'
import { canonicalProcedureCategory } from '@/lib/procedure-category'
import { resolveSpecialtyGroupId } from '@/lib/speciality-match'

interface DbProcedure {
  id: string
  name: string
  category: string
  image?: string | null
}

export function PopularProcedures() {
  const { data, loading } = useApi<{ procedures: DbProcedure[] }>('/api/procedures?limit=16')
  const procedures = data?.procedures ?? []

  // Group into 4 columns × 4 items dynamically from DB
  const columns = React.useMemo(() => {
    const cols: DbProcedure[][] = [[], [], [], []]
    procedures.forEach((proc, idx) => {
      cols[idx % 4].push(proc)
    })
    return cols
  }, [procedures])

  return (
    <section id="procedures" className="py-16 md:py-20 lg:py-24 bg-background border-b border-border transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-[#0891b2] dark:text-[#22d3ee] tracking-tight">
            Popular Procedures
          </h2>
        </div>

        {/* 4-Column Grid × 4 Rows of Medical Procedures (Live from Supabase DB) */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-y-12" aria-busy="true" aria-label="Loading procedures">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3.5 p-2.5 -m-1">
                <Skeleton className="h-14 w-14 rounded-[10px] shrink-0" />
                <div className="space-y-2 flex-1 pt-0.5">
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3.5 w-24" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {columns.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {column.map((item) => {
                  const speciality = canonicalProcedureCategory(item.category)
                  const groupId = resolveSpecialtyGroupId(speciality)
                  const doctorsHref = `/doctors?speciality=${encodeURIComponent(
                    groupId && groupId !== 'all' ? groupId : speciality
                  )}`
                  const hospitalsHref = `/hospitals?speciality=${encodeURIComponent(speciality)}`
                  const treatmentHref = `/treatments?q=${encodeURIComponent(item.name)}`
                  const specialtyIcon = getSpecialtyIconPath(`${item.name} ${speciality}`)
                  const imgSrc = specialtyIcon || item.image || '/icons/Icon%20Ortho.png'

                  return (
                    <div
                      key={item.id}
                      className="group flex items-start gap-3.5 p-3.5 rounded-[12px] border border-border/60 bg-card/50 hover:bg-card hover:border-[#0891b2]/40 hover:shadow-md transition-all duration-200 cursor-pointer"
                    >
                      {/* Procedure Photo / Specialty Icon */}
                      <div className="shrink-0 w-13 h-13 sm:w-14 sm:h-14 rounded-[10px] overflow-hidden relative shadow-xs border border-border/70 bg-muted transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-md">
                        <img
                          src={imgSrc}
                          alt={item.name}
                          className={`w-full h-full object-cover ${specialtyIcon ? 'object-left' : 'object-center'}`}
                        />
                      </div>

                      {/* Content: Title and Doctor/Hospital Links */}
                      <div className="flex flex-col items-start leading-snug min-w-0 flex-1">
                        <Link
                          href={treatmentHref}
                          title={item.name}
                          className="text-[15px] font-bold leading-snug text-foreground group-hover:text-[#0891b2] dark:group-hover:text-[#22d3ee] transition-colors line-clamp-2 max-w-full"
                        >
                          {item.name}
                        </Link>

                        <div className="flex flex-col items-start gap-0.5 mt-1.5">
                          <Link
                            href={doctorsHref}
                            className="text-[13px] font-medium text-[#0891b2] dark:text-[#22d3ee] hover:underline transition-colors"
                          >
                            Top Doctors
                          </Link>
                          <Link
                            href={hospitalsHref}
                            className="text-[13px] font-medium text-[#0891b2] dark:text-[#22d3ee] hover:underline transition-colors"
                          >
                            Top Hospitals
                          </Link>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        )}

        {/* Centered CTA Button: View All Procedures */}
        <div className="mt-14 md:mt-16 flex justify-center">
          <Link
            href="/treatments"
            className="inline-flex items-center justify-center min-h-[44px] bg-[#0891b2] hover:bg-[#0e7490] text-white text-sm font-semibold px-8 py-3 rounded-[6px] shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.97] cursor-pointer"
          >
            View All Procedures
          </Link>
        </div>
      </div>
    </section>
  )
}
