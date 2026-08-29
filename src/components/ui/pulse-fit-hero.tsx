'use client'

import React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ArrowRight, ChevronDown } from "lucide-react"

export interface NavigationItem {
  label: string
  hasDropdown?: boolean
  onClick?: () => void
}

export interface ProgramCard {
  image: string
  category: string
  title: string
  subtitle?: string
  badge?: string
  onClick?: () => void
}

export interface PulseFitHeroProps {
  showHeader?: boolean
  logo?: React.ReactNode
  navigation?: NavigationItem[]
  ctaButton?: {
    label: string
    onClick: () => void
  }
  pillBadge?: {
    text: string
    highlight?: string
    icon?: React.ReactNode
  }
  title: React.ReactNode
  subtitle: React.ReactNode
  primaryAction?: {
    label: string
    onClick: () => void
  }
  secondaryAction?: {
    label: string
    onClick: () => void
  }
  disclaimer?: string
  socialProof?: {
    avatars: string[]
    text: string
  }
  programs?: ProgramCard[]
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function PulseFitHero({
  showHeader = false,
  logo = "MediserveIndia",
  navigation = [],
  ctaButton,
  pillBadge,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  disclaimer,
  socialProof,
  programs = [],
  className,
  style,
  children,
}: PulseFitHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full flex flex-col hero-radial-gradient text-white transition-colors pt-14 lg:pt-20 pb-12",
        className
      )}
      style={{
        overflow: "hidden",
        backgroundPosition: "center",
        backgroundImage: `url("/anygradient-noise.svg"), linear-gradient(180deg in srgb, #000000 0.00%, #0a0207 10.00%, #1d0213 22.00%, #4c0429 36.00%, #880a4a 50.00%, #c01367 64.00%, #e11d74 76.00%, #f43f5e 84.00%, #be185d 90.00%, #4a0526 96.00%, #000000 100.00%)`,
        backgroundSize: "540px 540px, auto",
        backgroundRepeat: "repeat, no-repeat",
        backgroundBlendMode: "soft-light, normal",
        ...style,
      }}
      role="banner"
      aria-label="Hero section"
    >
      {/* Header if standalone */}
      {showHeader && (
        <header className="relative z-20 flex flex-row justify-between items-center px-6 sm:px-8 lg:px-16 pb-8 border-b border-white/15">
          <div className="font-semibold text-xl text-white flex items-center gap-2">
            {logo}
          </div>

          {navigation && navigation.length > 0 && (
            <nav className="hidden lg:flex flex-row items-center gap-7" aria-label="Hero navigation">
              {navigation.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={item.onClick}
                  className="flex flex-row items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  )}
                </button>
              ))}
            </nav>
          )}

          {ctaButton && (
            <button
              type="button"
              onClick={ctaButton.onClick}
              className="px-5 py-2.5 rounded-[4px] bg-white text-[#080808] font-medium text-sm hover:bg-white/90 transition-colors cursor-pointer shadow-sm"
            >
              {ctaButton.label}
            </button>
          )}
        </header>
      )}

      {/* Main Hero Band */}
      {children ? (
        <div className="relative z-10 flex-1 flex items-center justify-center w-full">
          {children}
        </div>
      ) : (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-4 pb-8">
          <div className="flex flex-col items-center text-center max-w-4xl space-y-6">
            {/* Uppercase Eyebrow (DESIGN.md 15px, 500, 1.5px tracking) */}
            {pillBadge && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[4px] bg-black/60 backdrop-blur-md border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.15)] hover:border-pink-400 hover:shadow-[0_0_28px_rgba(244,63,94,0.35)] hover:scale-105 transition-all duration-300 cursor-default">
                {pillBadge.icon && <span className="text-pink-400">{pillBadge.icon}</span>}
                <span className="eyebrow-uppercase text-pink-100 text-xs sm:text-sm">
                  {pillBadge.text}
                </span>
                {pillBadge.highlight && (
                  <>
                    <span className="text-pink-400/50">•</span>
                    <span className="eyebrow-uppercase text-pink-300 font-semibold text-xs sm:text-sm">
                      {pillBadge.highlight}
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Display XXL Headline (DESIGN.md 80px, weight 600, -0.8px tracking) */}
            <h1 className="font-display-xxl text-white text-balance drop-shadow-sm">
              {title}
            </h1>

            {/* Lead Subtitle (DESIGN.md 16-18px weight 400) */}
            <div className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed text-balance">
              {subtitle}
            </div>

            {/* Two-Action CTAs (Primary white/dark, Secondary outline, both 4px rounded) */}
            {(primaryAction || secondaryAction) && (
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                {primaryAction && (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="group flex flex-row items-center justify-center gap-2 px-8 py-3.5 rounded-[4px] bg-white hover:bg-white text-[#080808] font-semibold text-base transition-all duration-300 cursor-pointer shadow-layered active:scale-95 hover:shadow-[0_14px_35px_rgba(255,255,255,0.4),0_0_20px_rgba(244,63,94,0.25)] hover:-translate-y-1 hover:scale-[1.02]"
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="w-4 h-4 ml-0.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="px-8 py-3.5 rounded-[4px] bg-black/50 hover:bg-pink-950/60 backdrop-blur-md border border-pink-500/40 hover:border-pink-300 text-white font-semibold text-base transition-all duration-300 cursor-pointer active:scale-95 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(244,63,94,0.35)]"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </div>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <p className="text-xs text-white/70 font-normal">
                {disclaimer}
              </p>
            )}

            {/* Social Proof */}
            {socialProof && (
              <div className="flex flex-row items-center gap-3 pt-2">
                <div className="flex flex-row -space-x-2 overflow-hidden py-1">
                  {socialProof.avatars.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Verified patient ${index + 1}`}
                      className="inline-block w-8 h-8 rounded-full border-2 border-white/40 object-cover hover:scale-125 hover:z-20 hover:border-pink-300 transition-all duration-200 cursor-pointer"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-white/90">
                  {socialProof.text}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Program / Speciality Cards Continuous Ticker Carousel */}
      {programs.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden py-6 sm:py-10 border-t border-white/15 mt-6">
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-r from-black/80 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-l from-black/80 to-transparent" />

          {/* Scrolling Ticker Container */}
          <motion.div
            className="flex items-center"
            animate={{
              x: [0, -((programs.length * 340) / 2)],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: Math.max(programs.length * 5, 22),
                ease: "linear",
              },
            }}
            style={{
              gap: "20px",
              paddingLeft: "20px",
            }}
          >
            {/* Seamless doubled list */}
            {[...programs, ...programs].map((program, index) => (
              <div
                key={index}
                onClick={program.onClick}
                className="flex-shrink-0 cursor-pointer relative overflow-hidden rounded-[8px] border border-pink-500/20 hover:border-pink-400 bg-black/50 backdrop-blur-md shadow-none hover:shadow-[0_20px_45px_-5px_rgba(244,63,94,0.45),0_0_20px_rgba(236,72,153,0.3)] hover:-translate-y-3.5 hover:scale-[1.03] transition-all duration-300 ease-out group"
                style={{
                  width: "300px",
                  height: "380px",
                }}
              >
                {/* 16:9 Image with rich zoom and brightness boost */}
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-115 group-hover:brightness-105"
                />

                {/* Vignette Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 transition-opacity" />

                {/* Category Badge top left (4px rounded) */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-2.5 py-1 rounded-[4px] bg-black/80 backdrop-blur-md border border-pink-500/30 group-hover:border-pink-400/80 group-hover:bg-black/95 group-hover:shadow-[0_0_14px_rgba(244,63,94,0.4)] text-[10px] font-mono font-medium text-pink-200 uppercase tracking-wider transition-all duration-300">
                    {program.category}
                  </span>
                </div>

                {/* Text Content bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1.5">
                  <h3 className="font-semibold text-lg text-white group-hover:text-pink-100 leading-snug transition-colors">
                    {program.title}
                  </h3>
                  {program.subtitle && (
                    <p className="text-xs text-white/80 line-clamp-2">
                      {program.subtitle}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/90 group-hover:text-pink-300 transition-colors">
                    <span>View Treatment &amp; Doctors</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  )
}
