import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  className?: string
  priority?: boolean
  alt?: string
}

const SIZE_MAP = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
}

export function BrandLogo({
  size = 'md',
  className,
  priority = false,
  alt = 'MediserveIndia Logo',
}: BrandLogoProps) {
  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size] || 40

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-[6px] border border-[#d8d8d8] dark:border-[#262626] bg-white dark:bg-[#121212] shadow-2xs select-none',
        className
      )}
      style={{ width: pixelSize, height: pixelSize }}
    >
      <Image
        src="/apple-touch-icon.png"
        alt={alt}
        width={pixelSize}
        height={pixelSize}
        priority={priority}
        className="w-full h-full object-contain p-0.5"
      />
    </div>
  )
}
