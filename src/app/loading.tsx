import { Skeleton } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-background" aria-busy="true" aria-label="Loading page">
      {/* Sticky Navbar Skeleton */}
      <div className="border-b border-border bg-background/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-5 w-32" />
          </div>
          <div className="hidden lg:flex items-center gap-6">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-10 rounded-[6px]" />
            <Skeleton className="h-10 w-28 rounded-[6px] hidden sm:block" />
          </div>
        </div>
      </div>

      {/* Hero / Page Header Skeleton */}
      <div className="border-b border-border bg-secondary/50 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-6 w-48 rounded-full" />
            <Skeleton className="h-10 sm:h-12 w-full max-w-xl" />
            <Skeleton className="h-10 sm:h-12 w-4/5 max-w-lg" />
            <Skeleton className="h-4 w-full max-w-md" />
            <div className="flex flex-wrap gap-3 pt-2">
              <Skeleton className="h-11 w-44 rounded-[6px]" />
              <Skeleton className="h-11 w-36 rounded-[6px]" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-72 w-full rounded-[10px]" />
          </div>
        </div>
      </div>

      {/* Content Grid Skeleton */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-9 w-28" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-[10px] border border-border bg-card p-5 space-y-4">
              <Skeleton className="h-40 w-full rounded-[8px]" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex items-center justify-between pt-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-24 rounded-[6px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
