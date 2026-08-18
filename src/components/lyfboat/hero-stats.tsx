import { TrendingUp } from 'lucide-react'
import { AnimatedCounter } from '@/components/lyfboat/animated-counter'

export function HeroStats() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-center">
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold font-mono tabular-nums text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5 justify-center">
          <TrendingUp className="h-5 w-5 text-[#E85D42]" />
          <AnimatedCounter end={150} suffix="+" />
        </div>
        <div className="text-xs text-[#6E675F] dark:text-[#A69E94] font-medium mt-1">Accredited Hospitals</div>
      </div>
      <div className="h-10 w-px bg-[#EFECE6] dark:bg-white/10 hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold font-mono tabular-nums text-[#1E1A14] dark:text-[#F4F0E8]">
          <AnimatedCounter end={50} suffix="K+" />
        </div>
        <div className="text-xs text-[#6E675F] dark:text-[#A69E94] font-medium mt-1">Patients Assisted</div>
      </div>
      <div className="h-10 w-px bg-[#EFECE6] dark:bg-white/10 hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold font-mono tabular-nums text-[#1E1A14] dark:text-[#F4F0E8]">
          <AnimatedCounter end={100} suffix="+" />
        </div>
        <div className="text-xs text-[#6E675F] dark:text-[#A69E94] font-medium mt-1">Countries Served</div>
      </div>
      <div className="h-10 w-px bg-[#EFECE6] dark:bg-white/10 hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold font-mono tabular-nums text-[#2D5A43] dark:text-[#366A50]">24/7</div>
        <div className="text-xs text-[#6E675F] dark:text-[#A69E94] font-medium mt-1">Free Medical Concierge</div>
      </div>
    </div>
  )
}
