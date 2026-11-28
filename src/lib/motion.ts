import type { Transition, Variants } from 'framer-motion'

/**
 * iOS-calibrated spring physics for 60fps GPU-composited interactions.
 * Mirrors UIKit / SwiftUI spring feel: snappy response, zero rubbery overshoot.
 */
export const IOS_SPRING: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.8,
}

export const IOS_SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 34,
  mass: 0.7,
}

export const IOS_SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 0.9,
}

export const IOS_EASE = [0.22, 1, 0.36, 1] as const

export const TAP_SCALE = {
  scale: 0.97,
  transition: { duration: 0.1, ease: 'easeOut' as const },
}

export const CARD_HOVER_LIFT = {
  y: -2,
  transition: IOS_SPRING_SNAPPY,
}

export const IOS_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: IOS_EASE },
  },
}

export const staggerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
}
