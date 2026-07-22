import { ShieldCheck, Clock, Headphones, Zap } from 'lucide-react'

const trustBadges = [
  { icon: ShieldCheck, label: 'NABH & JCI accredited hospitals' },
  { icon: Clock, label: '24/7 support (हिन्दी & English)' },
  { icon: Headphones, label: 'Free expert medical opinions' },
  { icon: Zap, label: 'EMI options & affordable treatment' },
]

export function HeroTrustBadges() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10 max-w-4xl mx-auto">
      {trustBadges.map((badge) => (
        <div
          key={badge.label}
          className="flex flex-col items-center gap-2 p-3 rounded-xl glass hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] relative group"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <badge.icon className="h-6 w-6 text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="text-xs text-center text-sky-50 font-medium leading-tight relative z-10">{badge.label}</span>
        </div>
      ))}
    </div>
  )
}
