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
  /** Gradient background variant */
  variant?: 'white' | 'dark' | 'muted' | 'paper' | 'linen'
}

const variantStyles: Record<string, string> = {
  white: 'bg-background text-foreground',
  dark: 'bg-[#080808] text-[#ffffff] border-white/10',
  muted: 'bg-[#fafafa] dark:bg-[#121212] text-foreground',
  paper: 'bg-background text-foreground',
  linen: 'bg-background text-foreground',
}

/**
 * Editorial section layout wrapper following DESIGN.md specifications.
 * Uppercase 15px eyebrows with 1.5px tracking, 44.8px display titles, clean hairline dividers.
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
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-20 lg:py-28 relative overflow-hidden border-b border-border',
        variantStyles[variant] || variantStyles.white,
        className
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header variants */}
        {(badge || title) && (
          <div
            className={cn(
              'mb-12 lg:mb-16',
              align === 'center' && 'text-center max-w-3xl mx-auto',
              align === 'left' && 'text-left max-w-3xl',
              align === 'split' && 'flex flex-col md:flex-row md:items-end justify-between gap-6'
            )}
          >
            <div className={cn(align === 'split' ? 'max-w-2xl' : '')}>
              {badge && (
                <div className="inline-flex items-center gap-1.5 mb-3.5">
                  {badgeIcon && <span className="text-[#080808] dark:text-[#ffffff]">{badgeIcon}</span>}
                  <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
                    {badge}
                  </span>
                </div>
              )}
              <h2 className="font-display-lg text-foreground mb-3 text-balance">
                {title}
              </h2>
              {description && (
                <p className="text-muted-foreground text-base leading-relaxed text-balance">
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
