import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  id?: string
  badge?: string
  badgeIcon?: ReactNode
  title: string
  description?: string
  children: ReactNode
  className?: string
  /** Show decorative background blobs */
  decorated?: boolean
  /** Gradient background variant (default uses white/slate) */
  variant?: 'white' | 'sky' | 'dark' | 'slate' | 'slate-reverse' | 'slate-solid'
}

const variantStyles: Record<string, string> = {
  white: 'bg-white dark:bg-slate-900',
  sky: 'bg-gradient-to-b from-sky-50/50 to-white dark:from-slate-950 dark:to-slate-900',
  dark: 'bg-slate-950 text-slate-300',
  slate: 'bg-gradient-to-b from-slate-50 dark:from-slate-950 to-white dark:to-slate-900',
  'slate-reverse': 'bg-gradient-to-b from-white dark:from-slate-900 to-slate-50 dark:to-slate-950',
  'slate-solid': 'bg-slate-50 dark:bg-slate-950',
}

/**
 * Standard section layout wrapper used across all landing-page sections.
 * Renders the common background blobs, container, badge, heading,
 * description, and children.
 */
export function SectionWrapper({
  id,
  badge,
  badgeIcon,
  title,
  description,
  children,
  className,
  variant = 'white',
  decorated,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 lg:py-24 relative overflow-hidden',
        variantStyles[variant],
        className,
      )}
    >
      {/* Decorative blobs */}
      {decorated && (
        <>
          <div className="absolute top-0 left-0 w-72 h-72 bg-sky-50/50 dark:bg-sky-950/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-50/50 dark:bg-cyan-950/20 rounded-full blur-3xl pointer-events-none" />
        </>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        {(badge || title) && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            {badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
                {badgeIcon}
                {badge}
              </div>
            )}
            <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
              {title}
            </h2>
            {description && (
              <p className="text-slate-600 dark:text-slate-300 text-balance">
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  )
}
