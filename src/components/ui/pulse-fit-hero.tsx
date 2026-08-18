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
        "relative w-full flex flex-col overflow-hidden bg-background text-foreground transition-colors pt-12 lg:pt-16 pb-12",
        className
      )}
      style={style}
      role="banner"
      aria-label="Hero section"
    >
      {/* Header if standalone */}
      {showHeader && (
        <header className="relative z-20 flex flex-row justify-between items-center px-6 sm:px-8 lg:px-16 pb-8 border-b border-border">
          <div className="font-semibold text-xl text-foreground flex items-center gap-2">
            {logo}
          </div>

          {navigation && navigation.length > 0 && (
            <nav className="hidden lg:flex flex-row items-center gap-7" aria-label="Hero navigation">
              {navigation.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={item.onClick}
                  className="flex flex-row items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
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
              className="px-5 py-2.5 rounded-[4px] bg-primary text-primary-foreground font-medium text-sm hover:bg-[#222222] transition-colors cursor-pointer"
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
              <div className="inline-flex items-center gap-2">
                {pillBadge.icon && <span className="text-foreground">{pillBadge.icon}</span>}
                <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
                  {pillBadge.text}
                </span>
                {pillBadge.highlight && (
                  <>
                    <span className="text-border">•</span>
                    <span className="eyebrow-uppercase text-foreground font-semibold">
                      {pillBadge.highlight}
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Display XXL Headline (DESIGN.md 80px, weight 600, -0.8px tracking) */}
            <h1 className="font-display-xxl text-foreground text-balance">
              {title}
            </h1>

            {/* Lead Subtitle (DESIGN.md 16-18px weight 400) */}
            <div className="text-base sm:text-lg text-[#363636] dark:text-[#d4d4d4] max-w-2xl leading-relaxed text-balance">
              {subtitle}
            </div>

            {/* Two-Action CTAs (Primary #080808, Secondary white outline on hairline, both 4px rounded) */}
            {(primaryAction || secondaryAction) && (
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                {primaryAction && (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="flex flex-row items-center justify-center gap-2 px-7 py-3.5 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-base transition-colors cursor-pointer"
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="w-4 h-4 ml-0.5" />
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="px-7 py-3.5 rounded-[4px] bg-background hover:bg-accent border border-border text-foreground font-medium text-base transition-colors cursor-pointer"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </div>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <p className="text-xs text-muted-foreground font-normal">
                {disclaimer}
              </p>
            )}

            {/* Social Proof */}
            {socialProof && (
              <div className="flex flex-row items-center gap-3 pt-2">
                <div className="flex flex-row -space-x-2 overflow-hidden">
                  {socialProof.avatars.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Verified patient ${index + 1}`}
                      className="inline-block w-8 h-8 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-[#5a5a5a] dark:text-[#a3a3a3]">
                  {socialProof.text}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Program / Speciality Cards Continuous Ticker Carousel */}
      {programs.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden py-6 sm:py-10 border-t border-border mt-6">
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-r from-background to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-16 sm:w-28 pointer-events-none bg-gradient-to-l from-background to-transparent" />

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
                className="flex-shrink-0 cursor-pointer relative overflow-hidden rounded-[8px] border border-border bg-card shadow-none hover:shadow-layered transition-all group"
                style={{
                  width: "300px",
                  height: "380px",
                }}
              >
                {/* 16:9 Image */}
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Vignette Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity" />

                {/* Category Badge top left (4px rounded) */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-2.5 py-1 rounded-[4px] bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono font-medium text-white uppercase tracking-wider">
                    {program.category}
                  </span>
                </div>

                {/* Text Content bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-1.5">
                  <h3 className="font-semibold text-lg text-white leading-snug">
                    {program.title}
                  </h3>
                  {program.subtitle && (
                    <p className="text-xs text-white/80 line-clamp-2">
                      {program.subtitle}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/90 group-hover:text-white transition-colors">
                    <span>View Treatment &amp; Doctors</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
