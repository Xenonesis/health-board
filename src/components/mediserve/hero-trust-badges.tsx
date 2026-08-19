import { ShieldCheck, Clock, FileCheck2, HeartHandshake } from 'lucide-react'

const trustBadges = [
  { icon: ShieldCheck, label: 'NABH & JCI accredited hospitals', accent: 'text-[#2D5A43]' },
  { icon: Clock, label: '24/7 dedicated patient concierge', accent: 'text-[#E85D42]' },
  { icon: FileCheck2, label: 'Free expert doctor opinions', accent: 'text-[#2D5A43]' },
  { icon: HeartHandshake, label: 'Transparent hospital pricing in ₹', accent: 'text-[#E85D42]' },
]

export function HeroTrustBadges() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10 max-w-4xl mx-auto">
      {trustBadges.map((badge) => (
        <div
          key={badge.label}
          className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-white/70 dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 shadow-subtle hover:bg-white dark:hover:bg-white/10 transition-all hover:scale-[1.02]"
        >
          <badge.icon className={`h-5 w-5 ${badge.accent}`} />
          <span className="text-xs text-center text-[#1E1A14] dark:text-[#F4F0E8] font-semibold leading-snug">
            {badge.label}
          </span>
        </div>
      ))}
    </div>
  )
}
