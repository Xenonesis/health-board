import { PulseFitHeroDemo } from "@/components/pulse-fit-hero-demo"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PulseFit - Train smarter. Anywhere. Anytime.",
  description: "Guided fitness sessions tailored to your goals - whether it's strength, endurance, or flexibility. Streamlined, motivating, and accessible 24/7.",
}

export default function PulseFitPage() {
  return (
    <main className="min-h-screen bg-background">
      <PulseFitHeroDemo />
    </main>
  )
}
