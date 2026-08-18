import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  id?: string
  badge?: string
  badgeIcon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  align?: 'center' | 'left' | 'split'
  children: ReactNode
  className?: string
  /** Show subtle ambient warmth */
  decorated?: boolean
  /** Gradient background variant */
  variant?: 'white' | 'sky' | 'dark' | 'slate' | 'slate-reverse' | 'slate-solid' | 'paper' | 'linen'
}

const variantStyles: Record<string, string> = {
  white: 'bg-card text-card-foreground',
  sky: 'bg-[#FBF9F5] dark:bg-[#141210] text-foreground',
  dark: 'bg-[#1E1A14] text-[#F5F2EB]',
  slate: 'bg-secondary/60 text-foreground',
  'slate-reverse': 'bg-[#FBF9F5] dark:bg-[#141210] text-foreground',
  'slate-solid': 'bg-secondary text-foreground',
  paper: 'bg-background text-foreground',
  linen: 'bg-secondary/40 text-foreground',
}

/**
 * Editorial section layout wrapper with MediserveIndia warm paper sanctuary aesthetics.
 * Supports center, left-aligned, and split section headers for asymmetric rhythm.
 */
export function SectionWrapper({
  id,
  badge,
  badgeIcon,
  title,
  description,
  action,
  align = 'center',
  children,
  className,
  variant = 'white',
  decorated,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 lg:py-24 relative overflow-hidden border-b border-border',
        variantStyles[variant] || variantStyles.white,
        className
      )}
    >
      {/* Subtle organic warmth */}
      {decorated && (
        <>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FEF08A]/10 dark:bg-[#E05338]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFF4F0]/60 dark:bg-white/5 rounded-full blur-3xl pointer-events-none" />
        </>
      )}

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header variants */}
        {(badge || title) && (
          <div
            className={cn(
              'mb-12 lg:mb-16',
              align === 'center' && 'text-center max-w-2xl mx-auto',
              align === 'left' && 'text-left max-w-3xl',
              align === 'split' && 'flex flex-col md:flex-row md:items-end justify-between gap-6'
            )}
          >
            <div className={cn(align === 'split' ? 'max-w-2xl' : '')}>
              {badge && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-primary border border-border font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle">
                  {badgeIcon}
                  <span>{badge}</span>
                </div>
              )}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3 text-balance">
                {title}
              </h2>
              {description && (
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed text-balance">
                  {description}
                </p>
              )}
            </div>

            {align === 'split' && action && (
              <div className="shrink-0 flex items-center">{action}</div>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  )
}
