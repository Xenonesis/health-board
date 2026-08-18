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
  showHeader = true,
  logo = "PulseFit",
  navigation = [
    { label: "Treatments" },
    { label: "Hospitals", hasDropdown: true },
    { label: "Cost Calculator" },
    { label: "Patient Stories" },
    { label: "Contact" },
  ],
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
        "relative w-full min-h-[90vh] flex flex-col overflow-hidden transition-colors",
        "bg-gradient-to-b from-primary/5 via-background to-background text-foreground",
        className
      )}
      style={style}
      role="banner"
      aria-label="Hero section"
    >
      {/* Background ambient light blobs */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Header (optional if page already has header) */}
      {showHeader && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 flex flex-row justify-between items-center px-6 sm:px-8 lg:px-16 pt-8 pb-6 border-b border-border/40"
        >
          {/* Logo */}
          <div className="font-bold text-xl sm:text-2xl text-foreground font-display flex items-center gap-2">
            {logo}
          </div>

          {/* Navigation */}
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

          {/* CTA Button */}
          {ctaButton && (
            <button
              type="button"
              onClick={ctaButton.onClick}
              className="px-5 py-2.5 rounded-full bg-card hover:bg-secondary border border-border text-foreground font-semibold text-sm shadow-subtle transition-all hover:scale-105 cursor-pointer"
            >
              {ctaButton.label}
            </button>
          )}
        </motion.header>
      )}

      {/* Main Content */}
      {children ? (
        <div className="relative z-10 flex-1 flex items-center justify-center w-full">
          {children}
        </div>
      ) : (
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-10 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col items-center text-center max-w-4xl space-y-6"
          >
            {/* Pill Trust Badge */}
            {pillBadge && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/80 text-foreground border border-border text-xs font-semibold shadow-subtle"
              >
                {pillBadge.icon || <span className="flex h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />}
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {pillBadge.text}
                </span>
                {pillBadge.highlight && (
                  <>
                    <span className="text-border">•</span>
                    <span className="text-primary font-bold">{pillBadge.highlight}</span>
                  </>
                )}
              </motion.div>
            )}

            {/* Title */}
            <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.12] text-foreground font-display text-balance">
              {title}
            </h1>

            {/* Subtitle */}
            <div className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed text-balance">
              {subtitle}
            </div>

            {/* Action Buttons */}
            {(primaryAction || secondaryAction) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex flex-col sm:flex-row items-center gap-4 pt-2"
              >
                {primaryAction && (
                  <button
                    type="button"
                    onClick={primaryAction.onClick}
                    className="flex flex-row items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-coral transition-all hover:scale-105 cursor-pointer active:scale-95"
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                )}

                {secondaryAction && (
                  <button
                    type="button"
                    onClick={secondaryAction.onClick}
                    className="px-8 py-4 rounded-full bg-card hover:bg-secondary border border-border text-foreground font-semibold text-base shadow-subtle transition-all hover:scale-105 cursor-pointer active:scale-95"
                  >
                    {secondaryAction.label}
                  </button>
                )}
              </motion.div>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-xs sm:text-sm text-muted-foreground font-medium italic"
              >
                {disclaimer}
              </motion.p>
            )}

            {/* Social Proof */}
            {socialProof && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-row items-center gap-3 pt-2"
              >
                <div className="flex flex-row -space-x-2.5 overflow-hidden">
                  {socialProof.avatars.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt={`Verified patient ${index + 1}`}
                      className="inline-block w-10 h-10 rounded-full border-2 border-background object-cover shadow-sm"
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-foreground/90">
                  {socialProof.text}
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {/* Program / Speciality Cards Continuous Looping Carousel */}
      {programs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative z-10 w-full overflow-hidden py-8 sm:py-12"
        >
          {/* Gradient Edge Overlays */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-20 sm:w-36 pointer-events-none bg-gradient-to-r from-background to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-20 sm:w-36 pointer-events-none bg-gradient-to-l from-background to-transparent" />

          {/* Scrolling Ticker Container */}
          <motion.div
            className="flex items-center"
            animate={{
              x: [0, -((programs.length * 360) / 2)],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: Math.max(programs.length * 4, 18),
                ease: "linear",
              },
            }}
            style={{
              gap: "24px",
              paddingLeft: "24px",
            }}
          >
            {/* Seamless doubled list */}
            {[...programs, ...programs].map((program, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.04, y: -6 }}
                transition={{ duration: 0.25 }}
                onClick={program.onClick}
                className="flex-shrink-0 cursor-pointer relative overflow-hidden rounded-3xl border border-border/50 shadow-warm-card group"
                style={{
                  width: "320px",
                  height: "420px",
                }}
              >
                {/* Image */}
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Vignette Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity" />

                {/* Category Badge top left */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                    {program.category}
                  </span>
                </div>

                {/* Text Content bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5">
                  <h3 className="font-display font-bold text-xl text-white leading-snug group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  {program.subtitle && (
                    <p className="text-xs text-white/80 line-clamp-2">
                      {program.subtitle}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white/90 group-hover:text-white transition-colors">
                    <span>View Treatment &amp; Doctors</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
