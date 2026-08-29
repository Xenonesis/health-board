'use client'

import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  variant?: 'horizontal' | 'icon'
  className?: string
  priority?: boolean
  alt?: string
  showGlow?: boolean
}

const HORIZONTAL_SIZES = {
  xs: { height: 32, width: 116 },
  sm: { height: 40, width: 144 },
  md: { height: 48, width: 173 },
  lg: { height: 58, width: 209 },
  xl: { height: 70, width: 253 },
}
const ICON_SIZES = {
  xs: 24,
  sm: 32,
  md: 42,
  lg: 52,
  xl: 64,
}

/**
 * Official Mediserve India 3D Logo Component
 * Directly renders the high-DPI 3D horizontal logo or square emblem
 */
export function BrandLogo({
  size = 'md',
  variant = 'horizontal',
  className,
  alt = 'Mediserve India',
  showGlow = false,
  priority = false,
}: BrandLogoProps) {
  if (variant === 'icon') {
    const pixelSize = typeof size === 'number' ? size : ICON_SIZES[size] || 42
    return (
      <div
        className={cn(
          'relative inline-flex items-center justify-center shrink-0 select-none group',
          className
        )}
        style={{ width: pixelSize, height: pixelSize }}
        aria-label={alt}
      >
        {showGlow && (
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#0084d1]/25 via-[#10b981]/25 to-[#f97316]/20 blur-[8px] opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ transform: 'scale(1.2)' }}
          />
        )}
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src="/images/logo-mark.webp"
            alt={alt}
            width={pixelSize * 2}
            height={pixelSize * 2}
            priority={priority}
            className="w-full h-full object-contain drop-shadow-xs transition-transform duration-200 group-hover:scale-105"
          />
        </div>
      </div>
    )
  }

  // Horizontal Full Logo
  const dims = typeof size === 'number'
    ? { height: size, width: Math.round(size * 3.61) }
    : HORIZONTAL_SIZES[size] || HORIZONTAL_SIZES.md

  return (
    <div
      className={cn(
        'relative inline-flex items-center shrink-0 select-none group',
        className
      )}
      aria-label={alt}
    >
      {showGlow && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0084d1]/15 via-[#10b981]/15 to-[#f97316]/15 blur-[10px] opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none rounded-lg"
        />
      )}
      <div className="relative flex items-center">
        <Image
          src="/images/logo.webp"
          alt={alt}
          width={dims.width * 2}
          height={dims.height * 2}
          priority={priority}
          style={{ height: dims.height, width: 'auto' }}
          className="max-h-full w-auto object-contain transition-all duration-200 group-hover:brightness-105 group-hover:scale-[1.02] drop-shadow-xs"
        />
      </div>
    </div>
  )
}

/**
 * Official Mediserve India Wordmark & Header Brand Component
 */
export function BrandWordmark({
  size = 'md',
  tagline,
  variant = 'default',
  className,
}: {
  size?: 'sm' | 'md' | 'lg'
  tagline?: string | false
  variant?: 'default' | 'inverted'
  className?: string
}) {
  const dims = {
    sm: { height: 40, width: 144 },
    md: { height: 48, width: 173 },
    lg: { height: 58, width: 209 },
  }[size]

  const isDark = variant === 'inverted'

  return (
    <div className={cn('flex flex-col justify-center shrink-0 group select-none', className)}>
      <div className="flex items-center gap-1.5">
        <Image
          src="/images/logo.webp"
          alt="Mediserve India"
          width={dims.width * 2}
          height={dims.height * 2}
          priority
          style={{ height: dims.height, width: 'auto' }}
          className="max-h-full w-auto object-contain transition-all duration-200 group-hover:brightness-105 group-hover:scale-[1.02] drop-shadow-xs"
        />
      </div>

      {tagline && (
        <span
          className={cn(
            'font-mono uppercase font-semibold text-[8px] sm:text-[8.5px] tracking-[0.22em] mt-0.5 pl-0.5 text-left',
            isDark ? 'text-white/60' : 'text-muted-foreground'
          )}
        >
          {tagline}
        </span>
      )}
    </div>
  )
}

export function BrandLogoFull({
  className,
  width = 180,
  height = 50,
  priority = false,
  alt = 'Mediserve India',
}: {
  className?: string
  width?: number
  height?: number
  priority?: boolean
  alt?: string
}) {
  return (
    <div className={cn('relative inline-flex items-center justify-center select-none', className)}>
      <Image
        src="/images/logo.webp"
        alt={alt}
        width={width * 2}
        height={height * 2}
        priority={priority}
        style={{ height, width: 'auto' }}
        className="object-contain drop-shadow-md"
      />
    </div>
  )
}
