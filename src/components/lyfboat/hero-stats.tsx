import { TrendingUp } from 'lucide-react'
import { AnimatedCounter } from '@/components/lyfboat/animated-counter'

export function HeroStats() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-center">
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold text-white flex items-center gap-1.5 justify-center bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
          <TrendingUp className="h-6 w-6 text-cyan-300" />
          <AnimatedCounter end={150} suffix="+" />
        </div>
        <div className="text-xs text-sky-200 mt-1 group-hover:text-cyan-200 transition-colors">Accredited Hospitals</div>
      </div>
      <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-200 to-white bg-clip-text text-transparent">
          <AnimatedCounter end={50} suffix="K+" />
        </div>
        <div className="text-xs text-sky-200 mt-1 group-hover:text-emerald-200 transition-colors">Patients Served</div>
      </div>
      <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
          <AnimatedCounter end={100} suffix="+" />
        </div>
        <div className="text-xs text-sky-200 mt-1 group-hover:text-amber-200 transition-colors">Countries</div>
      </div>
      <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/40 to-transparent hidden sm:block" />
      <div className="group">
        <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-200 to-white bg-clip-text text-transparent">24/7</div>
        <div className="text-xs text-sky-200 mt-1 group-hover:text-purple-200 transition-colors">Support</div>
      </div>
    </div>
  )
}
