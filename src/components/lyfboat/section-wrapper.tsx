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
  /** Gradient background variant (default uses warm canvas) */
  variant?: 'white' | 'sky' | 'dark' | 'slate' | 'slate-reverse' | 'slate-solid' | 'paper' | 'linen'
}

const variantStyles: Record<string, string> = {
  white: 'bg-[#FFFFFF] dark:bg-[#1F1B16]',
  sky: 'bg-[#FBF9F5] dark:bg-[#171512]',
  dark: 'bg-[#1E1A14] text-[#F4F0E8]',
  slate: 'bg-[#F2EFE9] dark:bg-[#1A1815]',
  'slate-reverse': 'bg-[#FAF8F4] dark:bg-[#1F1B16]',
  'slate-solid': 'bg-[#F2EFE9] dark:bg-[#171512]',
  paper: 'bg-[#FBF9F5] dark:bg-[#12100E]',
  linen: 'bg-[#FAF8F4] dark:bg-[#1A1815]',
}

/**
 * Standard section layout wrapper with Letters.app warm paper sanctuary aesthetics.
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
        'py-16 lg:py-24 relative overflow-hidden border-b border-[#EFECE6] dark:border-white/10',
        variantStyles[variant] || variantStyles.white,
        className
      )}
    >
      {/* Subtle organic warm blur */}
      {decorated && (
        <>
          <div className="absolute top-0 left-0 w-80 h-80 bg-[#FEF08A]/15 dark:bg-[#E85D42]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FFF5F2] dark:bg-white/5 rounded-full blur-3xl pointer-events-none" />
        </>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        {(badge || title) && (
          <div className="text-center max-w-2xl mx-auto mb-14">
            {badge && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#E85D42] dark:text-[#EB5A3C] border border-[#EFECE6] dark:border-white/10 font-mono text-[11px] font-bold uppercase tracking-wider mb-3 shadow-subtle">
                {badgeIcon}
                {badge}
              </div>
            )}
            <h2 className="text-2xl lg:text-4xl font-bold tracking-tight text-[#1E1A14] dark:text-[#F4F0E8] mb-3.5 text-balance">
              {title}
            </h2>
            {description && (
              <p className="text-[#6E675F] dark:text-[#A69E94] text-sm sm:text-base leading-relaxed text-balance">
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
