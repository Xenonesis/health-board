import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface SkeletonCardProps {
  /** Number of skeleton cards to render */
  count?: number
  /** Visual variant */
  variant?: 'card' | 'doctor' | 'list-item'
  /** Additional classes for each card */
  className?: string
  /** Grid columns for the container */
  gridCols?: string
}

function SkeletonCardInner({ variant = 'card' }: { variant: SkeletonCardProps['variant'] }) {
  return (
    <Card className={cn('animate-pulse overflow-hidden', variant === 'doctor' ? 'p-5 text-center' : '')}>
      {variant === 'card' && (
        <>
          <div className="h-40 bg-slate-200 dark:bg-slate-800" />
          <div className="p-5 space-y-2">
            <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-3 w-1/2 bg-slate-100 dark:bg-slate-800 rounded" />
            <div className="h-8 w-full bg-slate-100 dark:bg-slate-800 rounded" />
          </div>
        </>
      )}
      {variant === 'doctor' && (
        <>
          <div className="h-20 w-20 rounded-full bg-slate-200 dark:bg-slate-800 mx-auto mb-3" />
          <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mx-auto mb-2" />
          <div className="h-3 w-1/2 bg-slate-100 dark:bg-slate-800 rounded mx-auto" />
        </>
      )}
      {variant === 'list-item' && (
        <div className="p-5 space-y-2">
          <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded" />
          <div className="h-3 w-4/5 bg-slate-100 dark:bg-slate-800 rounded" />
        </div>
      )}
    </Card>
  )
}

export function SkeletonCard({
  count = 4,
  variant = 'card',
  className,
  gridCols = 'grid-cols-4',
}: SkeletonCardProps) {
  return (
    <div className={cn('grid gap-5', gridCols, className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCardInner key={i} variant={variant} />
      ))}
    </div>
  )
}
